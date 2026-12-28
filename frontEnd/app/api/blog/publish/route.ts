import { requireBlogAccess } from "@/lib/blog-access";
import { type NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  createPost,
  getPostBySlug,
  updatePost,
} from "@/lib/db";
import { canManagePost, canPublish } from "@/lib/blog-roles";
import { isPublicPost, serializePostMeta } from "@/lib/blog";
import { resolveCoverImage } from "@/lib/storage";

export async function POST(request: NextRequest) {
  const access = await requireBlogAccess();
  if (access.response) return access.response;
  if (!canPublish(access.role)) {
    return NextResponse.json({ error: "This role can save drafts only." }, { status: 403 });
  }

  try {
    const { slug, title, excerpt, content, coverImage, tags, links } =
      await request.json();

    if (!slug || !title || !content) {
      return NextResponse.json(
        { error: "slug, title, and content are required" },
        { status: 400 },
      );
    }

    const userId = access.userId;
    const existing = await getPostBySlug(slug);
    if (existing && !canManagePost(access.role, userId, existing.user_id)) {
      return NextResponse.json(
        { error: "A post with this slug already exists" },
        { status: 409 },
      );
    }

    const coverUrl = await resolveCoverImage(coverImage, slug);
    const meta = serializePostMeta(tags || [], links);

    if (existing) {
      await updatePost(
        existing.user_id,
        slug,
        title,
        excerpt || "",
        content,
        meta,
        coverUrl || existing.cover_image || "",
        1,
        isPublicPost(existing) ? existing.scheduled_at : new Date().toISOString(),
      );
    } else {
      await createPost(
        userId,
        slug,
        title,
        excerpt || "",
        content,
        meta,
        coverUrl,
        1,
      );
    }

    revalidatePath("/sitemap.xml");
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/blog/[slug]", "page");

    return NextResponse.json({
      message: "Article published successfully",
      slug,
      url: `/blog/${slug}`,
    });
  } catch (error) {
    console.error("Publish error:", error);
    return NextResponse.json(
      { error: "Failed to publish article" },
      { status: 500 },
    );
  }
}
