"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { CaseStudyWalkthroughStep } from "@/lib/portfolio-case-studies";

export function CaseStudyWalkthrough({
  steps,
  productName,
}: {
  steps: CaseStudyWalkthroughStep[];
  productName: string;
}) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const step = steps[index];

  return (
    <section aria-labelledby="walkthrough-heading" className="mt-12">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Interactive walkthrough</p>
          <h2
            id="walkthrough-heading"
            className="mt-2 font-heading text-2xl font-bold text-brand-navy-deep"
          >
            Step through the workflow
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Step {index + 1} of {steps.length} · {productName}
        </p>
      </div>

      <div
        role="group"
        aria-label="Walkthrough steps"
        className="mt-5 grid gap-2 sm:flex sm:flex-wrap"
      >
        {steps.map((item, stepIndex) => {
          const selected = stepIndex === index;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setIndex(stepIndex)}
              aria-pressed={selected}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-left font-heading text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 ${
                selected
                  ? "border-brand-blue bg-brand-blue text-white shadow-brand-sm"
                  : "border-[#E5EAF4] bg-white text-brand-navy-deep hover:border-brand-blue/40 hover:bg-surface-off"
              }`}
            >
              <span
                className={`font-mono-ui text-[10px] ${
                  selected ? "text-white/70" : "text-brand-blue"
                }`}
              >
                {String(stepIndex + 1).padStart(2, "0")}
              </span>
              {item.label}
            </button>
          );
        })}
      </div>

      <figure className="mt-4 overflow-hidden rounded-xl border border-[#E5EAF4] bg-surface-off shadow-brand-md">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#F4F7FC] to-[#E6EFFA]">
          <AnimatePresence initial={false}>
            <motion.div
              key={step.src}
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={step.src}
                alt={step.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 1100px"
                className={
                  step.fit === "contain"
                    ? "object-contain p-4 sm:p-8"
                    : "object-cover object-top"
                }
              />
            </motion.div>
          </AnimatePresence>
        </div>
        <figcaption className="flex flex-col gap-4 border-t border-[#E5EAF4] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div aria-live="polite" className="min-w-0">
            <p className="font-heading text-sm font-semibold text-brand-navy-deep">
              {step.label}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {step.caption}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setIndex((value) => Math.max(0, value - 1))}
              disabled={index === 0}
              aria-label="Previous step"
              className="inline-flex size-9 items-center justify-center rounded-full border border-[#D5DEEC] bg-white text-brand-navy-deep transition-colors hover:border-brand-blue/40 hover:bg-surface-off focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIndex((value) => Math.min(steps.length - 1, value + 1))}
              disabled={index === steps.length - 1}
              aria-label="Next step"
              className="inline-flex size-9 items-center justify-center rounded-full border border-[#D5DEEC] bg-white text-brand-navy-deep transition-colors hover:border-brand-blue/40 hover:bg-surface-off focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
