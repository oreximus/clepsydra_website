import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { requireBlogOwner } from "@/lib/blog-access";
import { isBlogTeamRole } from "@/lib/blog-roles";
import { createBlogTeamUser, findUserByEmail, listBlogTeam, setBlogTeamRole } from "@/lib/db";

export async function GET() {
  const access = await requireBlogOwner();
  if (access.response) return access.response;
  return NextResponse.json({ team: await listBlogTeam() });
}

export async function POST(request: Request) {
  const access = await requireBlogOwner();
  if (access.response) return access.response;
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const { password, role } = body ?? {};
  if (!name || name.length > 100 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof password !== "string" || password.length < 12 || Buffer.byteLength(password) > 72 || !isBlogTeamRole(role)) {
    return NextResponse.json({ error: "Enter a valid name, email, role, and password of at least 12 characters and at most 72 bytes." }, { status: 400 });
  }

  try {
    if (await findUserByEmail(email)) {
      return NextResponse.json({ error: "This email already has an account." }, { status: 409 });
    }
    await createBlogTeamUser(name, email, await bcrypt.hash(password, 12), role);
    return NextResponse.json({ message: "Blog account created." }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message.includes("23505")) {
      return NextResponse.json({ error: "This email already has an account." }, { status: 409 });
    }
    console.error("Blog team creation failed", error);
    return NextResponse.json({ error: "Could not create the blog account." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const access = await requireBlogOwner();
  if (access.response) return access.response;
  const body = await request.json().catch(() => null);
  if (!Number.isSafeInteger(body?.id) || body.id < 1 || body.id === access.userId ||
      (body.role !== null && !isBlogTeamRole(body.role))) {
    return NextResponse.json({ error: "Invalid team member or role." }, { status: 400 });
  }
  const changed = await setBlogTeamRole(body.id, body.role);
  return changed
    ? NextResponse.json({ message: "Blog access updated." })
    : NextResponse.json({ error: "Team member not found." }, { status: 404 });
}
