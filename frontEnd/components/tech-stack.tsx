import Image from "next/image";

const techStack = [
  { name: "React", icon: "react", role: "UI library" },
  { name: "Next.js", icon: "nextjs", role: "Framework" },
  { name: "TypeScript", icon: "typescript", role: "Language" },
  { name: "Node.js", icon: "nodejs", role: "Runtime" },
  { name: "Python", icon: "python", role: "Language" },
  { name: "Tailwind CSS", icon: "tailwindcss", role: "Styling" },
  { name: "PostgreSQL", icon: "postgresql", role: "Database" },
  { name: "Docker", icon: "docker", role: "Containers" },
  { name: "AWS", icon: "aws", role: "Cloud" },
  { name: "Figma", icon: "figma", role: "Design" },
];

export default function TechStack() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {techStack.map((tech) => (
        <div
          key={tech.name}
          className="group flex items-center gap-3 rounded-xl border border-[#E3E9F3] bg-white px-3.5 py-3 shadow-brand-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue/35 hover:shadow-brand-md"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface-off ring-1 ring-inset ring-[#E3E9F3] transition-transform duration-200 group-hover:scale-105">
            <Image
              src={`/images/tech/${tech.icon}.svg`}
              alt=""
              width={22}
              height={22}
              className="size-[22px]"
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-heading text-sm font-semibold text-brand-navy-deep">
              {tech.name}
            </span>
            <span className="mt-0.5 block font-mono-ui text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {tech.role}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}
