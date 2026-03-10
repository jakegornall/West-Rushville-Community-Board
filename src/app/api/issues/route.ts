import { getDb } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/init-db";
import { getSession } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    await ensureDbInitialized();
    const sql = getDb();
    const { searchParams } = new URL(request.url);
    const sort = searchParams.get("sort") || "popular";
    const category = searchParams.get("category");
    const status = searchParams.get("status") || "open";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = 20;
    const offset = (page - 1) * limit;

    const session = await getSession();
    const userId = session.userId || null;

    let issues;

    if (category) {
      if (sort === "newest") {
        issues = await sql`
          SELECT
            i.*,
            COALESCE(SUM(CASE WHEN v.vote_type = 1 THEN 1 ELSE 0 END), 0)::int AS likes,
            COALESCE(SUM(CASE WHEN v.vote_type = -1 THEN 1 ELSE 0 END), 0)::int AS dislikes,
            COALESCE(SUM(v.vote_type), 0)::int AS net_votes,
            (SELECT vote_type FROM votes WHERE issue_id = i.id AND user_id = ${userId}) AS user_vote
          FROM issues i
          LEFT JOIN votes v ON v.issue_id = i.id
          WHERE i.status = ${status} AND i.category = ${category}
          GROUP BY i.id
          ORDER BY i.created_at DESC
          LIMIT ${limit} OFFSET ${offset}
        `;
      } else {
        issues = await sql`
          SELECT
            i.*,
            COALESCE(SUM(CASE WHEN v.vote_type = 1 THEN 1 ELSE 0 END), 0)::int AS likes,
            COALESCE(SUM(CASE WHEN v.vote_type = -1 THEN 1 ELSE 0 END), 0)::int AS dislikes,
            COALESCE(SUM(v.vote_type), 0)::int AS net_votes,
            (SELECT vote_type FROM votes WHERE issue_id = i.id AND user_id = ${userId}) AS user_vote
          FROM issues i
          LEFT JOIN votes v ON v.issue_id = i.id
          WHERE i.status = ${status} AND i.category = ${category}
          GROUP BY i.id
          ORDER BY net_votes DESC, i.created_at DESC
          LIMIT ${limit} OFFSET ${offset}
        `;
      }
    } else {
      if (sort === "newest") {
        issues = await sql`
          SELECT
            i.*,
            COALESCE(SUM(CASE WHEN v.vote_type = 1 THEN 1 ELSE 0 END), 0)::int AS likes,
            COALESCE(SUM(CASE WHEN v.vote_type = -1 THEN 1 ELSE 0 END), 0)::int AS dislikes,
            COALESCE(SUM(v.vote_type), 0)::int AS net_votes,
            (SELECT vote_type FROM votes WHERE issue_id = i.id AND user_id = ${userId}) AS user_vote
          FROM issues i
          LEFT JOIN votes v ON v.issue_id = i.id
          WHERE i.status = ${status}
          GROUP BY i.id
          ORDER BY i.created_at DESC
          LIMIT ${limit} OFFSET ${offset}
        `;
      } else {
        issues = await sql`
          SELECT
            i.*,
            COALESCE(SUM(CASE WHEN v.vote_type = 1 THEN 1 ELSE 0 END), 0)::int AS likes,
            COALESCE(SUM(CASE WHEN v.vote_type = -1 THEN 1 ELSE 0 END), 0)::int AS dislikes,
            COALESCE(SUM(v.vote_type), 0)::int AS net_votes,
            (SELECT vote_type FROM votes WHERE issue_id = i.id AND user_id = ${userId}) AS user_vote
          FROM issues i
          LEFT JOIN votes v ON v.issue_id = i.id
          WHERE i.status = ${status}
          GROUP BY i.id
          ORDER BY net_votes DESC, i.created_at DESC
          LIMIT ${limit} OFFSET ${offset}
        `;
      }
    }

    return NextResponse.json(issues);
  } catch (error) {
    console.error("Failed to fetch issues:", error);
    return NextResponse.json(
      { error: "Failed to fetch issues" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await ensureDbInitialized();
    const session = await getSession();

    if (!session.isLoggedIn || !session.userId) {
      return NextResponse.json(
        { error: "You must be logged in to create an issue" },
        { status: 401 }
      );
    }

    const { title, description, category } = await request.json();

    if (!title || !description) {
      return NextResponse.json(
        { error: "Title and description are required" },
        { status: 400 }
      );
    }

    if (title.length > 200) {
      return NextResponse.json(
        { error: "Title must be under 200 characters" },
        { status: 400 }
      );
    }

    const validCategories = [
      "infrastructure",
      "safety",
      "parks",
      "zoning",
      "noise",
      "traffic",
      "utilities",
      "events",
      "general",
    ];
    const safeCategory = validCategories.includes(category)
      ? category
      : "general";

    const sql = getDb();
    const result = await sql`
      INSERT INTO issues (title, description, category, author_id, author_display_name)
      VALUES (${title.trim()}, ${description.trim()}, ${safeCategory}, ${session.userId}, ${session.displayName || "Anonymous Resident"})
      RETURNING *
    `;

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error("Failed to create issue:", error);
    return NextResponse.json(
      { error: "Failed to create issue" },
      { status: 500 }
    );
  }
}
