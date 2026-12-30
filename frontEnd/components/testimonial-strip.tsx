import { Quote } from "lucide-react";
import { testimonials } from "@/lib/testimonials";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function TestimonialStrip({ heading = "What clients say" }: { heading?: string }) {
  return (
    <section aria-label={heading}>
      <div className="mb-6 max-w-2xl">
        <p className="eyebrow">Client words</p>
        <h2 className="mt-3 font-heading text-2xl font-bold text-brand-navy-deep md:text-3xl">
          {heading}
        </h2>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <figure
            key={testimonial.name}
            className="flex h-full flex-col justify-between rounded-card border border-[#E5EAF4] bg-white p-6 shadow-brand-sm"
          >
            <div>
              <Quote className="size-5 text-brand-sky" aria-hidden="true" />
              <blockquote className="mt-3 text-sm leading-relaxed text-[#374151]">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
            </div>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-[#EEF2F8] pt-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#EEF6FD] font-heading text-xs font-bold text-brand-blue">
                {initials(testimonial.name)}
              </span>
              <span>
                <span className="block font-heading text-sm font-semibold text-brand-navy-deep">
                  {testimonial.name}
                </span>
                <span className="block text-xs text-muted-foreground">{testimonial.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
