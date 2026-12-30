import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ProjectEnquiryButton } from "@/components/quote-modal";
import { Button } from "@/components/ui/button";
import { SITE_URL } from "@/lib/site";
import { solutions } from "@/lib/solutions";
import { getClientStory } from "@/lib/client-stories";
import { getUseCasesByProduct } from "@/lib/use-cases";
import { TestimonialStrip } from "@/components/testimonial-strip";
import { ClepsydraOrb } from "@/components/graphics/clepsydra-orb";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return solutions.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) return {};

  return {
    title: `${solution.sector} Software`,
    description: solution.description,
    alternates: { canonical: `${SITE_URL}/solutions/${slug}` },
  };
}

export default async function SolutionPage({ params }: PageProps) {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) notFound();
  const story = getClientStory(solution.storySlug);
  const relatedUseCases = getUseCasesByProduct(solution.useCaseProduct);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-16 md:pt-[72px]">
        <section className="relative overflow-hidden bg-hero-gradient px-6 py-16 text-white md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_80%_90%_at_30%_40%,black,transparent)]" />
          <ClepsydraOrb id="solution-orb" className="pointer-events-none absolute -right-24 top-1/2 hidden size-[460px] -translate-y-1/2 text-white/10 md:block" />
          <div className="relative mx-auto max-w-6xl">
            <Link href="/management-software#industry-solutions" className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
              <ArrowLeft className="size-4" /> Management software
            </Link>
            <div className="section-label-light">{solution.sector}</div>
            <h1 className="mt-4 max-w-4xl font-heading text-4xl font-bold leading-tight md:text-6xl">{solution.title}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/80">{solution.description}</p>
            <Button asChild className="mt-8 rounded-button bg-white font-semibold text-brand-navy-deep hover:bg-white/90">
              <a href={solution.demoHref}>{solution.demoLabel}<ArrowRight className="ml-2 size-4" /></a>
            </Button>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-heading text-2xl font-bold text-brand-navy-deep">Where work gets stuck</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{solution.problem}</p>
              <Link href={solution.proofHref} className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-blue hover:underline">
                {solution.proofLabel}<ArrowRight className="size-4" />
              </Link>
            </div>
            <Image src={solution.image} alt={solution.imageAlt} width={1200} height={750} sizes="(max-width: 767px) 100vw, 50vw"
              className="h-auto w-full rounded-card border border-[#E5EAF4] bg-surface-off shadow-brand-md" />
          </div>
          <h2 className="mt-12 font-heading text-2xl font-bold text-brand-navy-deep">How {solution.product} fits your workflow</h2>
          <ol className="mt-5 grid gap-4 md:grid-cols-3">
            {solution.workflow.map(({ title, detail }) => (
              <li key={title} className="rounded-card border border-[#E5EAF4] bg-white p-5 shadow-brand-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-brand-md">
                <h3 className="font-heading font-semibold text-brand-navy-deep">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ol>
          <section aria-labelledby="implementation-heading" className="mt-14">
            <p className="eyebrow">Implementation &amp; migration</p>
            <h2 id="implementation-heading" className="mt-3 font-heading text-2xl font-bold text-brand-navy-deep">
              How rollout works
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              A practical path from your current records to a live workflow — starting small and
              expanding once the team is comfortable.
            </p>
            <ol className="mt-6 grid gap-4 md:grid-cols-2">
              {solution.implementation.map((step, index) => (
                <li key={step.title} className="rounded-card border border-[#E5EAF4] bg-white p-5 shadow-brand-sm">
                  <span className="font-mono-ui text-[11px] font-medium text-brand-blue">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1.5 font-heading font-semibold text-brand-navy-deep">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
                </li>
              ))}
            </ol>
          </section>

          {story && (
            <section aria-labelledby="solution-story-heading" className="mt-12 rounded-card border border-[#E5EAF4] bg-surface-off p-6 sm:p-8">
              <p className="eyebrow">Client story · {story.client}</p>
              <h2 id="solution-story-heading" className="mt-3 font-heading text-2xl font-bold text-brand-navy-deep">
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
            </section>
          )}

          <section aria-labelledby="use-cases-heading" className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">Use-case library</p>
                <h2 id="use-cases-heading" className="mt-3 font-heading text-2xl font-bold text-brand-navy-deep">
                  Common {solution.product} workflows
                </h2>
              </div>
              <Link href="/management-software#use-cases" className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-brand-blue hover:text-brand-navy hover:underline">
                All use cases <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-5 grid gap-4 md:grid-cols-3">
              {relatedUseCases.map((useCase) => (
                <li key={useCase.slug}>
                  <Link
                    href={`/management-software#${useCase.slug}`}
                    className="group flex h-full flex-col rounded-card border border-[#E5EAF4] bg-white p-5 shadow-brand-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-brand-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
                  >
                    <h3 className="font-heading font-semibold text-brand-navy-deep">{useCase.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{useCase.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-1 font-heading text-xs font-semibold text-brand-blue">
                      Read the steps
                      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-12 rounded-card border border-[#E5EAF4] bg-surface-off p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-brand-navy-deep">{solution.faq.question}</h2>
            <p className="mt-3 text-muted-foreground">{solution.faq.answer}</p>
            <ProjectEnquiryButton projectContext={solution.sector}
              className="mt-5 rounded-button bg-brand-gradient font-semibold text-white hover:brightness-110">
              Discuss your setup
            </ProjectEnquiryButton>
          </div>

          <div className="mt-14">
            <TestimonialStrip heading="What clients say" />
          </div>
        </section>
      </main>
    </div>
  );
}
