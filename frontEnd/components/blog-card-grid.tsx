import Image from "next/image";
import Link from "next/link";
import { Clock, ArrowRight, Pin } from "lucide-react";

interface PostData {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  pinnedAt?: number;
  author: string;
  tags: string[];
  coverImage: string;
  minutes: number;
}

export function BlogCardGrid({
  posts,
  showFeatured = true,
}: {
  posts: PostData[];
  showFeatured?: boolean;
}) {
  const featured = showFeatured ? posts[0] : undefined;
  const rest = showFeatured ? posts.slice(1) : posts;

  if (posts.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="font-body text-muted-foreground text-lg">
          {showFeatured ? "No articles yet. Check back soon!" : "No articles match your search."}
        </p>
      </div>
    );
  }

  return (
    <div>
      {featured && (
        <div>
          <Link
            href={`/blog/${featured.slug}`}
            prefetch={false}
            className="group block mb-12 active:scale-[0.98] transition-transform duration-75 relative"
          >
            <article className="grid md:grid-cols-5 gap-8 bg-surface-off rounded-2xl overflow-hidden border border-[#E5EAF4] shadow-brand-sm hover:shadow-brand-md transition-all duration-200">
              {featured.coverImage && (
                <div className="md:col-span-2 relative aspect-[4/3] md:aspect-auto md:min-h-[320px] overflow-hidden">
                  <Image
                    src={featured.coverImage}
                    alt={featured.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              )}
              <div className="md:col-span-3 p-8 md:p-10 flex flex-col justify-center">
                <span className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-brand-blue uppercase tracking-wider mb-3">
                  {featured.pinnedAt ? <><Pin aria-hidden="true" className="size-3.5" /> Pinned Article</> : "Featured Article"}
                </span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-brand-navy-deep mb-3 group-hover:text-brand-blue transition-colors leading-[1.15]">
                  {featured.title}
                </h2>
                <p className="font-body text-[#374151] leading-relaxed mb-4 line-clamp-3">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground font-body">
                  <span className="flex items-center gap-1.5">
                    <Clock className="size-3.5" />
                    {featured.minutes} min read
                  </span>
                  <span>·</span>
                  <span>{featured.author}</span>
                  <span>·</span>
                  <span>
                    {new Date(featured.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              </div>
            </article>
          </Link>
        </div>
      )}

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
        {rest.map((post) => (
          <div key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              prefetch={false}
              className="group block active:scale-[0.97] transition-transform duration-75"
            >
              <article className="border border-[#E5EAF4] rounded-xl overflow-hidden shadow-brand-sm hover:shadow-brand-md hover:-translate-y-1 transition-all duration-200 bg-white h-full flex flex-col">
                {post.coverImage && (
                  <div className="relative aspect-[16/10] overflow-hidden bg-surface-off">
                    <Image
                      src={post.coverImage}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col">
                  {post.pinnedAt && (
                    <span className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-brand-blue mb-2">
                      <Pin aria-hidden="true" className="size-3.5" /> Pinned
                    </span>
                  )}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-body text-xs text-muted-foreground">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <span className="text-muted-foreground">·</span>
                    <span className="font-body text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="size-3" />
                      {post.minutes} min read
                    </span>
                  </div>
                  <h2 className="font-heading text-lg font-bold text-brand-navy-deep mb-2 group-hover:text-brand-blue transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="font-body text-sm text-[#374151] leading-relaxed flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 pt-4 border-t border-[#E5EAF4] flex items-center justify-between">
                    <span className="font-body text-xs text-muted-foreground">
                      {post.author}
                    </span>
                    <span className="font-body text-xs font-medium text-brand-blue opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                      Read more
                      <ArrowRight className="size-3" />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
