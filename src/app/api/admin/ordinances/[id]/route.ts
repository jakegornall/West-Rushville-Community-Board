import { getDb } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/init-db";
import { getSession } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

async function requireAdmin() {
  const session = await getSession();
  return session.isAdmin === true;
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDbInitialized();
    const { id } = await params;
    const ordinanceId = parseInt(id);
    const { ordinanceNumber, title, content, category, effectiveDate } =
      await request.json();

    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    const sql = getDb();
    const result = await sql`
      UPDATE ordinances
      SET ordinance_number = ${ordinanceNumber || null},
          title = ${title},
          content = ${content},
          category = ${category || null},
          effective_date = ${effectiveDate || null},
          updated_at = NOW()
      WHERE id = ${ordinanceId}
      RETURNING *
    `;

    if (result.length === 0) {
      return NextResponse.json(
        { error: "Ordinance not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(result[0]);
  } catch (error) {
    console.error("Failed to update ordinance:", error);
    return NextResponse.json(
      { error: "Failed to update ordinance" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureDbInitialized();
    const { id } = await params;
    const ordinanceId = parseInt(id);
    const sql = getDb();

    await sql`DELETE FROM ordinances WHERE id = ${ordinanceId}`;
    return NextResponse.json({ message: "Ordinance deleted" });
  } catch (error) {
    console.error("Failed to delete ordinance:", error);
    return NextResponse.json(
      { error: "Failed to delete ordinance" },
      { status: 500 }
    );
  }
}
