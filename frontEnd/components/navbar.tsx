"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, ArrowUpRight, LogIn, PenLine } from "lucide-react";
import { motion, AnimatePresence, useScroll, useSpring, type Variants } from "framer-motion";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { QuoteModal } from "@/components/quote-modal";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/management-software", label: "ORVOPS", badge: true },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
  { href: "/clepsydra_links", label: "Explore" },
];

const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const mobileContainer: Variants = {
  hidden: { opacity: 0, y: -8 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.2,
      ease: EASE_OUT,
      staggerChildren: 0.03,
      delayChildren: 0.02,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.15, ease: EASE_OUT },
  },
};

const mobileItem: Variants = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.2, ease: EASE_OUT } },
};

function isActivePath(href: string, pathname: string) {
  if (href.startsWith("/#")) return false;
  if (href === "/management-software") {
    return pathname === href || pathname.startsWith("/solutions/");
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const { data: session, status } = useSession();
  const pathname = usePathname() ?? "/";
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled((current) => {
        const next = window.scrollY > 12;
        return current === next ? current : next;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        mobileMenuOpen
          ? "bg-white shadow-[0_1px_0_rgba(8,18,38,0.06),0_12px_32px_-24px_rgba(8,18,38,0.35)]"
          : isScrolled
            ? "bg-white/90 shadow-[0_1px_0_rgba(8,18,38,0.06),0_12px_32px_-24px_rgba(8,18,38,0.35)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-white/70 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 md:h-[72px] lg:px-8">
        <Link
          href="/"
          aria-label="Clepsydra Technologies home"
          className="group flex shrink-0 items-center gap-2.5"
        >
          <Image
            src="/images/logo-icon-transparent.webp"
            alt=""
            width={38}
            height={38}
            priority
            className="size-9 object-contain transition-transform duration-300 ease-out group-hover:-rotate-6"
          />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[18px] font-bold tracking-[-0.025em] text-brand-navy-deep md:text-[19px]">
              Clepsydra
            </span>
            <span className="mt-1 font-mono-ui text-[8px] font-medium uppercase tracking-[0.24em] text-brand-blue/80 md:text-[8.5px]">
              Technologies
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 rounded-full border border-[#E3E9F3]/90 bg-white/70 p-1 shadow-[0_1px_2px_rgba(8,18,38,0.04)] backdrop-blur-sm xl:flex"
        >
          {navLinks.map((link) => {
            const active = isActivePath(link.href, pathname);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-heading text-[13px] font-medium transition-colors duration-200 ${
                  active
                    ? "bg-brand-blue/[0.08] text-brand-blue"
                    : "text-[#3D4759] hover:bg-surface-off hover:text-brand-navy-deep"
                }`}
              >
                {link.badge && (
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-brand-blue"
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 xl:flex">
          {status === "loading" ? (
            <div className="size-8 rounded-full bg-surface-muted animate-pulse" />
          ) : session ? (
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-heading text-[13px] font-medium text-brand-blue transition-colors duration-200 hover:bg-brand-blue/[0.07] hover:text-brand-navy"
            >
              <PenLine className="size-3.5" aria-hidden="true" />
              <span className="max-w-[110px] truncate">{session.user?.name}</span>
            </Link>
          ) : (
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-heading text-[13px] font-medium text-[#3D4759] transition-colors duration-200 hover:bg-surface-off hover:text-brand-navy-deep"
            >
              <LogIn className="size-3.5" aria-hidden="true" />
              Sign In
            </Link>
          )}
          <Button
            onClick={() => setQuoteOpen(true)}
            className="group h-10 rounded-full bg-brand-gradient px-5 font-heading text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_rgba(23,48,122,0.55)] transition-[transform,filter,box-shadow] duration-200 hover:-translate-y-px hover:brightness-110 hover:shadow-[0_12px_24px_-10px_rgba(23,48,122,0.6)] active:translate-y-0 active:scale-[0.97]"
          >
            Request a Quote
            <ArrowRight
              className="ml-1.5 size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="inline-flex size-10 items-center justify-center rounded-full border border-[#E3E9F3] bg-white/80 text-brand-navy-deep shadow-brand-sm transition-[transform,background-color,border-color] duration-200 hover:border-brand-blue/30 hover:bg-surface-off active:scale-95 xl:hidden"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {mobileMenuOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-brand-blue via-brand-sky to-brand-sky-light transition-opacity duration-300 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            variants={mobileContainer}
            initial="hidden"
            animate="show"
            exit="exit"
            className="absolute inset-x-0 top-full border-t border-[#E3E9F3] bg-white shadow-[0_24px_48px_-24px_rgba(8,18,38,0.35)] xl:hidden"
          >
            <div className="mx-auto max-w-7xl px-5 pb-6 pt-2 sm:px-6">
              <div>
                {navLinks.map((link, index) => {
                  const active = isActivePath(link.href, pathname);
                  return (
                    <motion.div key={link.href} variants={mobileItem}>
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between gap-3 border-b border-[#EEF2F8] py-3.5 font-heading text-base font-medium transition-colors duration-200 ${
                          active
                            ? "text-brand-blue"
                            : "text-brand-navy-deep hover:text-brand-blue"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="font-mono-ui text-[10px] tracking-wider text-muted-foreground/70">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {link.label}
                        </span>
                        <ArrowUpRight
                          className="size-4 text-muted-foreground/60"
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                variants={mobileItem}
                className="mt-5 flex flex-col gap-2.5"
              >
                {status === "loading" ? null : session ? (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 rounded-full px-4 py-2.5 font-heading text-sm font-medium text-brand-blue transition-colors hover:bg-brand-blue/[0.06]"
                  >
                    <PenLine className="size-4" aria-hidden="true" />
                    {session.user?.name}
                  </Link>
                ) : (
                  <Link
                    href="/auth/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 rounded-full px-4 py-2.5 font-heading text-sm font-medium text-brand-navy-deep transition-colors hover:bg-surface-off"
                  >
                    <LogIn className="size-4" aria-hidden="true" />
                    Sign In
                  </Link>
                )}
                <Button
                  onClick={() => {
                    setQuoteOpen(true);
                    setMobileMenuOpen(false);
                  }}
                  className="group h-11 w-full rounded-full bg-brand-gradient font-heading font-semibold text-white shadow-brand-md transition-[transform,filter] duration-200 hover:brightness-110 active:scale-[0.98]"
                >
                  Request a Quote
                  <ArrowRight
                    className="ml-1.5 size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </header>
  );
}
