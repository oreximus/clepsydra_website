import { SOCIAL_IMAGE } from "@/lib/site";
import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar";
import { BlogCardGrid } from "@/components/blog-card-grid";
import { BlogListingJsonLd } from "@/components/json-ld";
import { UseCaseLibrary } from "@/components/use-case-library";
import { getAllPublishedPosts } from "@/lib/db";
import { readingMinutes, rowToBlogPost } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights, tutorials, and stories from Clepsydra Technologies on software development, technology trends, and digital product building.",
  openGraph: {
    title: "Blog — Clepsydra Technologies",
    description:
      "Insights, tutorials, and stories from Clepsydra Technologies on software development, technology trends, and digital product building.",
    url: "https://www.clepsydratechnologies.com/blog",
    siteName: "Clepsydra Technologies",
    type: "website",
    images: [SOCIAL_IMAGE],
    locale: "en_US",
  },
  alternates: {
    canonical: "https://www.clepsydratechnologies.com/blog",
  },
  twitter: {
    card: "summary_large_image",
    images: [SOCIAL_IMAGE.url],
    title: "Blog — Clepsydra Technologies",
    description:
      "Insights, tutorials, and stories from Clepsydra Technologies on software development, technology trends, and digital product building.",
  },
};

export const dynamic = "force-dynamic";

type BlogSearch = { q?: string | string[]; topic?: string | string[] };

function searchValue(value?: string | string[]) {
  return typeof value === "string" ? value.trim() : "";
}

async function PostList({ searchParams }: { searchParams: BlogSearch }) {
  const rows = await getAllPublishedPosts();
  const posts = rows.map(rowToBlogPost).sort(
    (a, b) => (b.pinnedAt ?? 0) - (a.pinnedAt ?? 0),
  );
  const query = searchValue(searchParams.q).slice(0, 120);
  const topic = searchValue(searchParams.topic);
  const searching = Boolean(query || topic);
  const topics = [...new Set(posts.flatMap((post) => post.tags).concat(topic || []))]
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b));
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = posts.filter((post) => {
    if (topic && !post.tags.includes(topic)) return false;
    const searchable = [post.title, post.excerpt, ...post.tags].join(" ").toLowerCase();
    return terms.every((term) => searchable.includes(term));
  });

  return (
    <>
      {!searching && (
        <BlogListingJsonLd
          posts={posts.map((post) => ({
            title: post.title,
            url: `https://www.clepsydratechnologies.com/blog/${post.slug}`,
            datePublished: post.date,
            author: post.author,
          }))}
        />
      )}
      <form
        key={JSON.stringify([query, topic])}
        action="/blog"
        role="search"
        aria-label="Search blog articles"
        className="mb-8 flex flex-wrap items-end gap-3 rounded-xl border border-[#E5EAF4] bg-surface-off p-4 sm:p-5"
      >
        <label className="min-w-0 basis-full flex-1 text-sm font-medium text-brand-navy-deep sm:basis-56">
          Search articles
          <input
            type="search"
            name="q"
            defaultValue={query}
            maxLength={120}
            placeholder="Search by title or keyword"
            className="mt-1.5 block h-10 w-full rounded-lg border bg-white px-3 font-normal text-foreground"
          />
        </label>
        {topics.length > 0 && (
          <label className="min-w-0 flex-1 text-sm font-medium text-brand-navy-deep sm:max-w-60">
            Topic
            <select
              name="topic"
              defaultValue={topic}
              className="mt-1.5 block h-10 w-full rounded-lg border bg-white px-3 font-normal text-foreground"
            >
              <option value="">All topics</option>
              {topics.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
        )}
        <Button type="submit" className="gap-2 rounded-button">
          <Search aria-hidden="true" className="size-4" /> Search
        </Button>
      </form>
      {searching && (
        <div className="mb-6 flex items-baseline justify-between gap-4 text-sm">
          <p className="text-muted-foreground">
            {results.length} {results.length === 1 ? "article" : "articles"} found
          </p>
          <Link href="/blog" className="font-medium text-brand-blue hover:underline">Clear filters</Link>
        </div>
      )}
      <BlogCardGrid posts={results.map(({ content, ...post }) => ({ ...post, minutes: readingMinutes(content) }))} showFeatured={!searching} />
    </>
  );
}

export default async function BlogPage({ searchParams }: { searchParams: Promise<BlogSearch> }) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label justify-center">Our Blog</div>
            <h1 className="font-heading text-[2.5rem] md:text-[3.5rem] font-bold text-brand-navy-deep mt-4 mb-4 leading-[1.1]">
              Insights & Stories
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-[600px] mx-auto">
              Thoughts on software development, technology trends, and lessons
              from building digital products.
            </p>
          </div>

          <Suspense fallback={null}>
            <PostList searchParams={await searchParams} />
          </Suspense>
        </div>

        <section id="use-cases" className="mt-20 scroll-mt-24 border-t border-[#E5EAF4] bg-surface-off py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="mb-8 max-w-2xl">
              <p className="eyebrow">Use-case library</p>
              <h2 className="mt-3 font-heading text-[2rem] font-bold leading-[1.1] tracking-[-0.025em] text-brand-navy-deep md:text-[2.5rem]">
                Short, searchable workflows
              </h2>
              <p className="mt-3 font-body text-base leading-relaxed text-muted-foreground">
                Quick examples of what teams run in ORVOPS HMS, Dabbik, Hospitality and StockLink —
                each linked to the relevant demo and case study.
              </p>
            </div>
            <UseCaseLibrary id="blog-use-case-list" />
          </div>
        </section>
      </main>
    </div>
  );
}
