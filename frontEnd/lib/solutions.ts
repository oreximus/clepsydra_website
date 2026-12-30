import type { UseCaseProductSlug } from "@/lib/use-cases";

export interface Solution {
  slug: string;
  sector: string;
  title: string;
  description: string;
  problem: string;
  workflow: { title: string; detail: string }[];
  product: string;
  storySlug: string;
  useCaseProduct: UseCaseProductSlug;
  implementation: { title: string; detail: string }[];
  image: string;
  imageAlt: string;
  proofLabel: string;
  proofHref: string;
  demoLabel: string;
  demoHref: string;
  faq: { question: string; answer: string };
}

export const solutions: Solution[] = [
  {
    slug: "hospital-operations",
    sector: "Hospitals & Clinics",
    title: "Keep patient records, beds and billing connected",
    description: "Bring front desk, clinical and billing work together so each department can follow the same patient record.",
    problem: "Registration, ward transfers, diagnostic orders and bills often sit in separate systems. Staff spend time reconciling records while patients wait for the next department.",
    workflow: [
      { title: "Register and schedule", detail: "Create a patient record, book a doctor and manage the outpatient queue." },
      { title: "Coordinate admission and care", detail: "Track beds, ward transfers, diagnostic worklists and pharmacy activity against that record." },
      { title: "Close the visit", detail: "Bring charges, insurance and billing together at discharge, with permissions for each role." },
    ],
    product: "ORVOPS HMS",
    storySlug: "orvops-hospital-management-system",
    useCaseProduct: "hms",
    implementation: [
      { title: "Import existing records", detail: "Bring patient registration and existing master data across in a format you can check before go-live. Passwords and private clinical notes stay out of shared files." },
      { title: "Start with one team or location", detail: "Go live with registration, OPD or one ward first, then add diagnostics, pharmacy and billing once the team is comfortable." },
      { title: "Train staff on the new workflow", detail: "Role-based sessions for front desk, nursing, lab, pharmacy and billing using the screens each team will actually use." },
      { title: "Support after launch", detail: "Direct access to the engineers who built ORVOPS HMS for fixes, workflow adjustments and new staff onboarding." },
    ],
    image: "/images/orvops/hms/dashboard.webp",
    imageAlt: "ORVOPS HMS hospital operations dashboard",
    proofLabel: "Read the HMS case study",
    proofHref: "/portfolio/orvops-hospital-management-system",
    demoLabel: "Request an HMS walkthrough",
    demoHref: "https://www.orvops.com/demo?product=hms",
    faq: {
      question: "Can we start with one department?",
      answer: "Tell us which staff, records and handoffs you want to cover first. The walkthrough can focus on that workflow and identify what needs to connect to the rest of the hospital.",
    },
  },
  {
    slug: "mess-and-tiffin",
    sector: "Mess & Tiffin Businesses",
    title: "Manage meal subscriptions and kitchen work in one place",
    description: "Connect member plans, counter check-ins, kitchen counts, delivery and collections with Dabbik.",
    problem: "Staff often track payments, pauses and daily meal counts across notebooks and messages. A change to a member’s plan can reach the kitchen too late to adjust meal preparation.",
    workflow: [
      { title: "Set up member plans", detail: "Track quotas, dues, pauses and credits in the same member record." },
      { title: "Count meals as they happen", detail: "Record counter check-ins by QR or PIN and use live counts for kitchen planning." },
      { title: "Dispatch and reconcile", detail: "Organize delivery batches and record collections against member accounts." },
    ],
    product: "Dabbik",
    storySlug: "dabbik-mess-tiffin-management",
    useCaseProduct: "dabbik",
    implementation: [
      { title: "Import existing records", detail: "Load active members, plans and remaining balances from your registers or spreadsheets, and check them against a sample before switching over." },
      { title: "Start with one team or location", detail: "Run QR/PIN attendance and the kitchen display on one counter and meal first; add delivery batches and more kitchens as you go." },
      { title: "Train staff on the new workflow", detail: "Short hands-on sessions for counter check-in, kitchen display, member plans and daily collections." },
      { title: "Support after launch", detail: "Direct engineering support for menu changes, plan adjustments and training new staff." },
    ],
    image: "/images/orvops/dabbik/admin-dashboard.webp",
    imageAlt: "Dabbik owner dashboard showing daily meals and collections",
    proofLabel: "Read the Dabbik case study",
    proofHref: "/portfolio/dabbik-mess-tiffin-management",
    demoLabel: "Request a Dabbik demo",
    demoHref: "https://dabbik.com/for-business#demo",
    faq: {
      question: "Does this cover dine-in and tiffin delivery?",
      answer: "Dabbik includes counter attendance for on-site meals and batch dispatch for deliveries. Tell us how you serve members so the demo can focus on your setup.",
    },
  },
  {
    slug: "hotel-operations",
    sector: "Hotels & Resorts",
    title: "Connect direct bookings with daily hotel operations",
    description: "Give independent properties a clearer path from guest enquiry to booking, housekeeping and billing.",
    problem: "When booking enquiries come through several channels and room status is updated by hand, reception has to piece together availability, guest requests and charges.",
    workflow: [
      { title: "Capture the booking", detail: "Show rooms and banquet spaces on the property website and manage reservations against a shared calendar." },
      { title: "Keep the room board current", detail: "Give reception and housekeeping the same view of room status and incoming guests." },
      { title: "Settle charges together", detail: "Use the booking folio to track room nights, dining, payments and billing." },
    ],
    product: "ORVOPS Hospitality",
    storySlug: "hotel-the-mumbai-resort",
    useCaseProduct: "hospitality",
    implementation: [
      { title: "Import existing records", detail: "Bring across the current room list, rate plans, guest history and staff records in a format you can verify before launch." },
      { title: "Start with one team or location", detail: "Go live with the room board and front desk first, then add room QR dining, banquet bookings and payroll once reception is settled." },
      { title: "Train staff on the new workflow", detail: "Role-based walkthroughs for reception, housekeeping, kitchen and accounts on the phones and desk they use daily." },
      { title: "Support after launch", detail: "Direct access to the Clepsydra team for room and rate changes, folio corrections and follow-up training." },
    ],
    image: "/images/orvops/hospitality/panel-room-board.webp",
    imageAlt: "ORVOPS Hospitality room and housekeeping board",
    proofLabel: "See Hotel The Mumbai Resort",
    proofHref: "https://hotelthemumbairesort.com/",
    demoLabel: "Explore ORVOPS Hospitality",
    demoHref: "https://www.orvops.com/products/hospitality",
    faq: {
      question: "Can I see a property website first?",
      answer: "Hotel The Mumbai Resort is a live reference for a guest-facing site. Its visitors can browse rooms and event spaces and send a direct enquiry over WhatsApp.",
    },
  },
];
