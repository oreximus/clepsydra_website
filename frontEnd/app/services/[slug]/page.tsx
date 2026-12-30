import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { BreadcrumbJsonLd } from "@/components/json-ld";
import { ProjectEnquiryButton } from "@/components/quote-modal";
import { Button } from "@/components/ui/button";
import { ClepsydraOrb } from "@/components/graphics/clepsydra-orb";
import { getService, services } from "@/lib/services";
import { SITE_URL } from "@/lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  const url = `${SITE_URL}/services/${service.slug}`;
  return {
    title: service.title,
    description: service.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      title: `${service.title} — Clepsydra Technologies`,
      description: service.shortDescription,
      url,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = service.icon;
  const related = service.relatedProject;
  const url = `${SITE_URL}/services/${service.slug}`;
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.shortDescription,
    url,
    provider: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: SITE_URL },
        { name: "Services", url: `${SITE_URL}/services` },
        { name: service.title, url },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main className="pt-16 md:pt-[72px]">
        <section className="relative overflow-hidden bg-hero-gradient px-6 py-16 text-white md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_80%_90%_at_30%_40%,black,transparent)]"
          />
          <ClepsydraOrb
            id="service-orb"
            className="pointer-events-none absolute -right-24 top-1/2 hidden size-[460px] -translate-y-1/2 text-white/10 md:block"
          />
          <div className="relative mx-auto max-w-6xl">
            <Link
              href="/services"
              className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
            >
              <ArrowLeft className="size-4" /> All services
            </Link>
            <div className="section-label-light">Service · {service.title}</div>
            <div className="mt-4 flex items-start gap-4">
              <span className="mt-1 hidden size-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-brand-sky-light sm:flex">
                <Icon className="size-7" aria-hidden="true" />
              </span>
              <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight md:text-6xl">
                {service.title}
              </h1>
            </div>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/80">
              {service.summary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ProjectEnquiryButton
                intent="build"
                projectContext={service.title}
                className="rounded-button bg-white font-semibold text-brand-navy-deep hover:bg-white/90"
              >
                Discuss this service
              </ProjectEnquiryButton>
              <Button
                asChild
                variant="outline"
                className="rounded-button border-white/30 bg-white/5 font-semibold text-white hover:bg-white/15 hover:text-white"
              >
                <Link href="/project-planning">Project planning guide</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow">Typical deliverables</p>
              <h2 className="mt-3 font-heading text-2xl font-bold text-brand-navy-deep">
                What you receive
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-3 rounded-xl border border-[#E5EAF4] bg-white p-4 text-sm leading-relaxed text-[#374151] shadow-brand-sm"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#EEF6FD] text-brand-blue">
                      <Check className="size-3" aria-hidden="true" />
                    </span>
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-card border border-[#E5EAF4] bg-surface-off p-6">
                <p className="eyebrow">Scope</p>
                <h2 className="mt-3 font-heading text-2xl font-bold text-brand-navy-deep">
                  What affects scope
                </h2>
                <ul className="mt-5 space-y-4">
                  {service.scopeFactors.map((factor, index) => (
                    <li key={factor} className="flex items-start gap-3 text-sm leading-relaxed text-[#374151]">
                      <span className="font-mono-ui text-[11px] font-medium text-brand-blue">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {factor}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <section
            aria-labelledby="related-project-heading"
            className="mt-12 rounded-card border border-[#E5EAF4] bg-white p-6 shadow-brand-sm sm:p-8"
          >
            <p className="eyebrow">Related project</p>
            <div className="mt-3 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2
                  id="related-project-heading"
                  className="font-heading text-2xl font-bold text-brand-navy-deep"
                >
                  {related.name}
                </h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">{related.description}</p>
              </div>
              <div className="shrink-0">
                {related.external ? (
                  <Button
                    asChild
                    className="rounded-button bg-brand-gradient font-semibold text-white hover:brightness-110"
                  >
                    <a href={related.href} target="_blank" rel="noopener noreferrer">
                      {related.cta}
                      <ArrowUpRight className="ml-2 size-4" aria-hidden="true" />
                    </a>
                  </Button>
                ) : (
                  <Button
                    asChild
                    className="rounded-button bg-brand-gradient font-semibold text-white hover:brightness-110"
                  >
                    <Link href={related.href}>
                      {related.cta}
                      <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          </section>

          <div className="mt-12 flex flex-col justify-between gap-6 rounded-card border border-[#E5EAF4] bg-surface-off p-6 sm:p-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h2 className="font-heading text-xl font-bold text-brand-navy-deep">
                Have a project like this?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Share the workflow, the people who use it and any tools it needs to connect to. We
                can discuss a sensible first milestone.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ProjectEnquiryButton
                intent="build"
                projectContext={service.title}
                className="rounded-button bg-brand-gradient font-semibold text-white hover:brightness-110"
              >
                Discuss your project
              </ProjectEnquiryButton>
              <Button asChild variant="outline" className="rounded-button font-semibold">
                <Link href="/services">All services</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
