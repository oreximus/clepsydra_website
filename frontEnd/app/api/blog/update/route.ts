import { requireBlogAccess } from "@/lib/blog-access";
import { type NextRequest, NextResponse } from "next/server";
import { getPostBySlug, updatePost } from "@/lib/db";
import { canManagePost, canPublish } from "@/lib/blog-roles";
import { isPublicPost, scheduledDate, serializePostMeta } from "@/lib/blog";
import { resolveCoverImage } from "@/lib/storage";
import { revalidatePath } from "next/cache";

export async function PUT(request: NextRequest) {
  const access = await requireBlogAccess();
  if (access.response) return access.response;

  try {
    const body = await request.json();
    const { slug, title, excerpt, content, tags, published, links } = body;

    if (!slug || !title || !content) {
      return NextResponse.json(
        { error: "slug, title, and content are required" },
        { status: 400 },
      );
    }

    const existing = await getPostBySlug(slug);
    if (!existing) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    if (!canManagePost(access.role, access.userId, existing.user_id)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const schedule = scheduledDate(body.scheduledAt);
    if (schedule === undefined || (schedule && !published)) {
      return NextResponse.json({ error: "Choose a future publishing time." }, { status: 400 });
    }
    if (!canPublish(access.role) && (published || existing.published)) {
      return NextResponse.json({ error: "This role can edit drafts only." }, { status: 403 });
    }
    const publicationDate = schedule ?? (
      published ? (isPublicPost(existing) ? existing.scheduled_at : new Date().toISOString()) : null
    );

    let coverImage = existing.cover_image || "";
    if (body.coverImage !== undefined) {
      coverImage = await resolveCoverImage(body.coverImage, slug);
    }

    const meta = serializePostMeta(tags || [], links);

    await updatePost(
      existing.user_id,
      slug,
      title,
      excerpt || "",
      content,
      meta,
      coverImage,
      published ? 1 : 0,
      publicationDate,
    );

    revalidatePath("/sitemap.xml");
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/blog/[slug]", "page");

    return NextResponse.json({ message: "Post updated", slug });
  } catch (error) {
    console.error("Update post error:", error);
    return NextResponse.json(
      { error: "Failed to update post" },
      { status: 500 },
    );
  }
}
