import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { BadgeCheck, Search, ShieldCheck, ShieldX } from "lucide-react";
import { LinkedInCredential } from "./linkedin-credential";
import { normalizeCertificateCode, verifyCertificate } from "@/lib/certificate-verification";

type VerifyPageProps = { searchParams: Promise<{ code?: string | string[] }> };

export async function generateMetadata({ searchParams }: VerifyPageProps): Promise<Metadata> {
  const { code } = await searchParams;
  return {
    title: "Verify a Certificate",
    description: "Check a certificate issued by Clepsydra Technologies using its verification number.",
    alternates: { canonical: "/verify" },
    referrer: "no-referrer",
    ...(code !== undefined && { robots: { index: false, follow: false } }),
  };
}

const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" });

export default async function VerifyPage({ searchParams }: VerifyPageProps) {
  const { code } = await searchParams;
  const input = typeof code === "string" ? code.slice(0, 64) : "";
  const normalized = typeof code === "string" && code.length <= 64 ? normalizeCertificateCode(code) : null;
  const requestHeaders = normalized ? await headers() : null;
  const client = requestHeaders?.get("x-vercel-forwarded-for")?.split(",")[0]?.trim()
    || requestHeaders?.get("x-real-ip") || "unknown";
  const result = normalized ? await verifyCertificate(normalized, client) : null;
  const certificate = result && "certificate" in result ? result.certificate : null;
  const valid = result?.status === "valid";
  const issuer = certificate?.issuer || "Clepsydra Technologies";
  const verificationUrl = new URL("/verify", "https://www.clepsydratechnologies.com");
  if (certificate) verificationUrl.searchParams.set("code", certificate.code);
  const profileLink = process.env.CERTIFICATE_LINKEDIN_ADD_URL;
  const linkedInUrl = profileLink && /^https:\/\/([a-z0-9-]+\.)?linkedin\.com\//i.test(profileLink) ? profileLink : undefined;

  let message: string | undefined;
  if (code !== undefined && !normalized) message = "Enter the full verification number printed on the certificate.";
  if (result?.status === "missing") message = "No certificate matches this number. Check the number or ask the issuer for the verification link.";
  if (result?.status === "unavailable") message = "The certificate register is temporarily unavailable. Please try again later.";
  if (result?.status === "limited") message = "Too many verification attempts. Please try again in a minute.";

  return (
    <main className="min-h-[65vh] bg-surface-off px-5 pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-xl">
        <ShieldCheck className="mb-5 size-9 text-brand-blue" aria-hidden="true" />
        <h1 className="font-heading text-4xl font-bold tracking-tight text-brand-navy-deep sm:text-5xl">
          Verify a certificate
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Enter the verification number on a Clepsydra Technologies certificate, or scan its QR code.
        </p>

        <form action="/verify" method="get" className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <label htmlFor="code" className="block text-sm font-semibold text-brand-navy-deep">
            Certificate verification number
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="code"
              name="code"
              defaultValue={input}
              placeholder="CT-0123456789ABCDEF"
              required
              maxLength={64}
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2.5 font-mono text-sm text-brand-navy-deep"
            />
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy-deep">
              <Search className="size-4" aria-hidden="true" />
              Verify
            </button>
          </div>
        </form>

        {message && (
          <p role="status" className="mt-5 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700">
            {message}
          </p>
        )}

        {certificate && (
          <section aria-labelledby="verification-result" className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 id="verification-result" className={`flex items-center gap-2 text-lg font-semibold ${valid ? "text-emerald-800" : "text-red-800"}`}>
              {valid ? <BadgeCheck className="size-5" aria-hidden="true" /> : <ShieldX className="size-5" aria-hidden="true" />}
              {valid ? "Verified certificate" : "Certificate revoked"}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              {valid ? "Compare these details with the certificate you received." : "Clepsydra Technologies has withdrawn this certificate."}
            </p>
            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                ["Recipient", certificate.recipient_name],
                ["Certificate", certificate.title],
                ["Issuer", issuer],
                ["Issue date", dateFormat.format(new Date(certificate.issued_on))],
                ["Verification number", certificate.code],
                ...(certificate.legacy_reference ? [["Original reference", certificate.legacy_reference]] : []),
                ...(certificate.role ? [["Role or course", certificate.role]] : []),
                ...(certificate.department ? [["Department", certificate.department]] : []),
                ...(certificate.duration ? [["Duration", certificate.duration]] : []),
                ...(certificate.start && certificate.end ? [["Dates", `${dateFormat.format(new Date(certificate.start))} – ${dateFormat.format(new Date(certificate.end))}`]] : []),
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs font-medium text-slate-500">{label}</dt>
                  <dd className="mt-1 break-words text-sm font-semibold text-brand-navy-deep">{value}</dd>
                </div>
              ))}
            </dl>
            {valid && <LinkedInCredential addToProfileUrl={linkedInUrl} fields={[
              { label: "Name", value: certificate.title },
              { label: "Issuing organization", value: issuer },
              { label: "Issue date", value: dateFormat.format(new Date(certificate.issued_on)) },
              { label: "Credential ID", value: certificate.code },
              { label: "Credential URL", value: verificationUrl.href },
            ]} />}
            <Link href="/verify" className="mt-5 inline-block text-sm font-semibold text-brand-blue underline underline-offset-4">
              Check another certificate
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}
