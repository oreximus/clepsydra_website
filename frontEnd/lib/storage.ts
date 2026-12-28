import sharp from "sharp";
import { getSupabaseConfig } from "./supabase";

const BUCKET = "blog-covers";
const MAX_FILE_BYTES = 15 * 1024 * 1024;

function safeSlug(slug: string) {
  return (
    slug
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "cover"
  );
}

export async function uploadWebpBuffer(buffer: Buffer, slug: string) {
  const { url, key } = getSupabaseConfig();

  const webp = await sharp(buffer, { animated: false })
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 82 })
    .toBuffer();

  const filename = `${safeSlug(slug)}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}.webp`;

  const res = await fetch(`${url}/storage/v1/object/${BUCKET}/${filename}`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000",
      "x-upsert": "true",
    },
    body: webp,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Image upload failed: ${text}`);
  }

  return `${url}/storage/v1/object/public/${BUCKET}/${filename}`;
}

export async function uploadWebpFile(file: File, slug: string) {
  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files can be uploaded");
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error("Image must be 15MB or smaller");
  }
  return uploadWebpBuffer(Buffer.from(await file.arrayBuffer()), slug);
}

export async function resolveCoverImage(
  coverImage: string | undefined,
  slug: string,
) {
  if (!coverImage || !coverImage.startsWith("data:")) return coverImage || "";
  const match = /^data:([^;]+);base64,([\s\S]+)$/.exec(coverImage);
  if (!match) throw new Error("Invalid image data");
  return uploadWebpBuffer(Buffer.from(match[2], "base64"), slug);
}
