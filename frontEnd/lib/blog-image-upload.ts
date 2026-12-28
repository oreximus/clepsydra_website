const MAX_REQUEST_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_IMAGE_DIMENSION = 1600;

export const blogImageTypes = "image/*,.avif,.bmp,.heic,.heif,.ico,.tif,.tiff";

async function resizeInBrowser(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();

    const scale = Math.min(1, MAX_IMAGE_DIMENSION / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Image resizing is unavailable");

    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/webp", 0.9),
    );
    if (!blob) throw new Error("Image conversion failed");
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function sendImage(file: Blob, slug: string) {
  const form = new FormData();
  form.append("file", file);
  form.append("slug", slug);
  return fetch("/api/blog/upload", { method: "POST", body: form });
}

export async function uploadBlogImage(file: File, slug: string): Promise<string> {
  let response = file.size <= MAX_REQUEST_IMAGE_BYTES ? await sendImage(file, slug) : undefined;
  if (!response || response.status === 413 || response.status === 415) {
    const resized = await resizeInBrowser(file).catch(() => {
      throw new Error(
        file.size > MAX_REQUEST_IMAGE_BYTES
          ? "This browser cannot resize the image. Try a smaller file or export it as JPEG or PNG."
          : "This image format could not be read. Try exporting it as JPEG or PNG.",
      );
    });
    if (resized.size > MAX_REQUEST_IMAGE_BYTES) {
      throw new Error("Image is too large after resizing. Try a smaller file.");
    }
    response = await sendImage(resized, slug);
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || typeof data?.url !== "string") {
    throw new Error(data?.error || "Failed to upload the image");
  }
  return data.url;
}
