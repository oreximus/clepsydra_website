import { requireBlogAccess } from "@/lib/blog-access";
import { type NextRequest, NextResponse } from "next/server";
import { getPostBySlug, deletePost } from "@/lib/db";
import { canManagePost, canPublish } from "@/lib/blog-roles";
import { revalidatePath } from "next/cache";
import fs from "fs";
import path from "path";

export async function DELETE(request: NextRequest) {
  const access = await requireBlogAccess();
  if (access.response) return access.response;

  const { slug } = await request.json();
  if (typeof slug !== "string" || !/^[a-z0-9_][a-z0-9_-]*$/.test(slug)) {
    return NextResponse.json({ error: "slug is required" }, { status: 400 });
  }

  const existing = await getPostBySlug(slug);
  if (!existing) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  if (!canManagePost(access.role, access.userId, existing.user_id) ||
      (existing.published && !canPublish(access.role))) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  await deletePost(slug, existing.user_id);

  const mdDir = path.join(process.cwd(), "content/blog", slug);
  const publicDir = path.join(process.cwd(), "public/content/blog", slug);
  if (fs.existsSync(mdDir)) fs.rmSync(mdDir, { recursive: true, force: true });
  if (fs.existsSync(publicDir))
    fs.rmSync(publicDir, { recursive: true, force: true });

  revalidatePath("/sitemap.xml");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/blog/[slug]", "page");

  return NextResponse.json({ message: "Post deleted" });
}
