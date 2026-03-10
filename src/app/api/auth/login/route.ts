import { getDb } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/init-db";
import { getSession } from "@/lib/session";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    await ensureDbInitialized();
    const { address } = await request.json();

    if (!address || typeof address !== "string" || address.trim().length < 5) {
      return NextResponse.json(
        { error: "A valid address is required" },
        { status: 400 }
      );
    }

    const normalizedAddress = address.toLowerCase().trim().replace(/\s+/g, " ");
    const sql = getDb();
    const users = await sql`SELECT id, display_name, address_hash FROM users`;

    for (const user of users) {
      const matches = await bcrypt.compare(normalizedAddress, user.address_hash);
      if (matches) {
        const session = await getSession();
        session.userId = user.id;
        session.displayName = user.display_name;
        session.isLoggedIn = true;
        await session.save();

        return NextResponse.json({
          message: "Login successful",
          user: { id: user.id, displayName: user.display_name },
        });
      }
    }

    return NextResponse.json(
      { error: "No account found with that address. Please register first." },
      { status: 404 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Login failed. Please try again." },
      { status: 500 }
    );
  }
}
