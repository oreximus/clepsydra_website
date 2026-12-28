import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  PenLine,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { JoinBlogForm } from "@/components/join-blog-form";
import { BreadcrumbJsonLd } from "@/components/json-ld";

const SITE_URL = "https://www.clepsydratechnologies.com";

export const metadata: Metadata = {
  title: "Join the Blog — Write for Clepsydra Technologies",
  description:
    "Join the Clepsydra Technologies Blog as a contributor. Share practical software development, AI, product and technology insights, get an author byline and publish on an SEO-optimized blog.",
  keywords: [
    "write for us",
    "guest blog",
    "tech blog contributor",
    "software development blog",
    "Clepsydra Technologies blog",
  ],
  alternates: { canonical: `${SITE_URL}/join` },
  openGraph: {
    title: "Join the Blog — Write for Clepsydra Technologies",
    description:
      "Share practical engineering and technology insights with the Clepsydra Blog audience. Get an author byline and an SEO-optimized article page.",
    url: `${SITE_URL}/join`,
    siteName: "Clepsydra Technologies",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Join the Blog — Write for Clepsydra Technologies",
    description:
      "Share practical engineering and technology insights with the Clepsydra Blog audience.",
  },
};

const benefits = [
  {
    icon: Users,
    title: "Real audience, real byline",
    text: "Every published article carries your name and gets featured on the Clepsydra Blog listing and article pages.",
  },
  {
    icon: Search,
    title: "Built for search",
    text: "Articles get clean URLs, meta descriptions, canonical tags, Open Graph previews and Article JSON-LD structured data.",
  },
  {
    icon: PenLine,
    title: "Editorial support",
    text: "Our team helps tighten structure, headings and references so your idea reads clearly and ranks better.",
  },
  {
    icon: Globe,
    title: "Zero publishing cost",
    text: "Joining and publishing is free. Write in Markdown, upload a cover image and get it automatically optimized to WebP.",
  },
];

const topics = [
  "Web Development",
  "AI & Automation",
  "Mobile Apps",
  "UI/UX Design",
  "Cloud & DevOps",
  "Data & Analytics",
  "Software Testing & Security",
  "Startups & Product",
];

const guidelines = [
  "Original, unpublished work written for Clepsydra readers",
  "800–2,000 words with clear headings and practical takeaways",
  "At least one real example, code snippet or case study",
  "Accurate claims with sources linked in the references section",
  "No spammy backlinks or purely promotional posts",
];

const steps = [
  {
    title: "Create your writer account",
    text: "Register with your name and email to open the blog dashboard.",
  },
  {
    title: "Draft your article",
    text: "Use the Markdown editor, add an excerpt, tags, cover image and multiple reference links.",
  },
  {
    title: "Submit for review",
    text: "Publish or save a draft. Our editors review for clarity, accuracy and structure.",
  },
  {
    title: "Go live",
    text: "Once approved, your article is live on the blog with your byline and SEO markup.",
  },
];

const faqs = [
  {
    q: "Who can join the Clepsydra Blog?",
    a: "Developers, designers, founders, students and technology professionals can join. If you have practical experience or a well-researched perspective on software and technology, we'd like to hear from you.",
  },
  {
    q: "Is there a fee to publish?",
    a: "No. Joining the blog and publishing is completely free. We do not charge for contributor accounts or article publication.",
  },
  {
    q: "Can I include links in my article?",
    a: "Yes. Each blog post supports multiple reference links, which are shown in the Links & References section and included in the article's structured data for search engines. Links should be relevant sources, not spam.",
  },
  {
    q: "How long does review take?",
    a: "Most pitches and drafts are reviewed within 2–3 business days. If changes are needed, we'll share specific editorial notes.",
  },
  {
    q: "Do I get an author byline?",
    a: "Yes. Your name appears on the article page and in the article schema so readers and search engines can see who wrote it.",
  },
];

