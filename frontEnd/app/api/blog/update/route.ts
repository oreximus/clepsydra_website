import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { type NextRequest, NextResponse } from "next/server";
import { getPostBySlug, updatePost } from "@/lib/db";
import { serializePostMeta } from "@/lib/blog";
import { resolveCoverImage } from "@/lib/storage";
import { revalidatePath } from "next/cache";

export async function PUT(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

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

    if (existing.user_id !== Number(session.user.id)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    let coverImage = existing.cover_image || "";
    if (body.coverImage !== undefined) {
      coverImage = await resolveCoverImage(body.coverImage, slug);
    }

    const meta = serializePostMeta(tags || [], links);

    await updatePost(
      slug,
      title,
      excerpt || "",
      content,
      meta,
      coverImage,
      published ? 1 : 0,
    );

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
