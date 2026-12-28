import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { cache } from "react";
import { Navbar } from "@/components/navbar";
import { ScrollToTopButton } from "@/components/scroll-to-top";
import { BlogArticleContent } from "@/components/blog-article-content";
import { BlogRelatedPosts } from "@/components/blog-related-posts";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/json-ld";
import { getPublishedPostBySlug, getAllPublishedPosts } from "@/lib/db";
import { rowToBlogPost } from "@/lib/blog";

const SITE_URL = "https://www.clepsydratechnologies.com";

function absoluteUrl(value?: string) {
  if (!value) return undefined;
  if (/^https?:\/\//i.test(value)) return value;
  return `${SITE_URL}${value.startsWith("/") ? "" : "/"}${value}`;
}

function articleModifiedDate(updatedAt: string | undefined, publishedAt: string) {
  return updatedAt && Date.parse(updatedAt) > Date.parse(publishedAt) ? updatedAt : publishedAt;
}

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";

const getPost = cache(async (slug: string) => getPublishedPostBySlug(slug));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const row = await getPost(slug);
  if (!row) return { title: "Not Found" };
  const post = rowToBlogPost(row);

  const url = `${SITE_URL}/blog/${post.slug}`;
  const image = absoluteUrl(post.coverImage);

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.date,
      modifiedTime: articleModifiedDate(row.updated_at, post.date),
      authors: [post.author],
      tags: post.tags,
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      ...(image ? { images: [image] } : {}),
    },
  };
}

function ArticleContent({
  post,
  updatedAt,
}: {
  post: ReturnType<typeof rowToBlogPost>;
  updatedAt?: string;
}) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const image = absoluteUrl(post.coverImage);

  return (
    <>
      <ArticleJsonLd
        title={post.title}
        description={post.excerpt}
        url={url}
        image={image}
        datePublished={post.date}
        dateModified={articleModifiedDate(updatedAt, post.date)}
        author={post.author}
        keywords={post.tags}
        citations={post.links}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: post.title, url },
        ]}
      />
      <BlogArticleContent post={post} />
    </>
  );
}

async function RelatedPosts({ slug }: { slug: string }) {
  try {
    const rows = await getAllPublishedPosts();
    const posts = rows
      .map(rowToBlogPost)
      .filter((post) => post.slug !== slug)
      .slice(0, 3);
    return <BlogRelatedPosts posts={posts} />;
  } catch {
    return null;
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const row = await getPost(slug);
  if (!row) notFound();
  const post = rowToBlogPost(row);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="pt-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 pb-24">
          <article className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-brand-navy transition-colors mb-10 group"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              Back to Blog
            </Link>

            <ArticleContent post={post} updatedAt={row.updated_at} />
          </article>

          <RelatedPosts slug={slug} />
        </div>
      </main>

      <ScrollToTopButton />
    </div>
  );
}
