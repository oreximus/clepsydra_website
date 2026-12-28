import { headers } from "next/headers";
import { NextResponse } from "next/server";
import "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const h = Object.fromEntries(await headers());
  return NextResponse.json({
    NEXTAUTH_URL: process.env.NEXTAUTH_URL ?? null,
    AUTH_TRUST_HOST: process.env.AUTH_TRUST_HOST ?? null,
    VERCEL: process.env.VERCEL ?? null,
    VERCEL_ENV: process.env.VERCEL_ENV ?? null,
    VERCEL_URL: process.env.VERCEL_URL ?? null,
    NODE_ENV: process.env.NODE_ENV,
    host: h.host ?? null,
    xfh: h["x-forwarded-host"] ?? null,
    xfp: h["x-forwarded-proto"] ?? null,
  });
}
