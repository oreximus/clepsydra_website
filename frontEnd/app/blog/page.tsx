import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { BlogCardGrid } from "@/components/blog-card-grid";
import { BlogListingJsonLd } from "@/components/json-ld";
import { getAllPublishedPosts } from "@/lib/db";
import { rowToBlogPost } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — Clepsydra Technologies",
  description:
    "Insights, tutorials, and stories from Clepsydra Technologies on software development, technology trends, and digital product building.",
  openGraph: {
    title: "Blog — Clepsydra Technologies",
    description:
      "Insights, tutorials, and stories from Clepsydra Technologies on software development, technology trends, and digital product building.",
    url: "https://www.clepsydratechnologies.com/blog",
    siteName: "Clepsydra Technologies",
    type: "website",
    locale: "en_US",
  },
  alternates: {
    canonical: "https://www.clepsydratechnologies.com/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — Clepsydra Technologies",
    description:
      "Insights, tutorials, and stories from Clepsydra Technologies on software development, technology trends, and digital product building.",
  },
};

export const dynamic = "force-dynamic";

async function PostList() {
  const rows = await getAllPublishedPosts();
  const posts = rows.map(rowToBlogPost);
  return (
    <>
      <BlogListingJsonLd
        posts={posts.map((post) => ({
          title: post.title,
          url: `https://www.clepsydratechnologies.com/blog/${post.slug}`,
          datePublished: post.date,
          author: post.author,
        }))}
      />
      <BlogCardGrid posts={posts} />
    </>
  );
}

export default function BlogPage() {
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
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/join"
                className="inline-flex items-center gap-2 rounded-button bg-brand-gradient text-white font-heading text-sm font-semibold px-5 py-2.5 shadow-brand-md hover:brightness-110 transition-all"
              >
                <PenLine className="size-4" />
                Join Blog — Write for Us
              </Link>
            </div>
          </div>

          <Suspense fallback={null}>
            <PostList />
          </Suspense>

          <div className="mt-16 mb-8 rounded-2xl border border-[#E5EAF4] bg-surface-off p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="section-label mb-3">Contribute</div>
              <h2 className="font-heading text-2xl font-bold text-brand-navy-deep">
                Want to publish on Clepsydra Blog?
              </h2>
              <p className="font-body text-muted-foreground mt-2 max-w-xl">
                Share practical engineering, product and technology insights
                with our readers. Get an author byline and an SEO-optimized
                article page.
              </p>
            </div>
            <Link
              href="/join"
              className="inline-flex items-center justify-center gap-2 rounded-button bg-brand-gradient text-white font-heading text-sm font-semibold px-6 py-3 shadow-brand-md hover:brightness-110 transition-all flex-shrink-0"
            >
              Join Blog
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
