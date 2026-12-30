"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Search } from "lucide-react";
import {
  useCaseProducts,
  useCases,
  type UseCaseProductSlug,
} from "@/lib/use-cases";

export function UseCaseLibrary({ id = "use-cases" }: { id?: string }) {
  const [query, setQuery] = useState("");
  const [product, setProduct] = useState<UseCaseProductSlug | "all">("all");

  const filtered = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return useCases.filter((useCase) => {
      if (product !== "all" && useCase.productSlug !== product) return false;
      if (terms.length === 0) return true;
      const haystack = [
        useCase.title,
        useCase.summary,
        useCase.outcome,
        useCase.product,
        ...useCase.keywords,
        ...useCase.steps,
      ]
        .join(" ")
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }, [query, product]);

  const clearing = query.trim().length > 0 || product !== "all";

  return (
    <div id={id} className="scroll-mt-24">
      <div className="rounded-card border border-[#E5EAF4] bg-surface-off p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <label className="block w-full lg:max-w-md">
            <span className="font-heading text-sm font-semibold text-brand-navy-deep">
              Search use cases
            </span>
            <span className="relative mt-2 block">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                maxLength={120}
                placeholder="e.g. tiffin renewal, bed availability, stock transfer"
                className="block h-11 w-full rounded-lg border border-[#D5DEEC] bg-white pl-9 pr-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-1"
              />
            </span>
          </label>

          <div
            role="group"
            aria-label="Filter use cases by product"
            className="flex flex-wrap gap-2"
          >
            {useCaseProducts.map((item) => {
              const selected = product === item.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setProduct(item.slug)}
                  aria-pressed={selected}
                  className={`rounded-full border px-3.5 py-1.5 font-heading text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 active:scale-[0.98] ${
                    selected
                      ? "border-brand-navy-deep bg-brand-navy-deep text-white"
                      : "border-[#D5DEEC] bg-white text-[#3D4759] hover:border-brand-blue/40 hover:text-brand-navy-deep"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
          <p aria-live="polite">
            Showing {filtered.length} of {useCases.length} use cases
          </p>
          {clearing && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setProduct("all");
              }}
              className="font-heading font-semibold text-brand-blue hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-card border border-dashed border-[#D5DEEC] bg-white p-8 text-center">
          <p className="font-heading text-base font-semibold text-brand-navy-deep">
            No use cases match that search.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try a shorter phrase, or browse all products.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setProduct("all");
            }}
            className="mt-4 rounded-button bg-brand-gradient px-4 py-2 font-heading text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
          >
            Show all use cases
          </button>
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {filtered.map((useCase) => (
            <li key={useCase.slug} id={useCase.slug} className="scroll-mt-24">
              <article className="flex h-full flex-col rounded-card border border-[#E5EAF4] bg-white p-5 shadow-brand-sm sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-sky/25 bg-[#EEF6FD] px-3 py-1 font-heading text-[11px] font-semibold text-brand-navy">
                    {useCase.product}
                  </span>
                  <span className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70">
                    Use case
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-brand-navy-deep">
                  {useCase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {useCase.summary}
                </p>
                <ol className="mt-4 space-y-2 border-t border-[#EEF2F8] pt-4 text-sm text-[#374151]">
                  {useCase.steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-[#EEF6FD] font-mono-ui text-[10px] font-semibold text-brand-blue">
                        {index + 1}
                      </span>
                      <span className="leading-snug">{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 flex items-start gap-2 rounded-lg bg-surface-off px-3 py-2.5 text-xs leading-relaxed text-brand-navy">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-brand-blue" aria-hidden="true" />
                  <span>
                    <span className="font-semibold">What changes: </span>
                    {useCase.outcome}
                  </span>
                </p>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 pt-4 border-t border-[#EEF2F8]">
                  {useCase.links.map((link) =>
                    link.external ? (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-brand-blue hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                      >
                        {link.label}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-brand-blue hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                      >
                        {link.label}
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    ),
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
