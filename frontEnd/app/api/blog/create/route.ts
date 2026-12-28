import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { type NextRequest, NextResponse } from "next/server";
import { initPostsTable, createPost, getPostBySlug } from "@/lib/db";
import { serializePostMeta } from "@/lib/blog";
import { resolveCoverImage } from "@/lib/storage";
import { revalidatePath } from "next/cache";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { slug, title, excerpt, content, tags, coverImage, links } =
      await request.json();

    if (!slug || !title || !content) {
      return NextResponse.json(
        { error: "slug, title, and content are required" },
        { status: 400 },
      );
    }

    await initPostsTable();

    const existing = await getPostBySlug(slug);
    if (existing) {
      return NextResponse.json(
        { error: "A post with this title/slug already exists" },
        { status: 409 },
      );
    }

    const coverUrl = await resolveCoverImage(coverImage, slug);
    const meta = serializePostMeta(tags || [], links);

    await createPost(
      Number(session.user.id),
      slug,
      title,
      excerpt || "",
      content,
      meta,
      coverUrl,
    );

    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/blog/[slug]", "page");

    return NextResponse.json({ message: "Post created", slug }, { status: 201 });
  } catch (error) {
    console.error("Create post error:", error);
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 },
    );
  }
}
