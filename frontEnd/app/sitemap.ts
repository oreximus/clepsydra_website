import type { MetadataRoute } from "next";
import { getAllPublishedPosts } from "@/lib/db";
import { portfolioCaseStudies } from "@/lib/portfolio-case-studies";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://www.clepsydratechnologies.com";

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/management-software`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/clepsydra_links`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.4,
    },
  ];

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
