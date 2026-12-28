import { SOCIAL_IMAGE } from "@/lib/site";
import type { Metadata } from "next";
import PortfolioPageClient from "./client";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore our portfolio of live websites and platforms — TailsInfo, Trikal Security, Gulshan Khalkho Studio, Hotel The Mumbai Resort, Dabbik, Worm Cleaner, ORVOPS HMS and Clepsydra ERP — plus the solutions we build: e-commerce, SaaS dashboards, and corporate websites.",
  openGraph: {
    title: "Portfolio — Clepsydra Technologies",
    description:
      "Websites and platforms built by Clepsydra Technologies: TailsInfo, Trikal Security, Gulshan Khalkho Studio, Hotel The Mumbai Resort, Dabbik, Worm Cleaner, ORVOPS HMS and Clepsydra ERP.",
    url: "https://www.clepsydratechnologies.com/portfolio",
    siteName: "Clepsydra Technologies",
    type: "website",
    images: [SOCIAL_IMAGE],
    locale: "en_US",
  },
  alternates: {
    canonical: "https://www.clepsydratechnologies.com/portfolio",
  },
  twitter: {
    card: "summary_large_image",
    images: [SOCIAL_IMAGE.url],
    title: "Portfolio — Clepsydra Technologies",
    description:
      "Websites, platforms, and applications built by Clepsydra Technologies.",
  },
};

export default function PortfolioPage() {
  return <PortfolioPageClient />;
}
