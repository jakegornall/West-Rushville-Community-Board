import { getDb } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/init-db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    await ensureDbInitialized();
    const sql = getDb();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = 20;
    const offset = (page - 1) * limit;

    let ordinances;

    if (search && category) {
      ordinances = await sql`
        SELECT * FROM ordinances
        WHERE category = ${category}
          AND (to_tsvector('english', title || ' ' || content) @@ plainto_tsquery('english', ${search})
               OR title ILIKE ${"%" + search + "%"}
               OR ordinance_number ILIKE ${"%" + search + "%"})
        ORDER BY ordinance_number ASC, created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `;
    } else if (search) {
      ordinances = await sql`
        SELECT * FROM ordinances
        WHERE to_tsvector('english', title || ' ' || content) @@ plainto_tsquery('english', ${search})
          OR title ILIKE ${"%" + search + "%"}
          OR ordinance_number ILIKE ${"%" + search + "%"}
        ORDER BY ordinance_number ASC, created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `;
    } else if (category) {
      ordinances = await sql`
        SELECT * FROM ordinances
        WHERE category = ${category}
        ORDER BY ordinance_number ASC, created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `;
    } else {
      ordinances = await sql`
        SELECT * FROM ordinances
        ORDER BY ordinance_number ASC, created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `;
    }

    const countResult = await sql`SELECT COUNT(*)::int as total FROM ordinances`;

    return NextResponse.json({
      ordinances,
      total: countResult[0].total,
    });
  } catch (error) {
    console.error("Failed to fetch ordinances:", error);
    return NextResponse.json(
      { error: "Failed to fetch ordinances" },
      { status: 500 }
    );
  }
}
