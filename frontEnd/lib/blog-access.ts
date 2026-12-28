import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions, isBlogOwner } from "./auth";
import { findUserById } from "./db";
import { isBlogTeamRole, type BlogRole } from "./blog-roles";

export async function getBlogAccess() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { status: 401 as const };
  const userId = Number(session.user.id);
  if (!Number.isSafeInteger(userId) || userId < 1) return { status: 403 as const };

  if (isBlogOwner(session.user)) return { userId, role: "owner" as BlogRole };
  const user = await findUserById(userId);
  if (!user || user.email !== session.user.email || !isBlogTeamRole(user.blog_role)) {
    return { status: 403 as const };
  }
  return { userId, role: user.blog_role as BlogRole };
}

export async function requireBlogAccess(ownerOnly = false) {
  const access = await getBlogAccess();
  if (!access.role || (ownerOnly && access.role !== "owner")) {
    const status = access.status ?? 403;
    return { response: NextResponse.json({ error: status === 401 ? "Unauthorized" : "Forbidden" }, { status }) };
  }
  return { userId: access.userId, role: access.role };
}

export function requireBlogOwner() {
  return requireBlogAccess(true);
}
