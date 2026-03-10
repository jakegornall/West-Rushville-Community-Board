import { getDb } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/init-db";
import { getSession } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

async function requireAdmin() {
  const session = await getSession();
  if (!session.isAdmin) {
    return false;
  }
  return true;
}

export async function POST(request: NextRequest) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDbInitialized();
    const sql = getDb();
    const body = await request.json();

    // Support bulk upload
    if (Array.isArray(body)) {
      const results = [];
      for (const ordinance of body) {
        const { ordinanceNumber, title, content, category, effectiveDate } =
          ordinance;
        if (!title || !content) continue;

        const result = await sql`
          INSERT INTO ordinances (ordinance_number, title, content, category, effective_date)
          VALUES (${ordinanceNumber || null}, ${title}, ${content}, ${category || null}, ${effectiveDate || null})
          RETURNING *
        `;
        results.push(result[0]);
      }
      return NextResponse.json(
        { message: `${results.length} ordinances created`, ordinances: results },
        { status: 201 }
      );
    }

    // Single upload
    const { ordinanceNumber, title, content, category, effectiveDate } = body;

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO ordinances (ordinance_number, title, content, category, effective_date)
      VALUES (${ordinanceNumber || null}, ${title}, ${content}, ${category || null}, ${effectiveDate || null})
      RETURNING *
    `;

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Failed to create ordinance:", error);
    return NextResponse.json(
      { error: "Failed to create ordinance" },
      { status: 500 }
    );
  }
}
