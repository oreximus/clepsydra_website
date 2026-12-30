export type UseCaseProductSlug = "hms" | "dabbik" | "hospitality" | "stocklink";

export interface UseCase {
  slug: string;
  title: string;
  product: string;
  productSlug: UseCaseProductSlug;
  summary: string;
  steps: string[];
  outcome: string;
  keywords: string[];
  links: { label: string; href: string; external?: boolean }[];
}

export const useCaseProducts: { slug: UseCaseProductSlug | "all"; label: string }[] = [
  { slug: "all", label: "All products" },
  { slug: "hms", label: "ORVOPS HMS" },
  { slug: "dabbik", label: "Dabbik" },
  { slug: "hospitality", label: "ORVOPS Hospitality" },
  { slug: "stocklink", label: "StockLink" },
];

const hmsDemo = {
  label: "Request an HMS walkthrough",
  href: "https://www.orvops.com/demo?product=hms",
  external: true,
};
const hmsCaseStudy = {
  label: "Read the HMS case study",
  href: "/portfolio/orvops-hospital-management-system",
};
const dabbikDemo = {
  label: "Request a Dabbik demo",
  href: "https://dabbik.com/for-business#demo",
  external: true,
};
const dabbikCaseStudy = {
  label: "Read the Dabbik case study",
  href: "/portfolio/dabbik-mess-tiffin-management",
};
const hospitalityDemo = {
  label: "Book an ORVOPS demo",
  href: "https://www.orvops.com/demo",
  external: true,
};
const hospitalitySolution = {
  label: "See hotel operations setup",
  href: "/solutions/hotel-operations",
};
const stocklinkProduct = {
  label: "Explore StockLink",
  href: "https://www.orvops.com/products/stocklink",
  external: true,
};

