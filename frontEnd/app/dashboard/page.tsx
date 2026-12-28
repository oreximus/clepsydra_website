"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useBlogRole } from "@/components/dashboard/blog-role";
import { canPublish } from "@/lib/blog-roles";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  PlusCircle,
  Edit3,
  Trash2,
  ExternalLink,
  Loader2,
  FileText,
  Sparkles,
  Pin,
  PinOff,
} from "lucide-react";
import { isPublicPost, MAX_PINNED_POSTS, parsePostPin, parseTags } from "@/lib/blog";

interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  tags: string;
  cover_image: string;
  published: number;
  created_at: string;
  updated_at: string;
  scheduled_at: string | null;
  users?: { name: string };
}

export default function DashboardPage() {
  const { status } = useSession();
  const role = useBlogRole();
  const owner = role === "owner";
  const [scheduledOnly, setScheduledOnly] = useState(false);
  const router = useRouter();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [pinning, setPinning] = useState<string | null>(null);
  const [pinError, setPinError] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/login");
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;
    fetch("/api/blog/list")
      .then((r) => r.json())
      .then((data) => setPosts(data.posts || []))
      .finally(() => setLoading(false));
  }, [status]);

  async function handleDelete(slug: string) {
    if (!confirm("Delete this post permanently?")) return;
    setDeleting(slug);
    const res = await fetch("/api/blog/delete", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });
    if (res.ok) {
      setPosts((p) => p.filter((post) => post.slug !== slug));
    }
    setDeleting(null);
  }

  async function handlePin(post: Post) {
    setPinning(post.slug);
    setPinError("");
    try {
      const res = await fetch("/api/blog/pin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: post.slug, pinned: !parsePostPin(post.tags) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not update the pin");
      setPosts((items) => items.map((item) =>
        item.slug === post.slug ? { ...item, tags: data.tags } : item,
      ));
    } catch (error) {
      setPinError(error instanceof Error ? error.message : "Could not update the pin");
    } finally {
      setPinning(null);
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="size-6 animate-spin text-brand-blue" />
      </div>
    );
  }

  const scheduledPosts = posts
    .filter((post) => post.published && post.scheduled_at && !isPublicPost(post))
    .sort((a, b) => Date.parse(a.scheduled_at!) - Date.parse(b.scheduled_at!));
  const visiblePosts = scheduledOnly ? scheduledPosts : posts;
  const pinnedCount = posts.filter((post) => isPublicPost(post) && parsePostPin(post.tags)).length;
  const pinsFull = pinnedCount >= MAX_PINNED_POSTS;

  return (
    <div className="p-4 sm:p-8 max-w-5xl">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold text-brand-navy-deep">
            {owner ? "Blog Posts" : "My Posts"}
          </h1>
          <p className="font-body text-sm text-muted-foreground mt-1">
            {posts.length} {posts.length === 1 ? "post" : "posts"} total
          </p>
          {owner && <p className="mt-1 text-sm font-medium text-brand-blue">
            {pinnedCount} of {MAX_PINNED_POSTS} pinned
          </p>}
          {owner && pinsFull && <p className="mt-1 text-sm text-muted-foreground">Unpin a post to pin another.</p>}
        </div>
        <div className="flex flex-wrap gap-3">
          <Button
            asChild
            className="rounded-button bg-brand-gradient text-white font-heading font-semibold shadow-brand-md hover:brightness-110"
          >
            <Link href="/dashboard/blog/new?mode=generate">
              <Sparkles className="size-4 mr-2" />
              AI Generate
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="rounded-button font-heading font-semibold"
          >
            <Link href="/dashboard/blog/new?mode=write">
              <PlusCircle className="size-4 mr-2" />
              Write Manually
            </Link>
          </Button>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2" aria-label="Filter blog posts">
        <Button type="button" size="sm" variant={scheduledOnly ? "outline" : "default"} aria-pressed={!scheduledOnly} onClick={() => setScheduledOnly(false)}>
          All posts
        </Button>
        <Button type="button" size="sm" variant={scheduledOnly ? "default" : "outline"} aria-pressed={scheduledOnly} onClick={() => setScheduledOnly(true)}>
          Scheduler ({scheduledPosts.length})
        </Button>
        {owner && <Button asChild size="sm" variant="outline"><Link href="/dashboard/team">Manage Blog Team</Link></Button>}
      </div>
      {pinError && <p role="alert" className="mb-4 text-sm text-red-600">{pinError}</p>}

      {scheduledOnly && visiblePosts.length === 0 ? (
        <p className="rounded-xl border bg-white p-6 text-sm text-muted-foreground">No posts scheduled.</p>
      ) : visiblePosts.length === 0 ? (
        <Card className="border-dashed border-2 border-[#E5EAF4] shadow-none">
          <CardContent className="p-12 text-center">
            <FileText className="size-10 text-muted-foreground/40 mx-auto mb-4" />
            <h3 className="font-heading text-lg font-semibold text-brand-navy-deep mb-2">
              No posts yet
            </h3>
            <p className="font-body text-sm text-muted-foreground mb-6">
              Create your first blog post using AI or write it manually.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button
                asChild
                className="rounded-button bg-brand-gradient text-white font-heading font-semibold shadow-brand-md hover:brightness-110"
              >
                <Link href="/dashboard/blog/new?mode=generate">
                  <Sparkles className="size-4 mr-2" />
                  Generate with AI
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-button font-heading font-semibold"
              >
                <Link href="/dashboard/blog/new?mode=write">
                  <PlusCircle className="size-4 mr-2" />
                  Write Manually
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {visiblePosts.map((post) => {
            const live = isPublicPost(post);
            const scheduled = Boolean(post.published && post.scheduled_at && !live);
            const mayEdit = !post.published || canPublish(role);
            return (
            <Card
              key={post.slug}
              className="border-[#E5EAF4] shadow-brand-sm rounded-card bg-white"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`inline-block w-2 h-2 rounded-full ${
                          live
                            ? "bg-green-500"
                            : "bg-yellow-400"
                        }`}
                      />
                      <span className="font-body text-xs text-muted-foreground">
                        {live ? "Published" : scheduled ? "Scheduled" : "Draft"}
                      </span>
                      {Boolean(live && parsePostPin(post.tags)) && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue">
                          <Pin aria-hidden="true" className="size-3" /> Pinned
                        </span>
                      )}
                      <span className="text-muted-foreground">·</span>
                      <span className="font-body text-xs text-muted-foreground">
                        {scheduled && post.scheduled_at
                          ? new Date(post.scheduled_at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
                          : new Date(post.updated_at).toLocaleDateString()}
                      </span>
                    </div>
                    <h2 className="font-heading text-lg font-semibold text-brand-navy-deep">
                      {live ? <Link href={`/blog/${post.slug}`} target="_blank">{post.title}</Link> : post.title}
                    </h2>
                    {owner && post.users?.name && <p className="text-xs text-muted-foreground">{post.users.name}</p>}
                    {post.excerpt && (
                      <p className="font-body text-sm text-muted-foreground mt-1 line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}
                    {parseTags(post.tags).length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {parseTags(post.tags).map(
                          (tag: string) =>
                            tag && (
                              <span
                                key={tag}
                                className="font-body text-[10px] font-medium text-brand-blue bg-[#EEF6FD] px-2 py-0.5 rounded-full"
                              >
                                {tag}
                              </span>
                            ),
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {owner && live && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="rounded-button text-brand-blue"
                        onClick={() => handlePin(post)}
                        disabled={pinning !== null || (pinsFull && !parsePostPin(post.tags))}
                        aria-label={`${parsePostPin(post.tags) ? "Unpin" : "Pin"} ${post.title}`}
                        title={parsePostPin(post.tags) ? "Unpin post" : "Pin post"}
                      >
                        {pinning === post.slug ? (
                          <Loader2 aria-hidden="true" className="size-4 animate-spin" />
                        ) : parsePostPin(post.tags) ? (
                          <PinOff aria-hidden="true" className="size-4" />
                        ) : (
                          <Pin aria-hidden="true" className="size-4" />
                        )}
                      </Button>
                    )}
                    {mayEdit && (<Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="rounded-button"
                    >
                      <Link
                        href={`/dashboard/blog/edit/${post.slug}`}
                        aria-label={`Edit ${post.title}`}
                        title="Edit post"
                      >
                        <Edit3 className="size-4" />
                      </Link>
                    </Button>)}
                    {live && (<Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="rounded-button"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${post.title}`}
                        title="View live post"
                      >
                        <ExternalLink className="size-4" />
                      </Link>
                    </Button>)}
                    {mayEdit && (<Button
                      variant="ghost"
                      size="sm"
                      className="rounded-button text-red-500 hover:text-red-600 hover:bg-red-50"
                      onClick={() => handleDelete(post.slug)}
                      disabled={deleting === post.slug}
                      aria-label={`Delete ${post.title}`}
                      title="Delete post"
                    >
                      {deleting === post.slug ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Trash2 className="size-4" />
                      )}
                    </Button>)}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
          })}
        </div>
      )}
    </div>
  );
}
