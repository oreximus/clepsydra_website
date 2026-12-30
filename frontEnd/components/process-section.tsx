import Link from "next/link";
import { ArrowRight, Code2, Layers, Lightbulb, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Review a written scope with your goals, the work included and the first milestone.",
    icon: Lightbulb,
  },
  {
    number: "02",
    title: "Design",
    description:
      "Review a workflow diagram or clickable prototype before development begins.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Develop",
    description:
      "See a working demo, open decisions and what is planned for the next milestone.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Review the launch checklist, handover materials and the support agreed for your project.",
    icon: Rocket,
  },
];

function StepDial({ seed }: { seed: number }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className="absolute inset-0 size-full"
    >
      <circle cx="50" cy="50" r="47" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
      {Array.from({ length: 24 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="2.5"
          x2="50"
          y2={i % 6 === 0 ? 8 : 5.5}
          stroke="currentColor"
          strokeOpacity={i % 6 === 0 ? 0.55 : 0.25}
          strokeWidth="1"
          transform={`rotate(${i * 15 + seed * 3.75} 50 50)`}
        />
      ))}
      <circle
        cx="50"
        cy="50"
        r="37"
        stroke="currentColor"
        strokeOpacity="0.14"
        strokeDasharray="2 5"
      />
    </svg>
  );
}

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden border-y border-[#E3E9F3] bg-surface-off py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-70 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_40%,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="eyebrow justify-center">How we work</span>
          <h2 className="mt-4 font-heading text-[2.25rem] font-bold leading-[1.1] tracking-[-0.025em] text-brand-navy-deep md:text-[2.85rem]">
            From first call to launch
          </h2>
          <p className="mt-4 font-body text-lg leading-relaxed text-muted-foreground">
            A clear review point at every stage, so you always know what is done
            and what happens next.
          </p>
        </div>

        <div className="relative">
          {/* Connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-[52px] hidden h-px bg-gradient-to-r from-transparent via-brand-blue/35 to-transparent md:block"
          />
          <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.number} className="group relative flex flex-col items-center text-center">
                  <div className="relative mb-5 flex size-[104px] items-center justify-center">
                    <div className="absolute inset-0 text-brand-blue transition-transform duration-500 group-hover:rotate-45">
                      <StepDial seed={i} />
                    </div>
                    <div className="relative flex size-16 items-center justify-center rounded-full border border-brand-blue/15 bg-white text-brand-blue shadow-brand-sm transition-all duration-200 group-hover:border-brand-blue/40 group-hover:bg-brand-blue group-hover:text-white">
                      <Icon className="size-6" aria-hidden="true" />
                    </div>
                  </div>
                  <span className="font-mono-ui text-[11px] font-medium uppercase tracking-[0.2em] text-brand-blue">
                    Step {step.number}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-bold text-brand-navy-deep">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[250px] font-body text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="/project-planning"
            className="group inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand-blue transition-colors hover:text-brand-navy"
          >
            See how we scope and deliver projects
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
