import { SITE_URL, SOCIAL_IMAGE } from "@/lib/site";
import type { Metadata } from "next";
import PortfolioPageClient from "./client";
import { bugFixVideo } from "./bug-fix-video";

const url = `${SITE_URL}/portfolio`;
const title = "Software Portfolio & React and Next.js Bug Fixes";
const description =
  "Explore websites, web apps, and ERP case studies built by Clepsydra Technologies. Watch how we diagnose, fix, and verify bugs in existing React and Next.js apps.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title: `${title} — Clepsydra Technologies`,
    description,
    url,
    siteName: "Clepsydra Technologies",
    type: "website",
    images: [SOCIAL_IMAGE],
    locale: "en_US",
  },
  alternates: { canonical: url },
  twitter: {
    card: "summary_large_image",
    images: [SOCIAL_IMAGE.url],
    title: `${title} — Clepsydra Technologies`,
    description,
  },
};

export default function PortfolioPage() {
  const video = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: bugFixVideo.name,
    description: bugFixVideo.description,
    thumbnailUrl: `${SITE_URL}${bugFixVideo.poster}`,
    contentUrl: `${SITE_URL}${bugFixVideo.source}`,
    uploadDate: "2026-12-30",
    duration: "PT26S",
    inLanguage: "en",
    transcript: bugFixVideo.transcript.join(" "),
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(video).replace(/</g, "\\u003c") }} />
      <PortfolioPageClient />
    </>
  );
}
