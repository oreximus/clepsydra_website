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
    title: `${solution.sector} Software | Clepsydra Technologies`,
    description: solution.description,
    alternates: { canonical: `${SITE_URL}/solutions/${slug}` },
  };
}

export default async function SolutionPage({ params }: PageProps) {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) notFound();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-16 md:pt-[72px]">
        <section className="bg-hero-gradient px-6 py-16 text-white md:py-20">
          <div className="mx-auto max-w-6xl">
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
              <li key={title} className="rounded-card border border-[#E5EAF4] bg-white p-5 shadow-brand-sm">
                <h3 className="font-heading font-semibold text-brand-navy-deep">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 rounded-card border border-[#E5EAF4] bg-surface-off p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-brand-navy-deep">{solution.faq.question}</h2>
            <p className="mt-3 text-muted-foreground">{solution.faq.answer}</p>
            <ProjectEnquiryButton projectContext={solution.sector}
              className="mt-5 rounded-button bg-brand-gradient font-semibold text-white hover:brightness-110">
              Discuss your setup
            </ProjectEnquiryButton>
          </div>
        </section>
      </main>
    </div>
  );
}
