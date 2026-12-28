import { requireBlogAccess } from "@/lib/blog-access";
import { NextResponse } from "next/server";
import { ImageInputError, uploadWebpFile } from "@/lib/storage";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const access = await requireBlogAccess();
  if (access.response) return access.response;

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!form || !file || typeof file === "string" || !file.size) {
    return NextResponse.json({ error: "Image file is required" }, { status: 400 });
  }

  try {
    const slug = String(form.get("slug") || "cover");
    const url = await uploadWebpFile(file, slug);
    return NextResponse.json({ url });
  } catch (error) {
    if (error instanceof ImageInputError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    console.error("Blog image upload error:", error);
    return NextResponse.json({ error: "Image storage upload failed" }, { status: 500 });
  }
}