export default function JoinBlogPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: "Join Blog", url: `${SITE_URL}/join` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main className="pt-24">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[#E5EAF4] bg-surface-off">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -right-24 size-96 rounded-full bg-brand-blue/10 blur-3xl" />
            <div className="absolute -bottom-32 -left-20 size-80 rounded-full bg-brand-sky/10 blur-3xl" />
          </div>
          <div className="relative max-w-5xl mx-auto px-6 lg:px-8 py-16 md:py-24 text-center">
            <div className="section-label justify-center">
              <Sparkles className="size-3.5" />
              Write for Clepsydra
            </div>
            <h1 className="font-heading text-[2.25rem] md:text-[3.5rem] font-bold text-brand-navy-deep mt-4 mb-5 leading-[1.1]">
              Write for the Clepsydra Blog
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Share practical lessons from building software, shipping
              products and working with modern technology. Get an author
              byline, editorial review and an SEO-ready article page.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/auth/register?callbackUrl=%2Fdashboard%2Fblog%2Fnew"
                className="inline-flex items-center justify-center gap-2 rounded-button bg-brand-gradient text-white font-heading font-semibold px-6 min-h-11 shadow-brand-md hover:brightness-110 transition-all w-full sm:w-auto"
              >
                <PenLine className="size-4" />
                Create Writer Account
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/auth/login?callbackUrl=%2Fdashboard"
                className="inline-flex items-center justify-center gap-2 rounded-button border border-[#D7E0F0] bg-white text-brand-navy-deep font-heading font-semibold px-6 min-h-11 hover:border-brand-blue/40 hover:bg-[#F7F9FC] transition-all w-full sm:w-auto"
              >
                Writer Sign In
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-body text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-green-600" />
                Free to join
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-green-600" />
                Author byline
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-green-600" />
                SEO-optimized pages
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-green-600" />
                Editorial review
              </span>
            </div>
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Benefits */}
          <section className="py-16 md:py-20">
            <div className="text-center mb-12">
              <div className="section-label justify-center">Why write with us</div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy-deep mt-3">
                Publish work that helps readers build better software
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="rounded-2xl border border-[#E5EAF4] bg-white p-6 shadow-brand-sm hover:shadow-brand-md transition-shadow"
                  >
                    <div className="size-10 rounded-xl bg-[#EEF6FD] text-brand-blue flex items-center justify-center mb-4">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="font-heading text-base font-bold text-brand-navy-deep mb-2">
                      {benefit.title}
                    </h3>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">
                      {benefit.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Topics + guidelines */}
          <section className="pb-16 md:pb-20 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#E5EAF4] p-7 md:p-8">
              <div className="section-label mb-3">Topics</div>
              <h2 className="font-heading text-2xl font-bold text-brand-navy-deep mb-5">
                What we publish
              </h2>
              <div className="flex flex-wrap gap-2">
                {topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-full bg-[#EEF6FD] px-3.5 py-1.5 font-body text-sm font-medium text-brand-blue"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[#E5EAF4] p-7 md:p-8">
              <div className="section-label mb-3">Guidelines</div>
              <h2 className="font-heading text-2xl font-bold text-brand-navy-deep mb-5">
                Editorial standards
              </h2>
              <ul className="space-y-3">
                {guidelines.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 font-body text-sm text-[#374151]">
                    <ShieldCheck className="size-4 text-brand-blue mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Steps */}
          <section className="pb-16 md:pb-20">
            <div className="text-center mb-12">
              <div className="section-label justify-center">How it works</div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy-deep mt-3">
                From idea to published article
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-4">
              {steps.map((step, index) => (
                <div key={step.title} className="relative rounded-2xl bg-surface-off border border-[#E5EAF4] p-6">
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-gradient text-white font-heading text-sm font-bold mb-4">
                    {index + 1}
                  </span>
                  <h3 className="font-heading text-base font-bold text-brand-navy-deep mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Application form + FAQ */}
          <section className="pb-20">
            <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-start">
              <div>
                <div className="section-label mb-3">Apply</div>
                <h2 className="font-heading text-3xl font-bold text-brand-navy-deep mb-2">
                  Pitch us your idea
                </h2>
                <p className="font-body text-muted-foreground mb-6">
                  Prefer to introduce yourself before writing? Send a short
                  pitch and we&apos;ll get back to you. Or create an account
                  right away and start drafting.
                </p>
                <JoinBlogForm />
              </div>

              <div>
                <div className="section-label mb-3">FAQ</div>
                <h2 className="font-heading text-3xl font-bold text-brand-navy-deep mb-6">
                  Contributor questions
                </h2>
                <div className="space-y-3">
                  {faqs.map((item) => (
                    <details
                      key={item.q}
                      className="group rounded-xl border border-[#E5EAF4] bg-white p-4 open:shadow-brand-sm"
                    >
                      <summary className="cursor-pointer list-none min-h-11 font-heading text-sm font-semibold text-brand-navy-deep flex items-center justify-between gap-3">
                        {item.q}
                        <span className="text-brand-blue text-lg leading-none group-open:rotate-45 transition-transform">
                          +
                        </span>
                      </summary>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed mt-3">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-brand-navy-deep p-6 text-white">
                  <div className="flex items-center gap-2 text-brand-sky-light font-heading text-sm font-semibold mb-2">
                    <Clock className="size-4" />
                    Ready to start writing?
                  </div>
                  <p className="font-body text-sm text-white/70 mb-4">
                    Create your free writer account and publish from the blog
                    dashboard.
                  </p>
                  <Link
                    href="/auth/register?callbackUrl=%2Fdashboard%2Fblog%2Fnew"
                    className="inline-flex items-center gap-2 rounded-button bg-white text-brand-navy-deep font-heading text-sm font-semibold px-5 min-h-11 hover:bg-brand-sky-light transition-colors"
                  >
                    <PenLine className="size-4" />
                    Join the Blog
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
