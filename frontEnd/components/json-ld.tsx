import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";

export function OrganizationJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Clepsydra Technologies",
    url: SITE_URL,
    logo: "https://www.clepsydratechnologies.com/images/logo-icon-transparent.png",
    slogan: "Timeless Precision, Modern Solutions",
    description:
      "Clepsydra Technologies delivers timeless precision through custom software engineering and owns ORVOPS, an ERP and management software suite for hospitals, mess kitchens, hotels, and inventory teams.",
    subOrganization: {
      "@type": "Organization",
      name: "ORVOPS",
      url: "https://www.orvops.com",
      description:
        "Operations, ERP, and management software suite owned and built by Clepsydra Technologies — covering ORVOPS HMS, Dabbik, ORVOPS Hospitality, and StockLink.",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9479946909",
      email: CONTACT_EMAIL,
      contactType: "customer service",
    },
    sameAs: [
      "https://www.facebook.com/clepsydratechnologies/",
      "https://www.instagram.com/clepsydra_technologies",
      "https://www.linkedin.com/company/clepsydra-technologies/",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function ArticleJsonLd({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
  author,
  keywords,
  citations,
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  keywords?: string[];
  citations?: { label: string; url: string }[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    ...(image ? { image: [image] } : {}),
    datePublished,
    ...(dateModified ? { dateModified } : {}),
    ...(keywords && keywords.length ? { keywords: keywords.join(", ") } : {}),
    ...(citations && citations.length
      ? { citation: citations.map((c) => ({ "@type": "CreativeWork", name: c.label, url: c.url })) }
      : {}),
    author: {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: "Clepsydra Technologies",
      logo: {
        "@type": "ImageObject",
        url: "https://www.clepsydratechnologies.com/images/logo-icon-transparent.png",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function BlogListingJsonLd({
  posts,
}: {
  posts: {
    title: string;
    url: string;
    datePublished: string;
    author: string;
  }[];
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Clepsydra Technologies Blog",
    url: "https://www.clepsydratechnologies.com/blog",
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: post.url,
      datePublished: post.datePublished,
      author: { "@type": "Person", name: post.author },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
