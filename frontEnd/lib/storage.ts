import sharp from "sharp";
import { getSupabaseConfig } from "./supabase";

const BUCKET = "blog-covers";
const MAX_FILE_BYTES = 15 * 1024 * 1024;

export class ImageInputError extends Error {
  constructor(message: string, readonly status: 413 | 415) {
    super(message);
  }
}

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
  if (buffer.length > MAX_FILE_BYTES) {
    throw new ImageInputError("Image must be 15MB or smaller", 413);
  }

  // Decode the actual bytes. Camera and desktop files can arrive without a MIME type.
  const webp = await sharp(buffer, { limitInputPixels: 64_000_000 })
    .rotate()
    .resize({
      width: 1600,
      height: 1600,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 82 })
    .toBuffer()
    .catch(() => {
      throw new ImageInputError("The image could not be decoded or exceeds the pixel limit", 415);
    });

  const { url, key } = getSupabaseConfig();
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
  if (file.size > MAX_FILE_BYTES) {
    throw new ImageInputError("Image must be 15MB or smaller", 413);
  }
  return uploadWebpBuffer(Buffer.from(await file.arrayBuffer()), slug);
}

export async function resolveCoverImage(
  coverImage: string | undefined,
  slug: string,
) {
  if (!coverImage || !coverImage.startsWith("data:")) return coverImage || "";
  const match = /^data:image\/[^;]+;base64,([\s\S]+)$/.exec(coverImage);
  if (!match) throw new Error("Invalid image data");
  return uploadWebpBuffer(Buffer.from(match[1], "base64"), slug);
}
