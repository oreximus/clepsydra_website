import { NextResponse } from "next/server";

export function POST() {
  return NextResponse.json(
    { error: "Public blog registration is closed" },
    { status: 403 },
  );
}