export const useCases: UseCase[] = [
  {
    slug: "track-hospital-bed-availability",
    title: "Track hospital bed availability",
    product: "ORVOPS HMS",
    productSlug: "hms",
    summary:
      "See which beds are occupied, free or blocked, assign a bed at admission and keep every ward transfer on the patient's record.",
    steps: [
      "Check the live ward board for occupied, free and blocked beds",
      "Assign a bed during admission against the patient's UHID",
      "Record transfers as timestamped rows instead of overwriting the bed field",
    ],
    outcome:
      "Reception, ward staff and billing work from the same bed status and transfer history.",
    keywords: ["beds", "ward", "occupancy", "admission", "ipd", "transfer", "hospital"],
    links: [hmsDemo, hmsCaseStudy],
  },
  {
    slug: "connect-patient-registration-to-billing",
    title: "Connect patient registration to billing",
    product: "ORVOPS HMS",
    productSlug: "hms",
    summary:
      "Keep registration, services and the final bill on one permanent patient record so nothing has to be re-keyed at discharge.",
    steps: [
      "Create the patient record and UHID at registration",
      "Attach OPD/IPD visits, pharmacy, diagnostics and procedures to that record",
      "Assemble the bill with role-based approval limits and TPA/GST handling",
    ],
    outcome:
      "Bills pull from the same record that clinical teams already use.",
    keywords: ["registration", "billing", "uhid", "discharge", "pharmacy", "insurance", "tpa", "gst"],
    links: [hmsDemo, { label: "See hospital operations setup", href: "/solutions/hospital-operations" }],
  },
  {
    slug: "run-opd-queues-and-doctor-schedules",
    title: "Run OPD queues and doctor schedules",
    product: "ORVOPS HMS",
    productSlug: "hms",
    summary:
      "Book appointments, manage doctor schedules and keep the outpatient queue visible for the front desk and clinicians.",
    steps: [
      "Schedule doctors, rooms and appointment slots",
      "Move patients through the OPD queue from check-in to consultation",
      "Save prescriptions and orders straight to the patient's record",
    ],
    outcome:
      "Front desk and doctors see the same queue and visit history.",
    keywords: ["opd", "queue", "appointment", "doctor", "schedule", "clinic", "prescription"],
    links: [hmsDemo, hmsCaseStudy],
  },
  {
    slug: "run-a-tiffin-subscription-renewal",
    title: "Run a tiffin subscription renewal",
    product: "Dabbik",
    productSlug: "dabbik",
    summary:
      "Spot expiring plans, let members renew from their app and keep remaining meals, dues and receipts in one member record.",
    steps: [
      "See expiring plans on the owner console",
      "Member renews or extends the plan in the member app",
      "Quotas, dues and receipts update against the same member record",
    ],
    outcome:
      "Renewals do not need separate spreadsheets or manual receipt messages.",
    keywords: ["tiffin", "subscription", "renewal", "plan", "quota", "dues", "member", "mess"],
    links: [dabbikDemo, dabbikCaseStudy],
  },
  {
    slug: "count-meals-with-qr-and-pin-attendance",
    title: "Count meals with QR and PIN attendance",
    product: "Dabbik",
    productSlug: "dabbik",
    summary:
      "Record meal attendance at the counter by member QR or a 4-digit PIN fallback, and show live dish counts at the kitchen pass.",
    steps: [
      "Member shows their QR or enters the 4-digit PIN fallback",
      "Counter check-in records attendance against the active plan",
      "Kitchen display updates live dish tallies in Hindi and English",
    ],
    outcome:
      "Kitchen staff cook to today's counted meals rather than estimates.",
    keywords: ["attendance", "qr", "pin", "kitchen", "display", "meal count", "thali", "counter"],
    links: [dabbikDemo, dabbikCaseStudy],
  },
  {
    slug: "dispatch-tiffin-batches-and-rider-routes",
    title: "Dispatch tiffin batches and rider routes",
    product: "Dabbik",
    productSlug: "dabbik",
    summary:
      "Group tiffin orders into dispatch batches, assign rider route stops and track delivery status alongside collections.",
    steps: [
      "Plan the menu and batch for the delivery slot",
      "Dispatch batches with rider route stops",
      "Record delivery status and collections against member accounts",
    ],
    outcome:
      "Kitchen, riders and accounts share one view of what left and what was paid.",
    keywords: ["delivery", "tiffin", "batch", "rider", "route", "dispatch", "collections"],
    links: [dabbikDemo, { label: "See mess & tiffin setup", href: "/solutions/mess-and-tiffin" }],
  },
  {
    slug: "keep-housekeeping-and-reception-on-one-room-board",
    title: "Keep housekeeping and reception on one room board",
    product: "ORVOPS Hospitality",
    productSlug: "hospitality",
    summary:
      "Occupied, free, dirty and blocked rooms stay on one live board, updated from housekeeping phones and visible at reception.",
    steps: [
      "Housekeeping updates room status from a phone",
      "Reception sees the same board for arrivals, departures and room moves",
      "Blocked or dirty rooms are clear before the next check-in",
    ],
    outcome:
      "Reception does not have to call housekeeping to confirm which rooms are ready.",
    keywords: ["housekeeping", "room board", "hotel", "reception", "rooms", "check-in", "occupancy"],
    links: [hospitalityDemo, hospitalitySolution],
  },
  {
    slug: "take-direct-room-and-banquet-bookings",
    title: "Take direct room and banquet bookings",
    product: "ORVOPS Hospitality",
    productSlug: "hospitality",
    summary:
      "Manage room and banquet enquiries against a shared calendar and settle room nights, dining and payments in one guest folio.",
    steps: [
      "Show rooms and banquet halls on the property website",
      "Record reservations against a shared booking calendar",
      "Track room nights, dining, payments and GST on the guest folio",
    ],
    outcome:
      "Enquiries from the website and front desk land in the same booking record.",
    keywords: ["booking", "banquet", "reservation", "folio", "hotel", "gst", "payments", "website"],
    links: [hospitalityDemo, hospitalitySolution],
  },
  {
    slug: "order-room-dining-by-qr-to-the-folio",
    title: "Order room dining by QR to the folio",
    product: "ORVOPS Hospitality",
    productSlug: "hospitality",
    summary:
      "Permanent room QR cards let guests browse and order food during their stay, with charges added straight to the guest folio.",
    steps: [
      "Guest scans the room QR card — no password needed",
      "Guest browses the menu and places an order",
      "The kitchen receives the order and the charge lands on the folio",
    ],
    outcome:
      "Room dining orders do not need to be re-entered at the front desk.",
    keywords: ["qr", "room dining", "menu", "folio", "hotel", "restaurant", "guest"],
    links: [hospitalityDemo, { label: "See hotel operations setup", href: "/solutions/hotel-operations" }],
  },
  {
    slug: "reconcile-stock-across-two-locations",
    title: "Reconcile stock across two locations",
    product: "StockLink",
    productSlug: "stocklink",
    summary:
      "Record every movement in an append-only ledger and keep inter-location transfers, damages and receipts as separate auditable facts.",
    steps: [
      "Log each receipt, issue, transfer and adjustment as a ledger movement",
      "Approve inter-location transfers with dispatch and receive steps",
      "Keep requested, dispatched, received, damaged and missing quantities separate",
    ],
    outcome:
      "Each hub's current stock is provable from its movement history.",
    keywords: ["stock", "inventory", "locations", "transfer", "ledger", "reconcile", "hub", "warehouse"],
    links: [stocklinkProduct, { label: "See all ORVOPS products", href: "/management-software#compare" }],
  },
  {
    slug: "pick-stock-by-fefo-before-expiry",
    title: "Pick stock by FEFO before expiry",
    product: "StockLink",
    productSlug: "stocklink",
    summary:
      "Track batch cost and expiry, pick first-expiry-first-out and hold suspect stock behind a quality-control gate.",
    steps: [
      "Record batch cost and expiry when stock is received",
      "Pick against FEFO expiry queues",
      "Hold stock under QC quarantine and raise vendor claims where needed",
    ],
    outcome:
      "Expiry risk and quality holds are visible before stock reaches a customer.",
    keywords: ["fefo", "expiry", "batch", "qc", "quality", "quarantine", "vendor", "claims"],
    links: [stocklinkProduct],
  },
  {
    slug: "split-a-restock-request-across-hubs-and-vendors",
    title: "Split a restock request across hubs and vendors",
    product: "StockLink",
    productSlug: "stocklink",
    summary:
      "Route one restock request across your own warehouses and connected vendors without counting phantom stock.",
    steps: [
      "Raise one restock request for the quantity needed",
      "Split sourcing across owned hubs and partner vendors",
      "Track requested, approved, dispatched and received quantities on the same line",
    ],
    outcome:
      "Buying and warehouse teams see what is actually available before committing.",
    keywords: ["restock", "sourcing", "vendor", "purchase", "hub", "warehouse", "supply"],
    links: [stocklinkProduct, { label: "See all ORVOPS products", href: "/management-software#compare" }],
  },
];

export function getUseCasesByProduct(slug: UseCaseProductSlug) {
  return useCases.filter((useCase) => useCase.productSlug === slug);
}
