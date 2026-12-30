import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ClientStory } from "@/lib/client-stories";

export function ClientStoryCard({ story }: { story: ClientStory }) {
  const links = [story.primary, story.secondary].filter(
    (link): link is NonNullable<typeof link> => Boolean(link),
  );

  return (
    <article className="flex h-full flex-col rounded-card border border-[#E5EAF4] bg-white p-5 shadow-brand-sm sm:p-6">
      <p className="eyebrow">{story.sector}</p>
      <h3 className="mt-2 font-heading text-xl font-bold text-brand-navy-deep">
        {story.client}
      </h3>
      <div className="mt-4 grid gap-3">
        <div className="rounded-lg border border-[#E5EAF4] bg-surface-off p-3.5">
          <p className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Before
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">{story.before}</p>
        </div>
        <div className="rounded-lg border border-brand-blue/25 bg-[#F7FBFF] p-3.5">
          <p className="font-mono-ui text-[10px] uppercase tracking-[0.16em] text-brand-blue">
            Today
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">{story.after}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-brand-navy-deep">
        <span className="font-semibold">{story.outcomeLabel}: </span>
        {story.outcome}
      </p>
      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 border-t border-[#EEF2F8] pt-4 mt-5">
        {links.map((link) =>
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
  );
}
