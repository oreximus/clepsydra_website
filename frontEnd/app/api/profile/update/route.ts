import { type NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { requireBlogAccess } from "@/lib/blog-access";
import { findUserByEmail, findUserById, updateUserName, updateUserPassword } from "@/lib/db";

export async function PUT(request: NextRequest) {
  const access = await requireBlogAccess();
  if (access.response) return access.response;

  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  if (!name || name.length > 100) {
    return NextResponse.json({ error: "Enter a name of up to 100 characters." }, { status: 400 });
  }

  if (body.newPassword || body.currentPassword) {
    const { currentPassword, newPassword } = body;
    if (typeof currentPassword !== "string" || typeof newPassword !== "string" ||
      newPassword.length < 12 || Buffer.byteLength(newPassword) > 72) {
      return NextResponse.json({ error: "Enter your current password and a new password of at least 12 characters and at most 72 bytes." }, { status: 400 });
    }
    const profile = await findUserById(access.userId);
    const account = profile && await findUserByEmail(profile.email);
    if (!account || !await bcrypt.compare(currentPassword, account.password)) {
      return NextResponse.json({ error: "The current password is incorrect." }, { status: 403 });
    }
    await updateUserPassword(access.userId, await bcrypt.hash(newPassword, 12));
  }
  await updateUserName(access.userId, name);
  return NextResponse.json({ message: "Profile updated" });
}
