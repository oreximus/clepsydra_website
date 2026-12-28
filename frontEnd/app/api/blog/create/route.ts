import { requireBlogAccess } from "@/lib/blog-access";
import { type NextRequest, NextResponse } from "next/server";
import { initPostsTable, createPost, getPostBySlug } from "@/lib/db";
import { canPublish } from "@/lib/blog-roles";
import { scheduledDate, serializePostMeta } from "@/lib/blog";
import { resolveCoverImage } from "@/lib/storage";
import { revalidatePath } from "next/cache";

export async function POST(request: NextRequest) {
  const access = await requireBlogAccess();
  if (access.response) return access.response;

  try {
    const { slug, title, excerpt, content, tags, coverImage, links, published, scheduledAt } =
      await request.json();

    if (!slug || !title || !content) {
      return NextResponse.json(
        { error: "slug, title, and content are required" },
        { status: 400 },
      );
    }

    const schedule = scheduledDate(scheduledAt);
    if (schedule === undefined || (schedule && !published)) {
      return NextResponse.json({ error: "Choose a future publishing time." }, { status: 400 });
    }
    if (published && !canPublish(access.role)) {
      return NextResponse.json({ error: "This role can save drafts only." }, { status: 403 });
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
      access.userId,
      slug,
      title,
      excerpt || "",
      content,
      meta,
      coverUrl,
      published ? 1 : 0,
      schedule,
    );

    revalidatePath("/sitemap.xml");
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
