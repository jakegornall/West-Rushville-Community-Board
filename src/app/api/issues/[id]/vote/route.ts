import { getDb } from "@/lib/db";
import { ensureDbInitialized } from "@/lib/init-db";
import { getSession } from "@/lib/session";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await ensureDbInitialized();
    const session = await getSession();

    if (!session.isLoggedIn || !session.userId) {
      return NextResponse.json(
        { error: "You must be logged in to vote" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const issueId = parseInt(id);
    const { voteType } = await request.json();

    if (voteType !== 1 && voteType !== -1 && voteType !== 0) {
      return NextResponse.json({ error: "Invalid vote type" }, { status: 400 });
    }

    const sql = getDb();

    // If voteType is 0, remove the vote
    if (voteType === 0) {
      await sql`
        DELETE FROM votes WHERE issue_id = ${issueId} AND user_id = ${session.userId}
      `;
    } else {
      // Upsert the vote
      await sql`
        INSERT INTO votes (issue_id, user_id, vote_type)
        VALUES (${issueId}, ${session.userId}, ${voteType})
        ON CONFLICT (issue_id, user_id)
        DO UPDATE SET vote_type = ${voteType}
      `;
    }

    // Return updated counts
    const counts = await sql`
      SELECT
        COALESCE(SUM(CASE WHEN vote_type = 1 THEN 1 ELSE 0 END), 0)::int AS likes,
        COALESCE(SUM(CASE WHEN vote_type = -1 THEN 1 ELSE 0 END), 0)::int AS dislikes,
        COALESCE(SUM(vote_type), 0)::int AS net_votes
      FROM votes WHERE issue_id = ${issueId}
    `;

    return NextResponse.json({
      ...counts[0],
      userVote: voteType === 0 ? null : voteType,
    });
  } catch (error) {
    console.error("Vote error:", error);
    return NextResponse.json(
      { error: "Failed to record vote" },
      { status: 500 }
    );
  }
}
