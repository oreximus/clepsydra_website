export const MAX_PINNED_POSTS = 6;

export function isPublicPost(post: { published: number; scheduled_at?: string | null }, now = Date.now()) {
  return Boolean(post.published) && (!post.scheduled_at || Date.parse(post.scheduled_at) <= now);
}

export function scheduledDate(value: unknown) {
  if (value === undefined || value === null) return null;
  if (typeof value !== "string" || !/(?:Z|[+-]\d\d:\d\d)$/.test(value)) return undefined;
  const timestamp = Date.parse(value);
  return timestamp > Date.now() ? new Date(timestamp).toISOString() : undefined;
}

export function readingMinutes(text: string) {
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
}

export interface BlogLink {
  label: string;
  url: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  pinnedAt?: number;
  author: string;
  tags: string[];
  links: BlogLink[];
  coverImage: string;
  content: string;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

// tags is a text column: older rows store "[]", newer rows may store
// {"tags":[...],"links":[...]} so links work without a schema migration.
function parseMeta(raw: string | null | undefined): any {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function parseTags(raw: string | null | undefined): string[] {
  const parsed = parseMeta(raw);
  if (Array.isArray(parsed)) {
    return parsed.filter((t): t is string => typeof t === "string");
  }
  if (parsed && Array.isArray(parsed.tags)) {
    return parsed.tags.filter((t: unknown): t is string => typeof t === "string");
  }
  return [];
}

export function normalizeLinks(raw: unknown): BlogLink[] {
  if (!Array.isArray(raw)) return [];
  const links: BlogLink[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const { label, url } = item as { label?: unknown; url?: unknown };
    if (typeof url !== "string") continue;
    const trimmed = url.trim().slice(0, 500);
    if (!/^https?:\/\/\S+$/i.test(trimmed)) continue;
    let hostname = "";
    try {
      hostname = new URL(trimmed).hostname.replace(/^www\./, "");
    } catch {
      continue;
    }
    const cleanLabel =
      typeof label === "string" && label.trim()
        ? label.trim().slice(0, 120)
        : hostname;
    if (!links.some((l) => l.url === trimmed)) {
      links.push({ label: cleanLabel, url: trimmed });
    }
  }
  return links.slice(0, 20);
}

export function parseLinks(raw: string | null | undefined): BlogLink[] {
  const parsed = parseMeta(raw);
  if (!parsed || Array.isArray(parsed)) return [];
  return normalizeLinks(parsed.links);
}

export function serializePostMeta(tags: string[], links: unknown): string {
  const cleanTags = Array.isArray(tags)
    ? tags.map((t) => String(t).trim()).filter(Boolean)
    : [];
  const cleanLinks = normalizeLinks(links);
  if (cleanLinks.length === 0) return JSON.stringify(cleanTags);
  return JSON.stringify({ tags: cleanTags, links: cleanLinks });
}

export function parsePostPin(raw: string | null | undefined): number | undefined {
  const value = parseMeta(raw)?.pinnedAt;
  return Number.isFinite(value) && value > 0 ? value : undefined;
}

export function setPostPin(raw: string | null | undefined, pinnedAt: number | undefined): string {
  const parsed = parseMeta(raw);
  if (!pinnedAt && !parsePostPin(raw)) return raw ?? "[]";

  const meta = parsed && !Array.isArray(parsed) && typeof parsed === "object"
    ? { ...parsed }
    : { tags: parseTags(raw) };
  if (pinnedAt) meta.pinnedAt = pinnedAt;
  else delete meta.pinnedAt;
  return JSON.stringify(meta);
}

export interface DbPostRow {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string;
  cover_image: string;
  created_at: string;
  scheduled_at?: string | null;
  author_name: string;
}

export function rowToBlogPost(row: DbPostRow): BlogPost {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt || "",
    date: row.scheduled_at || row.created_at,
    author: row.author_name || "Clepsydra Technologies",
    tags: parseTags(row.tags),
    pinnedAt: parsePostPin(row.tags),
    links: parseLinks(row.tags),
    coverImage: row.cover_image?.startsWith("data:")
      ? `/api/blog/cover/${row.slug}`
      : row.cover_image?.startsWith("http")
        ? row.cover_image
        : row.cover_image
          ? `/api/blog/cover/${row.slug}`
          : "",
    content: row.content,
  };
}
