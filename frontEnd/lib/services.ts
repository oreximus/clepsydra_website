import {
  BarChart3,
  Brain,
  Code,
  Palette,
  Smartphone,
  TestTube2,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  summary: string;
  icon: LucideIcon;
  deliverables: string[];
  scopeFactors: string[];
  relatedProject: {
    name: string;
    description: string;
    href: string;
    cta: string;
    external?: boolean;
  };
}

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    shortDescription:
      "Custom web applications and responsive websites built with modern technologies.",
    summary:
      "Corporate websites, portals and web applications built to load fast, read clearly and be easy for your team to maintain after launch.",
    icon: Code,
    deliverables: [
      "Responsive pages built around your content and goals",
      "Reusable page templates and components",
      "Contact, enquiry and lead-capture forms",
      "Performance, SEO and accessibility checks",
      "Deployment and handover notes",
    ],
    scopeFactors: [
      "Number of page templates and content authors",
      "Integrations such as CMS, payments or booking",
      "Migration of existing content and redirects",
      "Copywriting, photography and brand assets",
    ],
    relatedProject: {
      name: "Hotel The Mumbai Resort",
      description:
        "A resort website with rooms, banquet halls, dining and direct WhatsApp booking enquiries for guests in Kolaras, Shivpuri.",
      href: "https://hotelthemumbairesort.com/",
      cta: "Visit the live site",
      external: true,
    },
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortDescription:
      "Native Android and iOS applications designed for an optimal user experience.",
    summary:
      "Mobile apps for iOS, Android or both — from the first screen to store-ready builds, with the operational workflows behind them connected cleanly.",
    icon: Smartphone,
    deliverables: [
      "iOS, Android or cross-platform app build",
      "Core user flows and account/sign-in basics",
      "API integration with your existing systems",
      "Empty, error and offline states handled",
      "Store-ready builds and a release checklist",
    ],
    scopeFactors: [
      "Platforms and devices you need to support",
      "Accounts, sync and offline requirements",
      "Push notifications and third-party services",
      "App store review and release timing",
    ],
    relatedProject: {
      name: "Dabbik",
      description:
        "A mess and tiffin platform with member meal plans, QR attendance, kitchen displays and Android member and rider workflows.",
      href: "/portfolio/dabbik-mess-tiffin-management",
      cta: "Read the Dabbik case study",
    },
  },
  {
    slug: "python-scripting-automation",
    title: "Python Scripting & Automation",
    shortDescription:
      "Automated workflows and custom scripts that remove repetitive manual work.",
    summary:
      "Custom scripts and scheduled jobs that connect the tools you already use, move data reliably and remove repetitive manual steps from daily work.",
    icon: Zap,
    deliverables: [
      "Mapped workflow from trigger to result",
      "Custom scripts and scheduled jobs",
      "API, database and spreadsheet integrations",
      "Error handling, retries and run reports",
      "Documentation to run and hand over the automation",
    ],
    scopeFactors: [
      "Number and variability of steps in the workflow",
      "Access and format of existing systems or data",
      "Error handling, approvals and logging needed",
      "Schedule or real-time triggers",
    ],
    relatedProject: {
      name: "Dabbik",
      description:
        "Counter check-ins feed live kitchen counts and collections automatically instead of relying on manual tallies.",
      href: "/portfolio/dabbik-mess-tiffin-management",
      cta: "See the workflow",
    },
  },
  {
    slug: "data-analytics",
    title: "Data Analytics",
    shortDescription:
      "Dashboards and reporting that turn your operational data into decisions.",
    summary:
      "Dashboards, reports and data pipelines that bring operational numbers into one view — so teams can see what is happening and decide what to do next.",
    icon: BarChart3,
    deliverables: [
      "Dashboard for the decisions you need to make",
      "Data import or pipeline from existing sources",
      "Charts and reports by role",
      "Shared metric definitions and data checks",
      "Handover notes and short training walkthrough",
    ],
    scopeFactors: [
      "Number and quality of data sources",
      "Metrics and reports each role needs",
      "Refresh frequency and history depth",
      "Access permissions and data residency",
    ],
    relatedProject: {
      name: "ORVOPS HMS",
      description:
        "An operations console for appointments, admissions, ward occupancy, billing and pending clinical decisions.",
      href: "/portfolio/orvops-hospital-management-system",
      cta: "Read the HMS case study",
    },
  },
  {
    slug: "ai-automation-workflows",
    title: "AI Automation & Workflows",
    shortDescription:
      "Practical AI integrations that shorten queues and reduce manual handoffs.",
    summary:
      "Practical AI assistance inside day-to-day workflows — drafting, document handling or chat — with clear human review steps where accuracy matters.",
    icon: Brain,
    deliverables: [
      "One or more AI-assisted steps in your workflow",
      "Document processing, drafting or chat assistant",
      "Human review and fallback paths",
      "Integration with your existing tools",
      "Evaluation checklist before rollout",
    ],
    scopeFactors: [
      "Which steps need AI versus simple rules",
      "Where human review is required",
      "Quality checks and fallback behaviour",
      "Existing tools, data privacy and volume",
    ],
    relatedProject: {
      name: "Clepsydra ERP",
      description:
        "Our internal lead and operations platform, with AI-assisted content and outreach preparation behind role-based access.",
      href: "/portfolio/clepsydra-erp-lead-management",
      cta: "Read the ERP case study",
    },
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortDescription:
      "User-centred interfaces, prototypes and design systems built for clarity.",
    summary:
      "Clear interfaces for websites, dashboards and apps — flows, prototypes and a reusable design system your developers can build from.",
    icon: Palette,
    deliverables: [
      "User flows and wireframes",
      "Clickable prototype for key screens",
      "Design system and component library",
      "Responsive and accessibility review",
      "Developer-ready specs and assets",
    ],
    scopeFactors: [
      "Number of screens and user roles",
      "Existing brand or design system",
      "Prototype depth and research needs",
      "Handoff format for engineering",
    ],
    relatedProject: {
      name: "Dabbik",
      description:
        "Member meal plans, owner console and kitchen displays designed as one consistent system for kitchens and diners.",
      href: "/portfolio/dabbik-mess-tiffin-management",
      cta: "Read the Dabbik case study",
    },
  },
  {
    slug: "software-consultancy",
    title: "Software Consultancy",
    shortDescription:
      "Architecture reviews, stack choices and delivery guidance from working engineers.",
    summary:
      "A focused review from engineers who build and run production software: architecture, stack choices, scope and a practical delivery roadmap.",
    icon: Users,
    deliverables: [
      "Architecture or code review",
      "Stack and build-versus-buy recommendations",
      "MVP scope and delivery roadmap",
      "Risk, security and maintenance considerations",
      "Written summary and follow-up session",
    ],
    scopeFactors: [
      "Scope of review: architecture, code, MVP or delivery",
      "Number of systems or team members involved",
      "Access to code, docs and stakeholders",
      "Output required and follow-up cadence",
    ],
    relatedProject: {
      name: "ORVOPS HMS",
      description:
        "A multi-tenant hospital platform built with isolated hospital data, role-based access and audited writes.",
      href: "/portfolio/orvops-hospital-management-system",
      cta: "Read the HMS case study",
    },
  },
  {
    slug: "application-testing",
    title: "Application Testing",
    shortDescription:
      "Quality assurance, security audits and release checks before launch.",
    summary:
      "Independent checks before launch — key user flows, devices, performance and a prioritized list of what to fix first.",
    icon: TestTube2,
    deliverables: [
      "Manual test pass across key user flows",
      "Automated tests for critical paths",
      "Performance and cross-device checks",
      "Basic security and release checklist",
      "Prioritized bug report with reproduction steps",
    ],
    scopeFactors: [
      "Coverage: devices, browsers and user roles",
      "Number of critical workflows and environments",
      "Whether test environments are available",
      "Release deadline and re-test cycle",
    ],
    relatedProject: {
      name: "Worm Cleaner",
      description:
        "An open-source macOS and Windows cleaner built native in Swift and .NET with safe-by-default rules.",
      href: "https://worm.clepsydratechnologies.com/",
      cta: "Visit the project",
      external: true,
    },
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
