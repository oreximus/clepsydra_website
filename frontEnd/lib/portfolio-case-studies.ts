export interface CaseStudyWalkthroughStep {
  label: string;
  src: string;
  alt: string;
  caption: string;
  fit?: "cover" | "contain";
}

export interface PortfolioCaseStudy {
  slug: string;
  name: string;
  title: string;
  description: string;
  category?: string;
  sources?: { label: string; url: string }[];
  challenge: string;
  implementation: string;
  features: { title: string; detail: string }[];
  technologies: string[];
  images: { src: string; alt: string; width?: number; height?: number }[];
  walkthrough?: CaseStudyWalkthroughStep[];
  liveUrl: string;
  demoUrl?: string;
}

export const portfolioCaseStudies: PortfolioCaseStudy[] = [
  {
    slug: "bright-institute-website",
    name: "Bright Institute of Computer Education",
    title: "Institute website in Nahargarh, Mandsaur",
    category: "Institute website",
    description: "Clepsydra built a mobile-friendly website for Bright Institute of Computer Education in Nahargarh, with DCA and PGDCA information, university records and admissions enquiries.",
    challenge: "Prospective students and their families needed one place to compare diploma eligibility, find the institute near Nahargarh Bus Stand and see which university association records were available.",
    implementation: "We built a static Astro website with dedicated programme pages, date-labelled institutional records and direct contact paths. Students can use an on-device enquiry form to prepare a WhatsApp message, or call or email the institute.",
    features: [
      { title: "DCA and PGDCA comparison", detail: "Separate programme pages show duration and eligibility. DCA is for students after 10+2, and PGDCA is for graduates." },
      { title: "University records", detail: "An affiliation page and mandatory disclosure index make published documents easy to find and show the academic session covered by each record." },
      { title: "Admissions and directions", detail: "The site offers direct WhatsApp, phone and email enquiries, plus campus photos, the full Nahargarh address and map directions." },
      { title: "Local SEO and AI search", detail: "Crawlable HTML groups programme answers, location and contact details under clear headings. Canonical URLs, an XML sitemap and organization structured data help search engines interpret the site." },
    ],
    technologies: ["Astro", "TypeScript", "GitHub", "Vercel"],
    images: [
      {
        src: "/images/portfolio/bright-institute-homepage.webp",
        alt: "Bright Institute of Computer Education homepage with programme and admissions links alongside a classroom illustration",
        width: 1440,
        height: 810,
      },
    ],
    liveUrl: "https://www.newbright.in/",
    sources: [
      { label: "Compare DCA and PGDCA on the institute site", url: "https://www.newbright.in/courses/" },
      { label: "View the institute’s published MCU association records", url: "https://www.newbright.in/affiliation/" },
      { label: "Find admissions and contact details", url: "https://www.newbright.in/contact/" },
    ],
  },
  {
    slug: "dabbik-mess-tiffin-management",
    name: "Dabbik",
    title: "Mess and tiffin management software",
    description: "A two-sided food service platform connecting diners with local meal providers and helping mess and tiffin operators manage members, meals, delivery and collections.",
    challenge: "Mess and tiffin operators need to coordinate meal attendance, subscription plans, kitchen preparation, dispatch and payments every day. Diners also need an easier way to discover local providers, compare menus and understand prices.",
    implementation: "We built Dabbik as a marketplace paired with an owner and staff console. The product connects the member experience with daily operational workflows, with role-based access and separate data for each kitchen.",
    features: [
      { title: "Meal attendance", detail: "QR and code-based check-ins connect member plans to live meal counts." },
      { title: "Member management", detail: "Monthly and custom meal plans, dues, paused days and credit adjustments." },
      { title: "Kitchen and delivery operations", detail: "Menu and batch planning, dispatch, rider routes and delivery status." },
      { title: "Marketplace", detail: "Public provider listings with menus and prices for diners." },
    ],
    technologies: ["Next.js", "PostgreSQL", "Tailwind CSS", "QR attendance", "Role-based access"],
    images: [
      { src: "/images/orvops/dabbik/admin-dashboard.webp", alt: "Dabbik owner dashboard showing daily meals and collections" },
      { src: "/images/orvops/dabbik/member-plans.webp", alt: "Dabbik mobile member meal plans" },
      { src: "/images/orvops/dabbik/kitchen-display.webp", alt: "Dabbik kitchen display interface" },
    ],
    walkthrough: [
      {
        label: "Member joins a plan",
        src: "/images/orvops/dabbik/member-plans.webp",
        alt: "Dabbik member app showing an active meal plan and remaining meals",
        caption:
          "The member picks a plan in the app; remaining meals, paused days and receipts stay on one record.",
        fit: "contain",
      },
      {
        label: "Counter check-in",
        src: "/images/orvops/dabbik/kitchen-display.webp",
        alt: "Dabbik kitchen display showing live dish counts",
        caption:
          "A QR scan or 4-digit PIN records attendance and updates live dish tallies on the kitchen display.",
        fit: "contain",
      },
      {
        label: "Reconcile the day",
        src: "/images/orvops/dabbik/admin-dashboard.webp",
        alt: "Dabbik owner console showing thalis served, check-ins and collections",
        caption:
          "The owner console brings thalis served, check-ins, collections and expiring plans into one view.",
        fit: "cover",
      },
    ],
    liveUrl: "https://dabbik.com/",
    demoUrl: "https://dabbik.com/for-business#demo",
  },
  {
    slug: "orvops-hospital-management-system",
    name: "ORVOPS HMS",
    title: "Multi-tenant hospital management system",
    description: "A hospital operations platform connecting patient registration, OPD and IPD, ward and bed management, diagnostics, pharmacy, billing and role-based staff access.",
    challenge: "Patient information, ward occupancy, diagnostic work and billing must stay coordinated as a patient moves between departments. Separate records make handoffs and operational visibility harder for hospital staff.",
    implementation: "We developed ORVOPS HMS so hospital departments can work from a unified patient record. The multi-tenant architecture supports isolated hospital data, staff roles, and workflows spanning registration through discharge.",
    features: [
      { title: "Patient records", detail: "Unified patient identity, appointments, registration, OPD and IPD records." },
      { title: "Ward and bed operations", detail: "Admission workflows, bed occupancy and timestamped ward transfers." },
      { title: "Billing and clinical services", detail: "Invoicing, insurance and TPA workflows, pharmacy and diagnostic worklists." },
      { title: "Access and isolation", detail: "Role-based permissions, per-hospital data isolation and audit trails." },
    ],
    technologies: ["Next.js", "PostgreSQL", "Tailwind CSS", "Multi-tenant architecture", "Role-based access"],
    images: [
      { src: "/images/orvops/hms/dashboard.webp", alt: "ORVOPS HMS hospital operations dashboard" },
      { src: "/images/orvops/hms/admission.webp", alt: "ORVOPS HMS admission and bed management workflow" },
      { src: "/images/orvops/hms/billing.webp", alt: "ORVOPS HMS billing and revenue interface" },
    ],
    walkthrough: [
      {
        label: "Register the patient",
        src: "/images/orvops/hms/patient-record.webp",
        alt: "ORVOPS HMS patient record with UHID and clinical timeline",
        caption:
          "Reception creates the patient record and UHID — the permanent key for visits, reports and bills.",
        fit: "cover",
      },
      {
        label: "Admit and assign a bed",
        src: "/images/orvops/hms/admission.webp",
        alt: "ORVOPS HMS admission screen showing bed allocation and transfer history",
        caption:
          "Admission records the bed allocation and each ward transfer as a timestamped row against that UHID.",
        fit: "cover",
      },
      {
        label: "Assemble the bill",
        src: "/images/orvops/hms/billing.webp",
        alt: "ORVOPS HMS billing screen with collections, receivables and approvals",
        caption:
          "Pharmacy, diagnostics and procedure charges pull into one bill at discharge with role-based approvals.",
        fit: "cover",
      },
    ],
    liveUrl: "https://www.orvops.com/products/hms",
    demoUrl: "https://www.orvops.com/demo?product=hms",
  },
  {
    slug: "clepsydra-erp-lead-management",
    name: "Clepsydra ERP",
    title: "Business operations and lead management platform",
    description: "Our internal ERP platform brings sales opportunities, operational dashboards, reporting and AI-assisted workflows into a single role-based console.",
    challenge: "An engineering and services company needs a consistent way to track sales opportunities, follow-ups and operational activity across its team. Keeping those workflows in different tools makes project and pipeline visibility harder.",
    implementation: "Clepsydra ERP is an internal platform built around the company's own sales pipeline and operational workflows. It combines lead capture, reporting and AI-assisted tasks with authenticated access for team members.",
    features: [
      { title: "Lead pipeline", detail: "Capture and track sales opportunities in a centralized workflow." },
      { title: "Business reporting", detail: "Operational dashboards and reporting for team visibility." },
      { title: "AI-assisted workflows", detail: "Support repetitive content and outreach preparation tasks." },
      { title: "Team access", detail: "Secure sign-in and role-based access to the internal platform." },
    ],
    technologies: ["Next.js", "PostgreSQL", "Tailwind CSS", "AI-assisted workflows", "JWT authentication"],
    images: [
      { src: "/images/portfolio/clepsydra-erp.jpg", alt: "Clepsydra ERP application screenshot" },
    ],
    liveUrl: "https://erp.clepsydratechnologies.com/",
    demoUrl: "https://www.clepsydratechnologies.com/#contact",
  },
];
