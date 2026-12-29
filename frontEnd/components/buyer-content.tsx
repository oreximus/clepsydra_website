import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { solutions } from "@/lib/solutions";

export function SolutionLinks() {
  return (
    <section aria-labelledby="industry-solutions" className="bg-surface-off pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-card border border-[#E5EAF4] bg-white p-5 shadow-brand-sm sm:p-7">
          <h2 id="industry-solutions" className="font-heading text-xl font-semibold text-brand-navy-deep">
            Explore by business type
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {solutions.map(({ slug, sector }) => (
              <li key={slug}>
                <Link href={`/solutions/${slug}`} className="flex h-full items-center justify-between gap-2 rounded-lg bg-surface-off px-4 py-3 text-sm font-semibold text-brand-navy-deep hover:text-brand-blue">
                  {sector} <ArrowRight className="size-4 shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const questions = [
  {
    question: "What happens after I send an enquiry?",
    answer: "We review your message and reply within 24–48 hours. We may suggest a technical conversation to understand your workflow, integrations and goals before recommending a next step.",
  },
  {
    question: "How do you estimate the cost and timeline?",
    answer: "We look at the workflows, user roles, integrations and existing data that the project needs. Your proposal sets out the scope, milestones and assumptions before work starts.",
  },
  {
    question: "Who owns the source code and accounts?",
    answer: "Your proposal sets out what you receive, who owns the code and accounts, and what access is included at handover. For ORVOPS products, access and licensing follow the product terms.",
  },
  {
    question: "How do changes to the scope work?",
    answer: "We discuss how a requested change affects the agreed work, cost and timeline before adding it to the project.",
  },
  {
    question: "Can you work on my existing app or connect to the tools I use?",
    answer: "Yes. Tell us what you have and where it’s failing or slowing you down. We can assess the existing scope and recommend a fix, an integration or a larger improvement.",
  },
  {
    question: "What support is available after launch?",
    answer: "We set out handover and support terms in the proposal. Share your hosting, maintenance or release needs during scoping so we can plan the right coverage.",
  },
];

export function ProjectFaq() {
  return (
    <section aria-labelledby="project-faq" className="bg-white py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-6">
        <h2 id="project-faq" className="mb-5 font-heading text-3xl font-bold text-brand-navy-deep md:text-4xl">Project FAQ</h2>
        <Accordion type="single" collapsible>
          {questions.map(({ question, answer }) => (
            <AccordionItem key={question} value={question}>
              <AccordionTrigger className="gap-4 text-left font-heading text-brand-navy-deep">{question}</AccordionTrigger>
              <AccordionContent className="leading-relaxed text-muted-foreground">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
