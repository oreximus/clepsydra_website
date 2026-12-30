"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  PhoneCall,
} from "lucide-react";
import { ClepsydraOrb } from "@/components/graphics/clepsydra-orb";

const services = [
  { label: "All Services", href: "/services" },
  { label: "Website Development", href: "/services/website-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "AI Automation & Workflows", href: "/services/ai-automation-workflows" },
  { label: "Management Software", href: "/management-software" },
];

const company = [
  { label: "ORVOPS (Management Software)", href: "/management-software" },
  { label: "ORVOPS Website", href: "https://www.orvops.com/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Use-case library", href: "/management-software#use-cases" },
  { label: "Blog", href: "/blog" },
  { label: "Verify a Certificate", href: "/verify" },
  { label: "Free Technical Training in Indore", href: "/training/indore" },
  { label: "About Us", href: "/#about" },
  { label: "Explore", href: "/clepsydra_links" },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/clepsydratechnologies/",
    icon: Facebook,
    label: "Facebook",
  },
  {
    href: "https://www.instagram.com/clepsydra_technologies",
    icon: Instagram,
    label: "Instagram",
  },
  {
    href: "https://www.linkedin.com/company/clepsydra-technologies/",
    icon: Linkedin,
    label: "LinkedIn",
  },
];

const contactLinks = [
  {
    href: "tel:+919479946909",
    icon: PhoneCall,
    label: "Call us",
    value: "+91 9479946909",
  },
  {
    href: "mailto:contact@clepsydratechnologies.com",
    icon: Mail,
    label: "Email",
    value: "contact@clepsydratechnologies.com",
  },
  {
    href: "http://wa.me/919479946909",
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with us",
  },
];

function ColumnHeader({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-5 flex items-center gap-2.5 font-mono-ui text-[10px] font-medium uppercase tracking-[0.2em] text-brand-sky-light/85">
      <span className="size-1 rounded-full bg-brand-sky" aria-hidden="true" />
      {children}
    </h3>
  );
}

function LinkItem({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^https?:\/\//.test(href);
  const className =
    "group inline-flex items-start gap-1.5 py-0.5 font-body text-sm leading-relaxed text-white/65 transition-colors duration-200 hover:text-white";
  const content = (
    <>
      <span>{children}</span>
      <ChevronRight
        className="mt-0.5 size-3.5 shrink-0 text-brand-sky opacity-0 transition-[transform,opacity] duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
        aria-hidden="true"
      />
    </>
  );

  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
          {content}
        </a>
      ) : (
        <Link href={href} className={className}>
          {content}
        </Link>
      )}
    </li>
  );
}

