"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { LivePreviewModal } from "@/components/live-preview-modal";

export interface PortfolioProject {
  title: string;
  tagline: string;
  description: string;
  url: string;
  /** Optional same-origin dynamic live preview route for sites that send X-Frame-Options */
  previewUrl?: string;
  /** Static image used when the site cannot be embedded (login-only or fallback if preview fails) */
  screenshot?: string;
  tech: string[];
  gradient: string;
  accent: string;
}

const featuredProjects: PortfolioProject[] = [
  {
    title: "TailsInfo",
    tagline: "Pet QR digital identity platform",
    description:
      "A platform that gives every pet a unique QR-based digital identity — helping reunite lost pets with owners, keep health records and connect a pet community through one scan.",
    url: "https://tailsinfo.com/",
    previewUrl: "/api/live-preview?site=tailsinfo",
    screenshot: "/images/portfolio/tailsinfo.webp",
    tech: ["Next.js", "PostgreSQL", "QR Code API", "Tailwind CSS"],
    gradient: "from-amber-600 via-orange-500 to-rose-500",
    accent: "#D97706",
  },
  {
    title: "Trikal Security",
    tagline: "Security services website",
    description:
      "A professional site for a firm staffed by ex-NSG and ex-Special Forces personnel, serving banks and commercial sites across India.",
    url: "https://www.trikalsecurity.com/",
    screenshot: "/images/portfolio/trikal.webp",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    gradient: "from-slate-900 via-slate-800 to-slate-700",
    accent: "#0F172A",
  },
  {
    title: "Hotel The Mumbai Resort",
    tagline: "Hotel, banquet hall & restaurant",
    description:
      "A resort website with rooms, poolside deck, banquet halls and direct WhatsApp booking for guests in Kolaras, Shivpuri.",
    url: "https://hotelthemumbairesort.com/",
    screenshot: "/images/portfolio/hotel-mumbai-resort.webp",
    tech: ["Next.js", "Tailwind CSS", "WhatsApp Booking"],
    gradient: "from-stone-700 via-amber-600 to-orange-500",
    accent: "#B45309",
  },
  {
    title: "Dabbik",
    tagline: "Mess & tiffin marketplace + kitchen console",
    description:
      "A marketplace for verified messes and tiffin services, with a console for QR attendance, member plans, delivery and accounts. Part of ORVOPS.",
    url: "https://dabbik.com/",
    screenshot: "/images/portfolio/dabbik.webp",
    tech: ["Next.js", "PostgreSQL", "QR Attendance"],
    gradient: "from-lime-600 via-green-600 to-emerald-600",
    accent: "#16A34A",
  },
  {
    title: "Worm Cleaner",
    tagline: "Open-source Mac & Windows cleaner",
    description:
      "A free, MIT-licensed desktop cleaner for caches, app leftovers and storage monitoring — native Swift and .NET, with no telemetry.",
    url: "https://worm.clepsydratechnologies.com/",
    screenshot: "/images/portfolio/worm.webp",
    tech: ["Swift", ".NET / C#", "MIT Licensed"],
    gradient: "from-cyan-700 via-teal-600 to-emerald-500",
    accent: "#0891B2",
  },
];

function ProjectCard({
  project,
  featured = false,
}: {
  project: PortfolioProject;
  featured?: boolean;
}) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const host = project.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <>
      <article
        className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E3E9F3] bg-white shadow-brand-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-brand-md ${
          featured ? "md:col-span-2" : ""
        }`}
      >
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          aria-label={`Open preview for ${project.title}`}
          className="block w-full cursor-pointer text-left"
        >
          <div className="flex items-center gap-2 border-b border-[#E3E9F3] bg-[#F4F7FB] px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-[#FF5F57]" />
              <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="size-2.5 rounded-full bg-[#28C840]" />
            </span>
            <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md border border-[#E3E9F3] bg-white px-2.5 py-1">
              <Globe className="size-3 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="truncate font-mono-ui text-[10px] text-muted-foreground">
                {host}
              </span>
            </span>
          </div>
          <div
            className={`relative w-full overflow-hidden bg-surface-off ${
              featured ? "aspect-[16/9]" : "aspect-[16/10]"
            }`}
          >
            {project.screenshot ? (
              <Image
                src={project.screenshot}
                alt={`${project.title} website screenshot`}
                fill
                sizes={featured ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 30vw"}
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="grid size-full place-items-center font-heading text-lg font-semibold text-brand-navy">
                {project.title}
              </div>
            )}
            <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-brand-navy-deep/90 px-3 py-1.5 font-heading text-xs font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
              <Eye className="size-3.5" aria-hidden="true" />
              Open preview
            </span>
          </div>
        </button>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3
                className={`font-heading font-bold text-brand-navy-deep ${
                  featured ? "text-xl md:text-2xl" : "text-lg"
                }`}
              >
                {project.title}
              </h3>
              <p className="mt-0.5 font-body text-xs font-medium text-brand-blue">
                {project.tagline}
              </p>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title} live site`}
              className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#E3E9F3] text-brand-navy-deep transition-all duration-200 hover:border-brand-blue hover:bg-brand-blue hover:text-white"
            >
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          <p
            className={`mt-2.5 font-body text-sm leading-relaxed text-muted-foreground ${
              featured ? "line-clamp-2 max-w-2xl" : "line-clamp-2"
            }`}
          >
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[#EEF2F8] pt-4">
            {project.tech.slice(0, featured ? 4 : 3).map((t) => (
              <span
                key={t}
                className="rounded-full bg-[#EEF4FC] px-2.5 py-1 font-body text-[11px] font-medium text-brand-navy"
              >
                {t}
              </span>
            ))}
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-button border border-[#D5DEEC] px-3 py-1.5 font-heading text-xs font-semibold text-brand-navy-deep transition-colors hover:border-brand-navy-deep hover:bg-brand-navy-deep hover:text-white"
            >
              <Eye className="size-3.5" aria-hidden="true" />
              Preview
            </button>
          </div>
        </div>
      </article>

      <LivePreviewModal
        project={project}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
      />
    </>
  );
}

export default function PortfolioSection() {
  return (
    <section id="work" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(74,157,232,0.08),transparent_70%)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Selected work</span>
            <h2 className="mt-4 font-heading text-[2.25rem] font-bold leading-[1.08] tracking-[-0.025em] text-brand-navy-deep md:text-[2.85rem]">
              Software we&apos;ve shipped
            </h2>
            <p className="mt-4 font-body text-lg leading-relaxed text-muted-foreground">
              Live websites and platforms built for real clients. Open any preview
              to inspect it here, or visit the live site.
            </p>
          </div>
          <Button
            asChild
            variant="outline"
            className="h-11 shrink-0 rounded-button border-[#D5DEEC] font-heading font-semibold text-brand-navy-deep hover:border-brand-navy-deep hover:bg-brand-navy-deep hover:text-white"
          >
            <Link href="/portfolio">
              View full portfolio
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.title} project={project} featured={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
