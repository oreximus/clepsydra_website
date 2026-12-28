import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { BlogPost } from "@/lib/blog";

function readingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const min = Math.max(1, Math.ceil(words / 200));
  return `${min} min read`;
}

export function BlogRelatedPosts({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section
      className="mt-20 pt-12 border-t border-[#E5EAF4]"
      aria-labelledby="related-posts-heading"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <p className="font-body text-xs font-semibold uppercase tracking-[0.15em] text-brand-blue mb-2">
            Keep Reading
          </p>
          <h2
            id="related-posts-heading"
            className="font-heading text-2xl md:text-3xl font-bold text-brand-navy-deep"
          >
            More from the Blog
          </h2>
        </div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-body text-sm font-medium text-brand-blue hover:text-brand-navy transition-colors flex-shrink-0"
        >
          View all articles
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block h-full rounded-2xl active:scale-[0.98] transition-transform duration-150 ease-out"
          >
            <article className="h-full flex flex-col rounded-2xl border border-[#E5EAF4] bg-white overflow-hidden shadow-brand-sm hover:border-brand-blue/30 hover:shadow-brand-md motion-safe:hover:-translate-y-1 transition-[transform,box-shadow,border-color] duration-200 ease-out">
              {post.coverImage && (
                <div className="relative aspect-[16/10] overflow-hidden bg-surface-off">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300 ease-out"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="p-5 flex flex-col flex-1">
                {post.tags[0] && (
                  <span className="self-start mb-3 max-w-full truncate rounded-full bg-[#EEF6FD] px-2.5 py-1 font-body text-[11px] font-semibold text-brand-blue">
                    {post.tags[0]}
                  </span>
                )}
                <div className="flex items-center gap-2 font-body text-xs text-muted-foreground mb-2.5">
                  <span>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="size-3" />
                    {readingTime(post.content)}
                  </span>
                </div>
                <h3 className="font-heading text-base font-bold text-brand-navy-deep leading-snug mb-2 group-hover:text-brand-blue transition-colors duration-200 line-clamp-3">
                  {post.title}
                </h3>
                <p className="font-body text-sm text-[#374151] leading-relaxed line-clamp-2 flex-1">
                  {post.excerpt}
                </p>
                <div className="mt-4 pt-3 border-t border-[#E5EAF4] flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 min-w-0 font-body text-xs text-muted-foreground">
                    <span
                      aria-hidden="true"
                      className="flex size-5 flex-shrink-0 items-center justify-center rounded-full bg-[#EEF6FD] font-heading text-[10px] font-bold text-brand-blue"
                    >
                      {post.author.charAt(0).toUpperCase()}
                    </span>
                    <span className="truncate">{post.author}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-body text-xs font-medium text-brand-blue flex-shrink-0">
                    Read article
                    <ArrowRight className="size-3 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
