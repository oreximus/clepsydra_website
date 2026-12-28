import NextAuth from "next-auth";
import { headers } from "next/headers";
import { authOptions } from "@/lib/auth";

const handler = NextAuth(authOptions);

async function debugHandler(req: any, ctx: any) {
  const h = Object.fromEntries(await headers());
  const res = await (handler as any)(req, ctx);
  res.headers.set(
    "x-debug-auth",
    JSON.stringify({
      VERCEL: process.env.VERCEL ?? null,
      AUTH_TRUST_HOST: process.env.AUTH_TRUST_HOST ?? null,
      NEXTAUTH_URL: process.env.NEXTAUTH_URL ?? null,
      xfh: h["x-forwarded-host"] ?? null,
      host: h.host ?? null,
      xfp: h["x-forwarded-proto"] ?? null,
    }),
  );
  return res;
}

export { debugHandler as GET, debugHandler as POST };
