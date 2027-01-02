import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { portfolioCaseStudies } from "@/lib/portfolio-case-studies";
import { SITE_URL } from "@/lib/site";
import { getClientStory } from "@/lib/client-stories";
import { CaseStudyWalkthrough } from "@/components/case-study-walkthrough";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return portfolioCaseStudies.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioCaseStudies.find((study) => study.slug === slug);
  if (!project) return {};

  const url = `${SITE_URL}/portfolio/${project.slug}`;
  const title = `${project.name} | ${project.title} Case Study`;

  return {
    title,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.description,
      url,
      type: "article",
      images: [{
        url: project.images[0].src,
        alt: project.images[0].alt,
        width: project.images[0].width,
        height: project.images[0].height,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.description,
      images: [project.images[0].src],
    },
  };
}

export default async function PortfolioCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = portfolioCaseStudies.find((study) => study.slug === slug);
  if (!project) notFound();

  const url = `${SITE_URL}/portfolio/${project.slug}`;
  const story = getClientStory(project.slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.name} – ${project.title}`,
    description: project.description,
    mainEntityOfPage: url,
    articleSection: project.category,
    isBasedOn: project.sources?.map(({ url }) => url),
    image: project.images.map(({ src }) => `${SITE_URL}${src}`),
    author: { "@type": "Organization", name: "Clepsydra Technologies", url: SITE_URL },
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-24">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <section className="bg-hero-gradient px-6 py-16 text-white md:py-20">
          <div className="mx-auto max-w-6xl">
            <Link href="/portfolio" className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
              <ArrowLeft className="size-4" /> All portfolio projects
            </Link>
            <div className="section-label-light">Case study · {project.name}{project.category && ` · ${project.category}`}</div>
            <h1 className="mt-4 max-w-4xl font-heading text-4xl font-bold leading-tight md:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/80">{project.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {project.demoUrl && (
                <Button asChild className="rounded-button bg-white text-brand-navy-deep hover:bg-white/90 font-semibold">
                  <a href={project.demoUrl}>Request a walkthrough <ArrowRight className="ml-2 size-4" /></a>
                </Button>
              )}
              <Button asChild variant="outline" className="rounded-button border-white/60 bg-transparent text-white hover:bg-white hover:text-brand-navy-deep">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{project.category ? "Visit the institute website" : "Explore the product"} <ExternalLink className="ml-2 size-4" /></a>
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          {project.walkthrough?.length ? (
            <CaseStudyWalkthrough steps={project.walkthrough} productName={project.name} />
          ) : (
            <figure className="overflow-hidden rounded-xl border border-[#E5EAF4] bg-surface-off shadow-brand-md">
              <Image src={project.images[0].src} alt={project.images[0].alt} width={project.images[0].width ?? 1440} height={project.images[0].height ?? 900} className="h-auto w-full object-contain" priority />
              <figcaption className="border-t border-[#E5EAF4] px-5 py-3 text-sm text-muted-foreground">{project.images[0].alt}</figcaption>
            </figure>
          )}
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-brand-navy-deep">The challenge</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.challenge}</p>
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-brand-navy-deep">What we built</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{project.implementation}</p>
            </div>
          </div>
          {story && (
            <section aria-labelledby="story-heading" className="mt-12 rounded-card border border-[#E5EAF4] bg-surface-off p-6 sm:p-8">
              <p className="eyebrow">Client story</p>
              <h2 id="story-heading" className="mt-3 font-heading text-2xl font-bold text-brand-navy-deep">
                Before and today
              </h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#E5EAF4] bg-white p-5">
                  <h3 className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-muted-foreground">Before</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#374151]">{story.before}</p>
                </div>
                <div className="rounded-xl border border-brand-blue/25 bg-white p-5">
                  <h3 className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-brand-blue">Today</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#374151]">{story.after}</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-brand-navy-deep">
                <span className="font-semibold">{story.outcomeLabel}: </span>
                {story.outcome}
              </p>
              {story.secondary && (
                <Link href={story.secondary.href} className="mt-4 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-blue hover:text-brand-navy hover:underline">
                  {story.secondary.label} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              )}
            </section>
          )}
          <h2 className="mt-12 font-heading text-2xl font-bold text-brand-navy-deep">Key workflows and features</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {project.features.map(({ title, detail }) => (
              <article key={title} className="rounded-xl border border-[#E5EAF4] bg-white p-5 shadow-brand-sm">
                <h3 className="font-heading font-semibold text-brand-navy-deep">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </article>
            ))}
          </div>
          {project.sources && (
            <section className="mt-12" aria-labelledby="project-sources">
              <h2 id="project-sources" className="font-heading text-2xl font-bold text-brand-navy-deep">See the live website</h2>
              <ul className="mt-4 space-y-2">
                {project.sources.map(({ label, url }) => (
                  <li key={url}>
                    <a href={url} className="font-medium text-brand-blue underline underline-offset-4">{label}</a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <h2 className="mt-12 font-heading text-2xl font-bold text-brand-navy-deep">Technology and architecture</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology} className="rounded-full bg-[#EEF6FD] px-3 py-1.5 text-sm font-medium text-brand-navy">{technology}</li>
            ))}
          </ul>
        </section>
        <section className="bg-surface-off px-6 py-14 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-heading text-3xl font-bold text-brand-navy-deep">Have a similar project?</h2>
            <p className="mt-3 text-muted-foreground">Share your requirements with our software development team and discuss a solution for your business.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button asChild className="rounded-button bg-brand-gradient font-semibold text-white hover:brightness-110">
                <Link href="/#contact">Request a consultation <ArrowRight className="ml-2 size-4" /></Link>
              </Button>
              <Button asChild variant="outline" className="rounded-button border-brand-navy-deep/20 font-semibold">
                <a href="https://wa.me/919479946909">Chat on WhatsApp</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
