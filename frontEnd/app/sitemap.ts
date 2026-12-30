import type { MetadataRoute } from "next";
import { getAllPublishedPosts } from "@/lib/db";
import { solutions } from "@/lib/solutions";
import { portfolioCaseStudies } from "@/lib/portfolio-case-studies";
import { services } from "@/lib/services";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.clepsydratechnologies.com";

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/management-software`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/training/indore`,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/verify`,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/clepsydra_links`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

  staticPages.push(
    { url: `${baseUrl}/project-planning`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/services`, changeFrequency: "monthly", priority: 0.85 },
    ...services.map(({ slug }) => ({
      url: `${baseUrl}/services/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...solutions.map(({ slug }) => ({
      url: `${baseUrl}/solutions/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  );

  staticPages.push(...portfolioCaseStudies.map(({ slug }) => ({
    url: `${baseUrl}/portfolio/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  })));

  try {
    const posts = await getAllPublishedPosts();
    const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(Math.max(
        Date.parse(post.scheduled_at || post.created_at),
        Date.parse(post.updated_at || post.created_at),
      )),
      changeFrequency: "weekly",
      priority: 0.7,
    }));
    return [...staticPages, ...blogEntries];
  } catch {
    return staticPages;
  }
}