export function Footer() {
  const scrollToTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <footer className="relative">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-brand-sky/70 to-transparent" />

      <div className="relative overflow-hidden bg-[#050B1C] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 size-[560px] rounded-full bg-brand-blue/15 blur-[140px]"
        />
        <ClepsydraOrb
          id="footer-orb"
          className="pointer-events-none absolute -right-28 top-6 hidden size-[480px] text-white/[0.06] lg:block"
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          {/* Brand statement + closing CTA */}
          <div className="grid gap-10 border-b border-white/[0.08] py-14 md:py-16 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2.5 font-mono-ui text-[10px] uppercase tracking-[0.2em] text-white/45">
                <span className="h-px w-6 bg-white/25" aria-hidden="true" />
                Clepsydra Technologies
              </span>
              <h2 className="mt-4 max-w-xl font-heading text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[2.6rem] lg:text-[2.9rem]">
                Timeless precision,
                <br />
                <span className="text-gradient-sky">modern solutions.</span>
              </h2>
              <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-white/60">
                Clepsydra Technologies is a software services and custom software
                company. We build tailored products and platforms — including
                ORVOPS, our own ERP and management software suite.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://www.orvops.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 transition-colors duration-200 hover:border-brand-sky/40 hover:bg-white/[0.07]"
                >
                  <Image
                    src="/images/orvops/brand/app-icon-dark.png"
                    alt=""
                    width={34}
                    height={34}
                    className="size-8 rounded-lg object-contain"
                  />
                  <span className="text-left">
                    <span className="block font-heading text-xs font-semibold text-white">
                      ORVOPS Suite
                    </span>
                    <span className="block font-mono-ui text-[9px] uppercase tracking-[0.12em] text-white/50">
                      Owned by Clepsydra · orvops.com
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-3.5 text-white/35 transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-sky-light"
                    aria-hidden="true"
                  />
                </a>

                <div className="flex items-center gap-2">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/75 transition-[transform,background-color,border-color,color] duration-200 hover:border-brand-sky/40 hover:bg-brand-sky/15 hover:text-brand-sky-light active:scale-95"
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-sm sm:p-7 lg:justify-self-end lg:w-full lg:max-w-md">
              <p className="font-mono-ui text-[10px] uppercase tracking-[0.18em] text-white/45">
                Have a workflow to improve?
              </p>
              <a
                href="mailto:contact@clepsydratechnologies.com"
                className="mt-3 block break-all font-heading text-base font-semibold text-white underline-offset-4 transition-colors duration-200 hover:text-brand-sky-light hover:underline sm:text-lg"
              >
                contact@clepsydratechnologies.com
              </a>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  href="/#contact"
                  className="group inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 font-heading text-sm font-semibold text-brand-navy-deep transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-brand-sky-light active:translate-y-0 active:scale-[0.98]"
                >
                  Start a project
                  <ArrowRight
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/project-planning"
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 font-heading text-sm font-semibold text-white transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/[0.09] active:translate-y-0 active:scale-[0.98]"
                >
                  Project planning
                  <ArrowUpRight
                    className="size-4 text-brand-sky-light transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 py-12 md:grid-cols-3 md:gap-8">
            <div>
              <ColumnHeader>Services</ColumnHeader>
              <ul className="space-y-2.5">
                {services.map((service) => (
                  <LinkItem key={service.label} href={service.href}>
                    {service.label}
                  </LinkItem>
                ))}
              </ul>
            </div>

            <div>
              <ColumnHeader>Company</ColumnHeader>
              <ul className="space-y-2.5">
                {company.map((item) => (
                  <LinkItem key={item.label} href={item.href}>
                    {item.label}
                  </LinkItem>
                ))}
              </ul>
            </div>

            <div>
              <ColumnHeader>Contact</ColumnHeader>
              <ul className="space-y-3.5">
                {contactLinks.map((item) => {
                  const Icon = item.icon;
                  const external = item.href.startsWith("http");
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        {...(external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className="group flex items-start gap-3"
                      >
                        <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-brand-sky-light transition-colors duration-200 group-hover:border-brand-sky/35 group-hover:bg-brand-sky/15">
                          <Icon className="size-3.5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono-ui text-[9px] uppercase tracking-[0.16em] text-white/40">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block break-all font-body text-sm text-white/70 transition-colors duration-200 group-hover:text-white">
                            {item.value}
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Oversized wordmark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none overflow-hidden border-t border-white/[0.07] pb-2 pt-7"
          >
            <p className="bg-gradient-to-b from-white/[0.13] via-white/[0.06] to-transparent bg-clip-text font-heading text-[clamp(3.6rem,19vw,14rem)] font-bold leading-[0.82] tracking-[-0.055em] text-transparent">
              Clepsydra
            </p>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] py-6 text-white/45 sm:flex-row sm:items-center">
            <p className="font-body text-xs">
              &copy; {new Date().getFullYear()} Clepsydra Technologies. All rights
              reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href="/privacy"
                className="font-body text-xs transition-colors duration-200 hover:text-white"
              >
                Privacy Policy
              </Link>
              <span className="text-white/20" aria-hidden="true">
                /
              </span>
              <Link
                href="/terms"
                className="font-body text-xs transition-colors duration-200 hover:text-white"
              >
                Terms of Service
              </Link>
              <button
                type="button"
                onClick={scrollToTop}
                className="group ml-1 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-heading text-xs font-medium text-white/65 transition-[transform,background-color,border-color,color] duration-200 hover:border-white/25 hover:bg-white/[0.08] hover:text-white active:scale-95"
              >
                <ArrowUp
                  className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                Back to top
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
