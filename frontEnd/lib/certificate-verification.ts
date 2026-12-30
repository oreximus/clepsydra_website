import { z } from "zod";

const recordSchema = z.object({
  code: z.string(),
  recipient_name: z.string(),
  title: z.string(),
  issued_on: z.iso.date(),
  legacy_reference: z.string().nullable().optional(),
  issuer: z.string().optional(),
  role: z.string().optional(),
  department: z.string().optional(),
  duration: z.string().optional(),
  start: z.iso.date().optional(),
  end: z.iso.date().optional(),
  status: z.enum(["valid", "revoked"]),
});

type LookupResult =
  | { status: "valid" | "revoked"; certificate: z.infer<typeof recordSchema> }
  | { status: "missing" | "unavailable" | "limited" };

const attempts = new Map<string, { count: number; expires: number }>();
const WINDOW_MS = 60_000;

function isRateLimited(client: string) {
  const now = Date.now();
  const existing = attempts.get(client);
  if (existing && now < existing.expires) return ++existing.count > 30;

  if (attempts.size >= 1_000) {
    for (const [key, value] of attempts) {
      if (value.expires <= now) attempts.delete(key);
    }
    if (attempts.size >= 1_000) return true;
  }
  attempts.set(client, { count: 1, expires: now + WINDOW_MS });
  return false;
}

export function normalizeCertificateCode(input: string) {
  const trimmed = input.trim().toUpperCase();
  return /^[A-Z0-9][A-Z0-9/._-]{2,63}$/.test(trimmed) ? trimmed : null;
}

export async function verifyCertificate(code: string, client: string): Promise<LookupResult> {
  if (isRateLimited(client)) return { status: "limited" };
  const origin = process.env.CERTIFICATE_ERP_URL;
  const token = process.env.CERTIFICATE_VERIFICATION_TOKEN;
  if (!origin || !token) return { status: "unavailable" };

  try {
    const url = new URL("/api/doc-manager/certificates/verify", origin);
    url.searchParams.set("code", code);
    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(5_000),
    });
    if (response.status === 429) return { status: "limited" };

    if (response.status === 404) {
      const body = await response.json();
      return { status: body?.error?.code === "NOT_FOUND" ? "missing" : "unavailable" };
    }
    if (!response.ok) return { status: "unavailable" };

    const { data } = await response.json();
    const record = recordSchema.safeParse(data);
    if (!record.success || (record.data.code !== code && record.data.legacy_reference !== code)) return { status: "unavailable" };
    return { status: record.data.status, certificate: record.data };
  } catch {
    return { status: "unavailable" };
  }
}
