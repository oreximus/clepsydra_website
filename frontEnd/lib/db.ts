import { isPublicPost, MAX_PINNED_POSTS, parsePostPin, setPostPin } from "./blog";
import type { BlogTeamRole } from "./blog-roles";
import { getSupabaseConfig } from "./supabase";

type RestInit = RequestInit & { prefer?: string };

async function rest<T = unknown>(path: string, init: RestInit = {}) {
  const { url, key } = getSupabaseConfig();
  const { prefer, headers, ...restInit } = init;

  const res = await fetch(`${url}/rest/v1/${path}`, {
    ...restInit,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(prefer ? { Prefer: prefer } : {}),
      ...(headers as Record<string, string> | undefined),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Supabase ${res.status}: ${text}`);
  }

  if (res.status === 204) return undefined as T;
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

// Tables are managed in Supabase; kept as no-ops for existing call sites.
export async function initUsersTable() {}
export async function initPostsTable() {}
export async function initTables() {
  await initUsersTable();
  await initPostsTable();
}

export async function findUserByEmail(email: string) {
  const rows = await rest<any[]>(
    `users?select=*&email=eq.${encodeURIComponent(email)}&limit=1`,
  );
  return rows[0] || null;
}

export async function findUserById(id: number) {
  const rows = await rest<any[]>(
    `users?select=id,name,email,created_at,blog_role&id=eq.${id}&limit=1`,
  );
  return rows[0] || null;
}

export async function listBlogTeam() {
  return rest<{ id: number; name: string; email: string; blog_role: BlogTeamRole | "disabled" }[]>(
    "users?select=id,name,email,blog_role&blog_role=not.is.null&order=name.asc",
  );
}

export async function createBlogTeamUser(name: string, email: string, password: string, role: BlogTeamRole) {
  await rest("users", {
    method: "POST",
    prefer: "return=minimal",
    body: JSON.stringify({ name, email, password, blog_role: role }),
  });
}

export async function setBlogTeamRole(id: number, role: BlogTeamRole | null) {
  const rows = await rest<{ id: number }[]>(`users?id=eq.${id}&blog_role=not.is.null&select=id`, {
    method: "PATCH",
    prefer: "return=representation",
    body: JSON.stringify({ blog_role: role ?? "disabled" }),
  });
  return rows.length > 0;
}

export async function updateUserName(id: number, name: string) {
  await rest(`users?id=eq.${id}`, {
    method: "PATCH",
    prefer: "return=minimal",
    body: JSON.stringify({ name }),
  });
}

export async function updateUserPassword(id: number, password: string) {
  await rest(`users?id=eq.${id}`, {
    method: "PATCH",
    prefer: "return=minimal",
    body: JSON.stringify({ password }),
  });
}

export async function getDashboardPosts(userId?: number) {
  const authorFilter = userId === undefined ? "" : `&user_id=eq.${userId}`;
  return rest<any[]>(
    `posts?select=id,slug,title,excerpt,tags,published,scheduled_at,created_at,updated_at,users(name)${authorFilter}&order=updated_at.desc`,
  );
}

export async function getPostBySlug(slug: string) {
  const rows = await rest<any[]>(
    `posts?select=*&slug=eq.${encodeURIComponent(slug)}&limit=1`,
  );
  return rows[0] || null;
}

export async function createPost(
  userId: number,
  slug: string,
  title: string,
  excerpt: string,
  content: string,
  tags: string,
  coverImage: string,
  published = 0,
  scheduledAt: string | null = null,
) {
  await rest("posts", {
    method: "POST",
    prefer: "return=minimal",
    body: JSON.stringify({
      user_id: userId,
      slug,
      title,
      excerpt,
      content,
      tags,
      cover_image: coverImage,
      published,
      scheduled_at: scheduledAt,
    }),
  });
}

type PostMetaChange = Record<string, unknown> | "draft" | "limit";

// Pinning and editing both write the legacy tags field. Retry if another
// request changed it between the read and the conditional patch.
async function patchPostMeta(
  slug: string,
  userId: number,
  changes: (post: { tags: string | null; published: number; scheduled_at?: string | null }) => PostMetaChange | Promise<PostMetaChange>,
) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const post = await getPostBySlug(slug);
    if (!post || post.user_id !== userId) return "missing";

    const body = await changes(post);
    if (typeof body === "string") return body;

    const previousUpdate = Date.parse(post.updated_at);
    const updatedAt = new Date(Math.max(Date.now(), (previousUpdate || 0) + 1));
    const query = new URLSearchParams({
      slug: `eq.${slug}`,
      user_id: `eq.${userId}`,
      updated_at: post.updated_at ? `eq.${post.updated_at}` : "is.null",
      published: `eq.${post.published}`,
      select: "tags",
    });
    const rows = await rest<{ tags: string }[]>(`posts?${query}`, {
      method: "PATCH",
      prefer: "return=representation",
      body: JSON.stringify({ ...body, updated_at: updatedAt.toISOString() }),
    });
    if (rows.length) return rows[0];
  }
  return "conflict";
}

export async function updatePost(
  userId: number,
  slug: string,
  title: string,
  excerpt: string,
  content: string,
  tags: string,
  coverImage: string,
  published: number,
  scheduledAt: string | null = null,
) {
  const result = await patchPostMeta(slug, userId, (post) => ({
    title,
    excerpt,
    content,
    tags: setPostPin(tags, isPublicPost({ published, scheduled_at: scheduledAt }) ? parsePostPin(post.tags) : undefined),
    cover_image: coverImage,
    published,
    scheduled_at: scheduledAt,
  }));
  if (typeof result === "string") throw new Error(`Could not update post: ${result}`);
}

export async function setPublishedPostPin(slug: string, userId: number, pinned: boolean) {
  try {
    return await patchPostMeta(slug, userId, async (post) => {
      if (!isPublicPost(post)) return "draft";
      const existingPin = parsePostPin(post.tags);
      if (pinned && !existingPin) {
        const rows = await rest<{ tags: string | null }[]>(
          `posts?select=tags&${publicPostFilter()}&tags=like.*%22pinnedAt%22*`,
        );
        if (rows.filter((row) => parsePostPin(row.tags)).length >= MAX_PINNED_POSTS) return "limit";
      }
      return { tags: setPostPin(post.tags, pinned ? existingPin ?? Date.now() : undefined) };
    });
  } catch (error) {
    if (error instanceof Error && error.message.includes("blog_pin_limit_reached")) return "limit";
    throw error;
  }
}

export async function deletePost(slug: string, userId: number) {
  await rest(
    `posts?slug=eq.${encodeURIComponent(slug)}&user_id=eq.${userId}`,
    { method: "DELETE", prefer: "return=minimal" },
  );
}

function withAuthorName(rows: any[]) {
  return rows.map((row) => ({
    ...row,
    author_name: row.users?.name || "Clepsydra Technologies",
  }));
}

function publicPostFilter() {
  return `published=eq.1&or=(scheduled_at.is.null,scheduled_at.lte.${encodeURIComponent(new Date().toISOString())})`;
}

export async function getAllPublishedPosts() {
  const rows = await rest<any[]>(
    `posts?select=*,users(name)&${publicPostFilter()}&order=created_at.desc`,
  );
  return withAuthorName(rows).sort((a, b) =>
    Date.parse(b.scheduled_at || b.created_at) - Date.parse(a.scheduled_at || a.created_at),
  );
}

export async function getPublishedPostBySlug(slug: string) {
  const rows = await rest<any[]>(
    `posts?select=*,users(name)&${publicPostFilter()}&slug=eq.${encodeURIComponent(slug)}&limit=1`,
  );
  const row = withAuthorName(rows)[0];
  return row || null;
}

export async function updatePostCover(slug: string, coverImage: string) {
  await rest(`posts?slug=eq.${encodeURIComponent(slug)}`, {
    method: "PATCH",
    prefer: "return=minimal",
    body: JSON.stringify({ cover_image: coverImage }),
  });
}
