import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { ProjectEnquiryButton } from "@/components/quote-modal";
import { GuidedProjectBrief } from "@/components/guided-project-brief";
import { Button } from "@/components/ui/button";
import { SITE_URL } from "@/lib/site";
import { ClepsydraOrb } from "@/components/graphics/clepsydra-orb";

export const metadata: Metadata = {
  title: "Software Project Planning Guide",
  description: "Compare common software project scopes and download a brief to prepare for a technical enquiry.",
  alternates: { canonical: `${SITE_URL}/project-planning` },
};

const projectTypes = [
  { title: "Website or redesign", first: "A page inventory and a prototype of a key page.", scope: "Content, page templates, integrations and migration." },
  { title: "Web or mobile MVP", first: "A working version of the main task a user needs to complete.", scope: "User roles, supported devices, integrations and edge cases." },
  { title: "Workflow automation", first: "A map of one workflow from trigger to result.", scope: "Existing tools, data quality, approvals and exceptions." },
  { title: "Existing software improvement", first: "A prioritized fix plan or a defined bug fix you can verify.", scope: "Reproduction steps, system access, dependencies and release constraints." },
];

export default function ProjectPlanningPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-16 md:pt-[72px]">
        <section className="relative overflow-hidden bg-hero-gradient px-6 py-16 text-white md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-dark opacity-60 [mask-image:radial-gradient(ellipse_80%_90%_at_30%_40%,black,transparent)]" />
          <ClepsydraOrb id="planning-orb" className="pointer-events-none absolute -right-24 top-1/2 hidden size-[460px] -translate-y-1/2 text-white/10 md:block" />
          <div className="relative mx-auto max-w-6xl">
            <Link href="/#services" className="mb-8 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
              <ArrowLeft className="size-4" /> Our services
            </Link>
            <h1 className="font-heading text-4xl font-bold leading-tight md:text-6xl">Plan your software project</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              See what goes into the scope, what a first milestone can look like, and what to bring to a technical conversation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild className="rounded-button bg-white font-semibold text-brand-navy-deep hover:bg-white/90">
                <a href="/clepsydra-project-brief.txt" download>
                  Download the project brief <Download className="ml-2 size-4" />
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-button border-white/30 bg-white/5 font-semibold text-white hover:bg-white/15 hover:text-white">
                <a href="#guided-brief">Build a brief online</a>
              </Button>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
          <GuidedProjectBrief />
          <h2 className="mt-16 font-heading text-2xl font-bold text-brand-navy-deep">What fits your situation?</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {projectTypes.map(({ title, first, scope }) => (
              <article key={title} className="rounded-card border border-[#E5EAF4] bg-white p-6 shadow-brand-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/30 hover:shadow-brand-md">
                <h3 className="font-heading text-lg font-semibold text-brand-navy-deep">{title}</h3>
                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="font-semibold text-brand-navy-deep">Possible first deliverable</dt>
                    <dd className="text-muted-foreground">{first}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-brand-navy-deep">What affects scope</dt>
                    <dd className="text-muted-foreground">{scope}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <div className="mt-12 rounded-card border border-[#E5EAF4] bg-surface-off p-6 sm:p-8">
            <h2 className="font-heading text-xl font-bold text-brand-navy-deep">How we scope and deliver</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Share the workflow, the people who use it and any tools it needs to connect to. We can then discuss an appropriate first milestone and what the estimate needs to cover.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <ProjectEnquiryButton projectContext="Project planning guide"
                className="rounded-button bg-brand-gradient font-semibold text-white hover:brightness-110">
                Discuss your project brief
              </ProjectEnquiryButton>
              <Link href="/blog/process-transparency-how-we-scope-qa-secure-and-deliver-projects"
                className="inline-flex items-center gap-2 font-semibold text-brand-blue hover:underline">
                Read about our delivery process <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
