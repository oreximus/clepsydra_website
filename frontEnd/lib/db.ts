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
    `users?select=id,name,email,created_at&id=eq.${id}&limit=1`,
  );
  return rows[0] || null;
}

export async function createUser(
  name: string,
  email: string,
  password: string,
) {
  await rest("users", {
    method: "POST",
    prefer: "return=minimal",
    body: JSON.stringify({ name, email, password }),
  });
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

export async function getPostsByUserId(userId: number) {
  return rest<any[]>(
    `posts?select=*&user_id=eq.${userId}&order=updated_at.desc`,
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
    }),
  });
}

export async function updatePost(
  slug: string,
  title: string,
  excerpt: string,
  content: string,
  tags: string,
  coverImage: string,
  published: number,
) {
  await rest(`posts?slug=eq.${encodeURIComponent(slug)}`, {
    method: "PATCH",
    prefer: "return=minimal",
    body: JSON.stringify({
      title,
      excerpt,
      content,
      tags,
      cover_image: coverImage,
      published,
      updated_at: new Date().toISOString(),
    }),
  });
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

export async function getAllPublishedPosts() {
  const rows = await rest<any[]>(
    "posts?select=*,users(name)&published=eq.1&order=created_at.desc",
  );
  return withAuthorName(rows);
}

export async function getPublishedPostBySlug(slug: string) {
  const rows = await rest<any[]>(
    `posts?select=*,users(name)&published=eq.1&slug=eq.${encodeURIComponent(slug)}&limit=1`,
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
