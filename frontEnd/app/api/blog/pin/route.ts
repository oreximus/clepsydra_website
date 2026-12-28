import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireBlogOwner } from "@/lib/blog-access";
import { MAX_PINNED_POSTS } from "@/lib/blog";
import { getPostBySlug, setPublishedPostPin } from "@/lib/db";

export async function PATCH(request: Request) {
  const access = await requireBlogOwner();
  if (access.response) return access.response;

  const body = await request.json().catch(() => null);
  if (typeof body?.slug !== "string" || !body.slug || typeof body.pinned !== "boolean") {
    return NextResponse.json({ error: "A post slug and pin state are required" }, { status: 400 });
  }

  try {
    const post = await getPostBySlug(body.slug);
    if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });
    const result = await setPublishedPostPin(body.slug, post.user_id, body.pinned);
    if (result === "missing") {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    if (result === "draft") {
      return NextResponse.json({ error: "Publish this post before pinning it" }, { status: 409 });
    }
    if (result === "limit") {
      return NextResponse.json(
        { error: `Only ${MAX_PINNED_POSTS} posts can be pinned. Unpin a post to make room.` },
        { status: 409 },
      );
    }
    if (result === "conflict") {
      return NextResponse.json({ error: "The post changed. Try again." }, { status: 409 });
    }

    revalidatePath("/blog");
    return NextResponse.json({ tags: result.tags });
  } catch (error) {
    console.error("Blog pin error:", error);
    return NextResponse.json({ error: "Could not update the pin" }, { status: 500 });
  }
}
