import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ClepsydraOrb } from "@/components/graphics/clepsydra-orb";

export const metadata: Metadata = {
  title: "Page Not Found — Clepsydra Technologies",
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-surface-off px-6">
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-70 [mask-image:radial-gradient(ellipse_65%_65%_at_50%_45%,black,transparent)]" />
      <ClepsydraOrb
        id="notfound-orb"
        className="pointer-events-none absolute left-1/2 top-1/2 size-[560px] max-w-none -translate-x-1/2 -translate-y-1/2 text-brand-blue/15"
      />
      <div className="relative max-w-md text-center">
        <span className="eyebrow justify-center">Error 404</span>
        <h1 className="mt-4 font-heading text-6xl font-bold tracking-[-0.04em] text-brand-navy-deep md:text-7xl">
          404
        </h1>
        <p className="mt-4 font-body text-lg leading-relaxed text-muted-foreground">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-button bg-brand-gradient px-7 font-heading font-semibold text-white shadow-brand-md transition-all hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
        >
          Back to Home
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
