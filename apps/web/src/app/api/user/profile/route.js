import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return Response.json({ error: "User ID required" }, { status: 400 });
    }

    // Get user with badges
    const [user] = await sql`
      SELECT id, name, email, current_rank, current_level, total_osp, avatar, created_at
      FROM users
      WHERE id = ${userId}
    `;

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 });
    }

    // Get user badges
    const badges = await sql`
      SELECT b.id, b.name, b.description, b.icon, ub.earned_at
      FROM user_badges ub
      JOIN badges b ON ub.badge_id = b.id
      WHERE ub.user_id = ${userId}
      ORDER BY ub.earned_at DESC
    `;

    // Get progress stats
    const [stats] = await sql`
      SELECT 
        COUNT(*) as total_questions_attempted,
        SUM(CASE WHEN is_completed = true THEN 1 ELSE 0 END) as questions_completed,
        SUM(osp_earned) as total_osp_from_progress
      FROM user_progress
      WHERE user_id = ${userId}
    `;

    return Response.json({
      user,
      badges,
      stats
    });
  } catch (error) {
    console.error("Get profile error:", error);
    return Response.json({ error: "Failed to get profile" }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    const { userId, name, avatar } = await request.json();

    if (!userId) {
      return Response.json({ error: "User ID required" }, { status: 400 });
    }

    // Build update query dynamically
    let updateFields = [];
    let values = [];
    let paramIndex = 1;

    if (name) {
      updateFields.push(`name = $${paramIndex}`);
      values.push(name);
      paramIndex++;
    }

    if (avatar) {
      updateFields.push(`avatar = $${paramIndex}`);
      values.push(avatar);
      paramIndex++;
    }

    if (updateFields.length === 0) {
      return Response.json({ error: "No fields to update" }, { status: 400 });
    }

    updateFields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(userId);

    const [updatedUser] = await sql(
      `UPDATE users SET ${updateFields.join(', ')} WHERE id = $${paramIndex} RETURNING id, name, email, current_rank, current_level, total_osp, avatar`,
      values
    );

    return Response.json({ user: updatedUser });
  } catch (error) {
    console.error("Update profile error:", error);
    return Response.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
