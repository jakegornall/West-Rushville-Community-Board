import { getDb } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/init-db";
import { getSession } from "@/lib/session";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    await ensureDbInitialized();
    const { address, displayName } = await request.json();

    if (!address || typeof address !== "string" || address.trim().length < 5) {
      return NextResponse.json(
        { error: "A valid address is required" },
        { status: 400 }
      );
    }

    // Verify the address is in West Rushville / Rushville, OH (zip 43347).
    // Mapbox may return either "West Rushville" or "Rushville" for this area.
    const lower = address.toLowerCase();
    const inServiceArea =
      lower.includes("43347") ||
      (lower.includes("rushville") &&
        (lower.includes(", oh") || lower.includes(", ohio")));

    if (!inServiceArea) {
      return NextResponse.json(
        {
          error:
            "Registration is only available for West Rushville, OH residents (zip 43347). If you believe this is an error, please contact us.",
        },
        { status: 403 }
      );
    }

    // Normalize the address: lowercase, trim, collapse whitespace
    const normalizedAddress = address.toLowerCase().trim().replace(/\s+/g, " ");

    // Hash the address - we never store the raw address
    const addressHash = await bcrypt.hash(normalizedAddress, 12);

    // Check if this address hash can match any existing one
    const sql = getDb();
    const existingUsers = await sql`SELECT address_hash FROM users`;

    for (const user of existingUsers) {
      const matches = await bcrypt.compare(normalizedAddress, user.address_hash);
      if (matches) {
        return NextResponse.json(
          { error: "This address is already registered. If this is your address, please contact us." },
          { status: 409 }
        );
      }
    }

    const safeName = displayName?.trim() || "Anonymous Resident";

    const result = await sql`
      INSERT INTO users (display_name, address_hash)
      VALUES (${safeName}, ${addressHash})
      RETURNING id, display_name
    `;

    const user = result[0];
    const session = await getSession();
    session.userId = user.id;
    session.displayName = user.display_name;
    session.isLoggedIn = true;
    await session.save();

    return NextResponse.json({
      message: "Registration successful",
      user: { id: user.id, displayName: user.display_name },
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Registration failed. Please try again." },
      { status: 500 }
    );
  }
}
