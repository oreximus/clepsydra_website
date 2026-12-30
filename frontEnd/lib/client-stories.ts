export interface ClientStory {
  slug: string;
  client: string;
  sector: string;
  before: string;
  after: string;
  outcome: string;
  outcomeLabel: string;
  primary: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string; external?: boolean };
}

export const clientStories: ClientStory[] = [
  {
    slug: "dabbik-mess-tiffin-management",
    client: "Dabbik",
    sector: "Mess & tiffin kitchens",
    before:
      "Counter staff tallied thalis by hand and tracked plans, dues and paused days across notebooks and messages.",
    after:
      "Members check in with a QR code or 4-digit PIN; the kitchen sees live dish counts and the owner console keeps plans, dues and collections together.",
    outcome:
      "Counter check-ins feed the same live meal count the kitchen uses to prepare food.",
    outcomeLabel: "Shipped workflow",
    primary: {
      label: "Read the Dabbik case study",
      href: "/portfolio/dabbik-mess-tiffin-management",
    },
    secondary: { label: "See mess & tiffin setup", href: "/solutions/mess-and-tiffin" },
  },
  {
    slug: "orvops-hospital-management-system",
    client: "ORVOPS HMS",
    sector: "Hospitals & clinics",
    before:
      "Registration, bed status, diagnostics and billing lived in separate records, so staff reconciled each patient's details between departments.",
    after:
      "One permanent UHID links OPD and IPD visits, ward transfers are timestamped rows, and the discharge bill assembles from the same record.",
    outcome:
      "Every bed allocation and ward transfer is stored as an immutable timestamped row.",
    outcomeLabel: "Built into the product",
    primary: {
      label: "Read the HMS case study",
      href: "/portfolio/orvops-hospital-management-system",
    },
    secondary: { label: "See hospital operations setup", href: "/solutions/hospital-operations" },
  },
  {
    slug: "hotel-the-mumbai-resort",
    client: "Hotel The Mumbai Resort",
    sector: "Hotels & resorts",
    before:
      "Guests called or messaged to ask about rooms, banquet halls and availability, and the property confirmed details by hand.",
    after:
      "The property website presents rooms, banquet halls and dining with one-tap WhatsApp booking enquiries.",
    outcome:
      "Guests can browse rooms and banquet halls and reach the property directly on WhatsApp.",
    outcomeLabel: "Live on the website",
    primary: {
      label: "Visit Hotel The Mumbai Resort",
      href: "https://hotelthemumbairesort.com/",
      external: true,
    },
    secondary: { label: "See hotel operations setup", href: "/solutions/hotel-operations" },
  },
];

export function getClientStory(slug: string) {
  return clientStories.find((story) => story.slug === slug);
}
