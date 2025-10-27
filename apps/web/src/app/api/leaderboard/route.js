import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit')) || 10;

    // Get top users by OSP
    const leaderboard = await sql`
      SELECT id, name, total_osp, current_rank, avatar
      FROM users
      ORDER BY total_osp DESC, created_at ASC
      LIMIT ${limit}
    `;

    return Response.json({ leaderboard });
  } catch (error) {
    console.error("Get leaderboard error:", error);
    return Response.json({ error: "Failed to get leaderboard" }, { status: 500 });
  }
}
