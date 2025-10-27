import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const rank = searchParams.get('rank');
    const level = searchParams.get('level');

    if (!userId || rank === null || level === null) {
      return Response.json(
        { error: "userId, rank, and level are required" },
        { status: 400 }
      );
    }

    // Get the question
    const [question] = await sql`
      SELECT id, rank, level, question_text, option_a, option_b, option_c, option_d,
             fun_fact, has_voice_narration, background_image, difficulty
      FROM questions
      WHERE rank = ${rank} AND level = ${level}
    `;

    if (!question) {
      return Response.json({ error: "Question not found" }, { status: 404 });
    }

    // Check if user has already completed this question
    const [progress] = await sql`
      SELECT is_completed, attempts, osp_earned
      FROM user_progress
      WHERE user_id = ${userId} AND question_id = ${question.id}
    `;

    return Response.json({
      question,
      progress: progress || null
    });
  } catch (error) {
    console.error("Get question error:", error);
    return Response.json({ error: "Failed to get question" }, { status: 500 });
  }
}
