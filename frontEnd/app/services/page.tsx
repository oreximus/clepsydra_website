import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ProjectEnquiryButton } from "@/components/quote-modal";
import { Button } from "@/components/ui/button";
import { ClepsydraOrb } from "@/components/graphics/clepsydra-orb";
import { services } from "@/lib/services";
import { SITE_URL, SOCIAL_IMAGE } from "@/lib/site";

const url = `${SITE_URL}/services`;
const description =
  "Explore Clepsydra Technologies’ web and mobile development, automation, data analytics, AI workflows, UI/UX design, software consultancy, and application testing services.";

export const metadata: Metadata = {
  title: "Software Development Services",
  description,
  alternates: { canonical: url },
  openGraph: {
    title: "Software Development Services — Clepsydra Technologies",
    description,
    url,
    type: "website",
    images: [SOCIAL_IMAGE],
  },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-16 md:pt-[72px]">
        <section className="relative overflow-hidden bg-hero-gradient px-6 py-16 text-white md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_80%_90%_at_30%_40%,black,transparent)]"
          />
          <ClepsydraOrb
            id="services-index-orb"
            className="pointer-events-none absolute -right-24 top-1/2 hidden size-[460px] -translate-y-1/2 text-white/10 md:block"
          />
          <div className="relative mx-auto max-w-6xl">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
            >
              <ArrowLeft className="size-4" /> Home
            </Link>
            <div className="section-label-light">Services</div>
            <h1 className="mt-4 max-w-4xl font-heading text-4xl font-bold leading-tight md:text-6xl">
              Software services, scoped around one outcome
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              Eight ways we help teams ship and improve software. Every service page lists typical
              deliverables, what affects scope and a related project.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ProjectEnquiryButton
                intent="unsure"
                projectContext="Services overview"
                className="rounded-button bg-white font-semibold text-brand-navy-deep hover:bg-white/90"
              >
                Help me choose
              </ProjectEnquiryButton>
              <Button
                asChild
                variant="outline"
                className="rounded-button border-white/30 bg-white/5 font-semibold text-white hover:bg-white/15 hover:text-white"
              >
                <Link href="/project-planning">Build a project brief</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-[#E3E9F3] bg-white p-6 shadow-brand-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-brand-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 active:scale-[0.99]"
                >
                  <span className="mb-5 flex size-11 items-center justify-center rounded-xl bg-[#EEF4FC] text-brand-blue ring-1 ring-inset ring-brand-blue/10 transition-colors duration-200 group-hover:bg-brand-blue group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-heading text-lg font-semibold leading-snug text-brand-navy-deep">
                    {service.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-heading text-xs font-semibold text-brand-blue">
                    View service
                    <ArrowRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col justify-between gap-6 rounded-card border border-[#E5EAF4] bg-surface-off p-6 sm:p-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-heading text-xl font-bold text-brand-navy-deep">
                Not sure which service fits?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Answer four questions about what you want to build, how it works today, your
                timeline and what you already have. You&apos;ll get an editable brief to send us.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ProjectEnquiryButton
                intent="unsure"
                projectContext="Services overview"
                className="rounded-button bg-brand-gradient font-semibold text-white hover:brightness-110"
              >
                Talk to an engineer
              </ProjectEnquiryButton>
              <Button asChild variant="outline" className="rounded-button font-semibold">
                <Link href="/project-planning">Plan your project</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
