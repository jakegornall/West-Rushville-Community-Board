import { getSession } from "@/lib/session";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await getSession();
  if (session.isLoggedIn && session.userId) {
    return NextResponse.json({
      isLoggedIn: true,
      user: { id: session.userId, displayName: session.displayName },
      isAdmin: session.isAdmin || false,
    });
  }
  return NextResponse.json({ isLoggedIn: false });
}
