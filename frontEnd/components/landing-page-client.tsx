"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clock,
  Layers,
  Mail,
  MessageCircle,
  PhoneCall,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ProjectFaq, SolutionLinks } from "@/components/buyer-content";
import { ProjectEnquiryButton } from "@/components/quote-modal";
import { ContactForm } from "@/components/contact-form";
import { ServiceQueryModal } from "@/components/service-query-modal";
import { services } from "@/lib/services";
import { Navbar } from "@/components/navbar";
import { OrvopsShowcase } from "@/components/orvops-showcase";
import PortfolioSection from "@/components/portfolio-section";
import TechStackSection from "@/components/tech-stack";
import { ProcessSection } from "@/components/process-section";
import { ClepsydraOrb } from "@/components/graphics/clepsydra-orb";
import { IsoStack } from "@/components/graphics/iso-stack";
import { AnimatedNumber } from "@/components/motion-primitives/animated-number";
import { Magnetic } from "@/components/motion-primitives/magnetic";

const stats = [
  { value: 8, suffix: "+", label: "Core services", detail: "Web, mobile, AI, ERP" },
  { value: 20, suffix: "+", label: "Projects delivered", detail: "Websites, apps & platforms" },
  { value: 4, suffix: "", label: "ORVOPS platforms", detail: "Owned & run by Clepsydra" },
  { value: 10, suffix: "", label: "Technologies", detail: "Production engineering stack" },
];

const heroWords = [
  "Modern Software",
  "Scalable Systems",
  "Clean Code",
  "Digital Solutions",
  "Cloud-Native Apps",
  "Smart Automation",
  "Robust Platforms",
];

function AnimatedHeroText() {
  const [index, setIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    let swap: number | undefined;
    const interval = window.setInterval(() => {
      setTransitioning(true);
      swap = window.setTimeout(() => {
        setIndex((value) => (value + 1) % heroWords.length);
        setTransitioning(false);
      }, 450);
    }, 3200);
    return () => {
      window.clearInterval(interval);
      if (swap) window.clearTimeout(swap);
    };
  }, [prefersReduced]);

  return (
    <span className="inline-flex items-baseline">
      <span
        className={`inline-block animate-gradient-shimmer bg-gradient-to-r from-[#7EC8F4] via-[#4A9DE8] to-[#9AD2F7] bg-[length:200%_100%] bg-clip-text text-transparent transition-[opacity,transform,filter] duration-500 ease-out motion-reduce:transition-none ${
          transitioning
            ? "-translate-y-2 scale-[0.97] opacity-0 blur-[6px]"
            : "translate-y-0 scale-100 opacity-100 blur-0"
        }`}
      >
        {heroWords[index]}
      </span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[0.82em] w-[0.06em] min-w-[3px] translate-y-[0.08em] rounded-full bg-brand-sky-light animate-cursor-blink"
      />
    </span>
  );
}

const heroContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function LandingPageClient() {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedSubService, setSelectedSubService] = useState<string | undefined>(undefined);
  const [modalOpen, setModalOpen] = useState(false);
  const [playHeroVideo, setPlayHeroVideo] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const id = window.setTimeout(() => {
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      if (connection?.saveData) return;
      if (!window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
      setPlayHeroVideo(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video || !playHeroVideo || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.05 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [playHeroVideo]);

  const handleRequestErp = (productName: string) => {
    setSelectedService("ERP & Management Software");
    setSelectedSubService(productName);
    setModalOpen(true);
  };

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ===== HERO ===== */}
        <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-hero-gradient text-white">
          {playHeroVideo && (
            <video
              ref={heroVideoRef}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              onCanPlay={(event) => {
                event.currentTarget.style.opacity = "1";
              }}
              className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-700"
            >
              <source src="/videos/hero_section_vid.mp4" type="video/mp4" />
            </video>
          )}

          {/* Layered overlays keep the copy legible over the footage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050B1C]/95 via-[#081226]/80 to-[#081226]/40"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B1C]/90 via-transparent to-[#050B1C]/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-dark opacity-[0.5] [mask-image:radial-gradient(ellipse_85%_85%_at_35%_40%,black,transparent_80%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 top-1/3 size-[520px] rounded-full bg-brand-blue/20 blur-[140px]"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-28 md:pb-28 md:pt-32 lg:px-8 lg:pb-24 lg:pt-36">
            <motion.div
              variants={heroContainer}
              initial={prefersReduced ? false : "hidden"}
              animate="show"
              className="max-w-4xl"
            >
              <motion.div variants={heroItem}>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 font-heading text-xs font-semibold tracking-wide text-white/75 backdrop-blur-md">
                  <Clock className="size-3.5 text-brand-sky" aria-hidden="true" />
                  Timeless Precision, Modern Solutions
                </span>
              </motion.div>

              <motion.h1
                variants={heroItem}
                className="mt-7 font-heading text-[clamp(2.1rem,7.6vw,4.6rem)] font-bold leading-[1.07] tracking-[-0.035em] text-white"
              >
                Precision Engineering for
                <br />
                <AnimatedHeroText />
              </motion.h1>

              <motion.p
                variants={heroItem}
                className="mt-6 max-w-2xl font-body text-base leading-relaxed text-white/75 sm:text-lg md:text-xl"
              >
                We turn complex ideas into elegant, scalable solutions. From web
                and mobile to AI automation — Clepsydra delivers with timeless
                precision.
              </motion.p>

              <motion.div variants={heroItem} className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Magnetic intensity={0.1} className="sm:w-auto">
                  <ProjectEnquiryButton
                    intent="build"
                    className="h-12 w-full rounded-button bg-white px-8 font-heading text-base font-semibold text-brand-navy-deep shadow-[0_16px_40px_-12px_rgba(126,200,244,0.55)] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-brand-sky-light active:translate-y-0 active:scale-[0.98] sm:w-auto"
                  >
                    Talk to an Engineer
                  </ProjectEnquiryButton>
                </Magnetic>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 w-full rounded-button border-white/20 bg-white/[0.05] px-8 font-heading text-base font-semibold text-white backdrop-blur-sm transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-white/45 hover:bg-white/15 hover:text-white active:translate-y-0 active:scale-[0.98] sm:w-auto"
                >
                  <Link href="/portfolio">View Our Work</Link>
                </Button>
              </motion.div>

              <motion.div
                variants={heroItem}
                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 font-body text-sm text-white/55"
              >
                {["Free consultation", "Custom solutions", "Expert support"].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <Check className="size-4 text-brand-sky" aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </div>

          <a
            href="#services"
            aria-label="Scroll to services"
            className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-white/35 transition-colors hover:text-white lg:block"
          >
            <ChevronDown className="size-6 animate-bounce-subtle" aria-hidden="true" />
          </a>
        </section>

        {/* ===== STATS STRIP ===== */}
        <section className="border-b border-[#E3E9F3] bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <dl className="grid grid-cols-2 md:grid-cols-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col justify-center py-8 md:py-10 ${
                    i % 2 === 1 ? "border-l border-[#EEF2F8] pl-5 md:pl-0" : ""
                  } ${i > 0 ? "md:border-l md:border-[#EEF2F8] md:pl-8" : ""} ${
                    i > 1 ? "border-t border-[#EEF2F8] md:border-t-0" : ""
                  }`}
                >
                  <dd className="font-heading text-4xl font-bold tracking-[-0.03em] text-brand-navy-deep md:text-[2.75rem]">
                    <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                  </dd>
                  <dt className="mt-1.5 font-heading text-sm font-semibold text-brand-navy-deep">
                    {stat.label}
                  </dt>
                  <p className="mt-0.5 font-body text-xs text-muted-foreground">{stat.detail}</p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ===== SERVICES ===== */}
        <section id="services" className="relative scroll-mt-20 overflow-hidden bg-surface-off py-20 md:py-28">
          <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="eyebrow">What we build</span>
                <h2 className="mt-4 font-heading text-[2.25rem] font-bold leading-[1.08] tracking-[-0.025em] text-brand-navy-deep md:text-[2.85rem]">
                  Full-stack engineering, one team
                </h2>
                <Link
                  href="/services"
                  className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-blue hover:text-brand-navy hover:underline"
                >
                  All services
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
              <p className="max-w-md font-body text-base leading-relaxed text-muted-foreground md:pb-1.5">
                From the first prototype to a production platform, we design,
                build, test and hand over software your team can run with
                confidence.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service, i) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group relative flex h-full flex-col rounded-2xl border border-[#E3E9F3] bg-white p-6 text-left shadow-brand-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-brand-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 active:scale-[0.99]"
                  >
                    <div className="mb-5 flex items-start justify-between">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-[#EEF4FC] text-brand-blue ring-1 ring-inset ring-brand-blue/10 transition-colors duration-200 group-hover:bg-brand-blue group-hover:text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="font-heading text-[17px] font-semibold leading-snug text-brand-navy-deep">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 font-body text-sm leading-relaxed text-muted-foreground">
                      {service.shortDescription}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-brand-blue opacity-80 transition-all duration-200 group-hover:opacity-100">
                      View service
                      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="relative mt-8 overflow-hidden rounded-2xl bg-ink-gradient p-7 text-white shadow-brand-lg md:p-8">
              <ClepsydraOrb
                id="services-orb"
                className="absolute -right-20 -top-24 size-80 text-white/15"
              />
              <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-2xl">
                  <h3 className="font-heading text-xl font-semibold text-white">
                    Not sure what you need yet?
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-white/65">
                    Tell us what slows your team down. We&apos;ll help you decide whether to
                    improve existing software, automate a workflow, or build something new.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-4">
                  <ProjectEnquiryButton className="rounded-button bg-white font-heading font-semibold text-brand-navy-deep shadow-brand-md transition-all hover:-translate-y-0.5 hover:bg-brand-sky-light">
                    Help me choose
                  </ProjectEnquiryButton>
                  <Link
                    href="/project-planning"
                    className="text-sm font-semibold text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline"
                  >
                    Project planning guide
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== ORVOPS SUITE ===== */}
        <OrvopsShowcase onRequestErp={handleRequestErp} showDedicatedPageLink />

        <SolutionLinks />

        {/* ===== PORTFOLIO ===== */}
        <PortfolioSection />

        {/* ===== PROCESS ===== */}
        <ProcessSection />

        {/* ===== ABOUT + TECH STACK ===== */}
        <section id="about" className="relative scroll-mt-20 overflow-hidden bg-white py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
              <div>
                <span className="eyebrow">About Clepsydra</span>
                <h2 className="mt-4 font-heading text-[2.25rem] font-bold leading-[1.08] tracking-[-0.025em] text-brand-navy-deep md:text-[2.85rem]">
                  Engineers who care about the details
                </h2>
                <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-muted-foreground sm:text-lg">
                  We are a team of engineers, designers and problem-solvers
                  delivering custom software — and building{" "}
                  <a
                    href="#orvops"
                    className="font-medium text-brand-navy underline decoration-brand-sky/50 underline-offset-4 transition-colors hover:text-brand-blue"
                  >
                    ORVOPS
                  </a>
                  , our own ERP and management software suite for real-world
                  businesses.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#E3E9F3] bg-surface-off/70 p-5">
                    <div className="flex items-center gap-2 font-heading text-sm font-semibold text-brand-navy-deep">
                      <Sparkles className="size-4 text-brand-blue" aria-hidden="true" />
                      Our vision
                    </div>
                    <p className="mt-2.5 font-body text-sm leading-relaxed text-muted-foreground">
                      Building tomorrow&apos;s software today — turning complex ideas into
                      elegant solutions that scale with your business.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E3E9F3] bg-surface-off/70 p-5">
                    <div className="flex items-center gap-2 font-heading text-sm font-semibold text-brand-navy-deep">
                      <Star className="size-4 text-brand-blue" aria-hidden="true" />
                      Our values
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {["Innovation", "Quality", "Customer satisfaction", "Integrity", "Teamwork"].map(
                        (value) => (
                          <span
                            key={value}
                            className="rounded-full border border-[#DCE5F1] bg-white px-2.5 py-1 font-body text-[11px] font-medium text-brand-navy"
                          >
                            {value}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button
                    asChild
                    className="rounded-button bg-brand-gradient font-heading font-semibold text-white shadow-brand-md transition-all hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <Link href="#contact">Talk to an engineer</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-button border-[#D5DEEC] font-heading font-semibold text-brand-navy-deep hover:bg-brand-navy-deep hover:text-white"
                  >
                    <Link href="/project-planning">How we scope work</Link>
                  </Button>
                </div>
              </div>

              {/* Isometric precision stack */}
              <div className="relative">
                <div className="relative overflow-hidden rounded-3xl border border-[#E3E9F3] bg-[linear-gradient(160deg,#F2F8FE_0%,#FFFFFF_55%,#EDF4FC_100%)] p-4 shadow-brand-sm sm:p-8">
                  <IsoStack id="about-stack" className="mx-auto h-auto w-full max-w-[520px]" />
                  <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-1.5 shadow-brand-sm backdrop-blur-sm sm:left-6 sm:top-6">
                    <ShieldCheck className="size-3.5 text-brand-blue" aria-hidden="true" />
                    <span className="font-mono-ui text-[10px] uppercase tracking-[0.12em] text-brand-navy">
                      Owned products
                    </span>
                  </div>
                  <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/70 bg-white/85 px-3 py-1.5 shadow-brand-sm backdrop-blur-sm sm:bottom-6 sm:right-6">
                    <Rocket className="size-3.5 text-brand-blue" aria-hidden="true" />
                    <span className="font-mono-ui text-[10px] uppercase tracking-[0.12em] text-brand-navy">
                      20+ shipped projects
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-20">
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="eyebrow">Tools &amp; technologies</span>
                  <h3 className="mt-3 font-heading text-2xl font-bold tracking-[-0.02em] text-brand-navy-deep md:text-3xl">
                    The stack we ship with
                  </h3>
                </div>
                <p className="max-w-sm font-body text-sm leading-relaxed text-muted-foreground">
                  Chosen per project for reliability, maintainability and the team
                  that will run it after handover.
                </p>
              </div>
              <TechStackSection />
            </div>
          </div>
        </section>

        {/* ===== FOUNDER ===== */}
        <section className="relative overflow-hidden border-y border-[#E3E9F3] bg-surface-off py-20 md:py-24">
          <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-60 [mask-image:radial-gradient(ellipse_60%_80%_at_50%_50%,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="eyebrow justify-center">Leadership</span>
              <h2 className="mt-4 font-heading text-[2.25rem] font-bold leading-[1.08] tracking-[-0.025em] text-brand-navy-deep md:text-[2.5rem]">
                Meet the founder
              </h2>
              <p className="mt-3 font-body text-base leading-relaxed text-muted-foreground">
                The vision behind Clepsydra Technologies, driving innovation with
                precision and purpose.
              </p>
            </div>

            <div className="mx-auto flex max-w-3xl flex-col items-center gap-7 rounded-2xl border border-[#E3E9F3] bg-white p-7 shadow-brand-sm sm:flex-row sm:items-start sm:p-9">
              <div className="relative shrink-0">
                <div className="size-32 overflow-hidden rounded-2xl ring-1 ring-[#E3E9F3] sm:size-36">
                  <Image
                    src="/images/team/namans_pic.webp"
                    alt="Naman Namdev, CEO and Founder of Clepsydra Technologies"
                    width={288}
                    height={288}
                    className="size-full object-cover"
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-2 -right-2 flex size-9 items-center justify-center rounded-xl border border-[#E3E9F3] bg-white text-brand-blue shadow-brand-sm"
                >
                  <Layers className="size-4" />
                </span>
              </div>
              <div className="text-center sm:text-left">
                <h3 className="font-heading text-xl font-bold text-brand-navy-deep">
                  Naman Namdev
                </h3>
                <p className="mt-1 font-mono-ui text-[10px] uppercase tracking-[0.16em] text-brand-blue">
                  CEO &amp; Founder
                </p>
                <p className="mt-4 max-w-lg font-body text-sm leading-relaxed text-muted-foreground">
                  Leading the vision and strategy behind Clepsydra — making sure
                  every solution reflects precision, quality and client success.
                </p>
                <Link
                  href="https://www.linkedin.com/in/namannamdeo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-navy transition-colors hover:text-brand-blue"
                >
                  <svg className="size-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  Connect on LinkedIn
                  <ArrowUpRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="relative isolate overflow-hidden bg-ink-gradient py-20 text-white md:py-24">
          <div className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60" />
          <ClepsydraOrb
            id="cta-orb"
            className="absolute -right-28 top-1/2 hidden size-[520px] -translate-y-1/2 text-white/15 md:block lg:-right-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 bottom-0 size-[340px] rounded-full bg-brand-blue/25 blur-[120px]"
          />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-light">Start a conversation</span>
              <h2 className="mt-4 font-heading text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-white md:text-[2.75rem]">
                Ready to transform your workflow?
              </h2>
              <p className="mt-4 max-w-xl font-body text-base leading-relaxed text-white/70 sm:text-lg">
                Tell us what slows your team down. We&apos;ll review it and reply
                within 24–48 hours with a clear next step — for custom software
                or an ORVOPS walkthrough.
              </p>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <Button
                  asChild
                  className="h-12 rounded-button bg-white px-7 font-heading text-base font-semibold text-brand-navy-deep shadow-brand-md transition-all hover:-translate-y-0.5 hover:bg-brand-sky-light"
                >
                  <a href="#contact">
                    Start your project
                    <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-button border-white/25 bg-white/[0.05] px-7 font-heading text-base font-semibold text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/15 hover:text-white"
                >
                  <a href="https://www.orvops.com/demo" target="_blank" rel="noopener noreferrer">
                    Schedule an ORVOPS demo
                  </a>
                </Button>
              </div>
              <p className="mt-5 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-white/45">
                Free consultation · Custom solutions · Expert support
              </p>
            </div>
          </div>
        </section>

        <ProjectFaq />

        {/* ===== CONTACT ===== */}
        <section id="contact" className="relative scroll-mt-20 overflow-hidden bg-surface-off py-20 md:py-28">
          <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-50 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black,transparent)]" />
          <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <span className="eyebrow justify-center">Contact us</span>
              <h2 className="mt-4 font-heading text-[2.25rem] font-bold leading-[1.08] tracking-[-0.025em] text-brand-navy-deep md:text-[2.85rem]">
                Get in touch
              </h2>
              <p className="mt-4 font-body text-lg leading-relaxed text-muted-foreground">
                Tell us what you want to improve. We&apos;ll get back to you within
                24–48 hours.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
              <ContactForm />

              <div className="space-y-6">
                <div className="rounded-2xl border border-[#E3E9F3] bg-white p-7 shadow-brand-sm sm:p-8">
                  <h3 className="font-heading text-xl font-semibold text-brand-navy-deep">
                    Contact information
                  </h3>
                  <div className="mt-6 space-y-5">
                    <div className="flex items-center gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FC] text-brand-blue">
                        <Mail className="size-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                          Email
                        </p>
                        <Link
                          href="mailto:contact@clepsydratechnologies.com"
                          className="break-all font-body text-sm text-brand-navy-deep transition-colors hover:text-brand-blue"
                        >
                          contact@clepsydratechnologies.com
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FC] text-brand-blue">
                        <PhoneCall className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                          Phone
                        </p>
                        <Link
                          href="tel:+919479946909"
                          className="font-body text-sm text-brand-navy-deep transition-colors hover:text-brand-blue"
                        >
                          +91 9479946909
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF8F1] text-emerald-600">
                        <MessageCircle className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                          WhatsApp
                        </p>
                        <Link
                          href="https://wa.me/919479946909"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-body text-sm text-brand-navy-deep transition-colors hover:text-brand-blue"
                        >
                          Chat with us
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E3E9F3] bg-white p-7 shadow-brand-sm sm:p-8">
                  <h3 className="font-heading text-xl font-semibold text-brand-navy-deep">
                    Quick links
                  </h3>
                  <div className="mt-5 space-y-2.5">
                    {[
                      {
                        label: "ORVOPS — our ERP & management software suite",
                        href: "https://www.orvops.com/",
                        external: true,
                      },
                      {
                        label: "Explore ORVOPS by business type",
                        href: "/management-software",
                        external: false,
                      },
                      {
                        label: "All social links",
                        href: "/clepsydra_links",
                        external: false,
                      },
                    ].map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-transparent bg-surface-off px-4 py-3 font-body text-sm font-medium text-brand-navy-deep transition-all hover:border-brand-blue/25 hover:bg-[#EEF4FC]"
                      >
                        {link.label}
                        <ArrowUpRight
                          className="size-4 shrink-0 text-brand-blue transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <ServiceQueryModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        defaultService={selectedService ?? "Website Development"}
        defaultSubService={selectedSubService}
      />
    </div>
  );
}
