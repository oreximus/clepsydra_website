import { requireBlogAccess } from "@/lib/blog-access";
import { canManagePost, canPublish } from "@/lib/blog-roles";
import { NextResponse } from "next/server";
import { getDashboardPosts, getPostBySlug } from "@/lib/db";

export async function GET(request: Request) {
  const access = await requireBlogAccess();
  if (access.response) return access.response;

  const slug = new URL(request.url).searchParams.get("slug");
  if (slug) {
    const post = await getPostBySlug(slug);
    if (!post || !canManagePost(access.role, access.userId, post.user_id)) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    if (post.published && !canPublish(access.role)) {
      return NextResponse.json({ error: "This role can edit drafts only." }, { status: 403 });
    }
    return NextResponse.json({ post });
  }
  const posts = await getDashboardPosts(access.role === "owner" ? undefined : access.userId);
  return NextResponse.json({ posts });
}
