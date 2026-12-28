import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { type NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  createPost,
  getPostBySlug,
  updatePost,
} from "@/lib/db";
import { serializePostMeta } from "@/lib/blog";
import { resolveCoverImage } from "@/lib/storage";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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

    const userId = Number(session.user.id);
    const existing = await getPostBySlug(slug);
    if (existing && existing.user_id !== userId) {
      return NextResponse.json(
        { error: "A post with this slug already exists" },
        { status: 409 },
      );
    }

    const coverUrl = await resolveCoverImage(coverImage, slug);
    const meta = serializePostMeta(tags || [], links);

    if (existing) {
      await updatePost(
        slug,
        title,
        excerpt || "",
        content,
        meta,
        coverUrl || existing.cover_image || "",
        1,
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
