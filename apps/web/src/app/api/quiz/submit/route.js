import sql from "@/app/api/utils/sql";

export async function POST(request) {
  try {
    const { userId, questionId, selectedOption, timeTaken } = await request.json();

    if (!userId || !questionId || !selectedOption || timeTaken === undefined) {
      return Response.json(
        { error: "userId, questionId, selectedOption, and timeTaken are required" },
        { status: 400 }
      );
    }

    // Get the question and correct answer
    const [question] = await sql`
      SELECT id, correct_option, explanation, fun_fact, rank, level
      FROM questions
      WHERE id = ${questionId}
    `;

    if (!question) {
      return Response.json({ error: "Question not found" }, { status: 404 });
    }

    const isCorrect = selectedOption.toUpperCase() === question.correct_option.trim();

    // Get existing progress
    const [existingProgress] = await sql`
      SELECT attempts, is_completed
      FROM user_progress
      WHERE user_id = ${userId} AND question_id = ${questionId}
    `;

    const attempts = existingProgress ? existingProgress.attempts + 1 : 1;
    const wasAlreadyCompleted = existingProgress?.is_completed || false;

    // Calculate OSP
    let ospEarned = 0;
    if (isCorrect) {
      if (wasAlreadyCompleted) {
        ospEarned = 0; // Already completed, no additional OSP
      } else if (attempts === 1) {
        // First attempt - time-based OSP
        if (timeTaken < 15) {
          ospEarned = 30;
        } else if (timeTaken <= 25) {
          ospEarned = 22;
        } else {
          ospEarned = 15;
        }
      } else {
        // Correct on reattempt
        ospEarned = 10;
      }
    }

    // Update or insert progress
    if (existingProgress) {
      await sql`
        UPDATE user_progress
        SET attempts = ${attempts},
            is_completed = ${isCorrect || existingProgress.is_completed},
            osp_earned = ${existingProgress.osp_earned + ospEarned},
            time_taken = ${timeTaken},
            completed_at = ${isCorrect && !wasAlreadyCompleted ? new Date() : existingProgress.completed_at || null}
        WHERE user_id = ${userId} AND question_id = ${questionId}
      `;
    } else {
      await sql`
        INSERT INTO user_progress (user_id, question_id, attempts, is_completed, osp_earned, time_taken, completed_at)
        VALUES (${userId}, ${questionId}, ${attempts}, ${isCorrect}, ${ospEarned}, ${timeTaken}, ${isCorrect ? new Date() : null})
      `;
    }

    // Update user's total OSP and progress
    if (ospEarned > 0) {
      await sql`
        UPDATE users
        SET total_osp = total_osp + ${ospEarned},
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ${userId}
      `;
    }

    // If correct and first time completing, update rank/level
    if (isCorrect && !wasAlreadyCompleted) {
      const newLevel = (question.level + 1) % 5;
      const newRank = newLevel === 0 ? question.rank + 1 : question.rank;

      await sql`
        UPDATE users
        SET current_rank = ${newRank},
            current_level = ${newLevel}
        WHERE id = ${userId} AND current_rank = ${question.rank} AND current_level = ${question.level}
      `;

      // Check for new badges
      const [user] = await sql`
        SELECT total_osp, current_rank FROM users WHERE id = ${userId}
      `;

      const newBadges = await sql`
        SELECT b.id, b.name, b.description, b.icon
        FROM badges b
        WHERE (b.rank_required = ${newRank} OR b.osp_required <= ${user.total_osp})
        AND NOT EXISTS (
          SELECT 1 FROM user_badges ub 
          WHERE ub.user_id = ${userId} AND ub.badge_id = b.id
        )
      `;

      for (const badge of newBadges) {
        await sql`
          INSERT INTO user_badges (user_id, badge_id)
          VALUES (${userId}, ${badge.id})
        `;
      }

      return Response.json({
        isCorrect,
        ospEarned,
        explanation: question.explanation,
        funFact: isCorrect ? question.fun_fact : null,
        newBadges,
        nextRank: newRank,
        nextLevel: newLevel
      });
    }

    return Response.json({
      isCorrect,
      ospEarned,
      explanation: question.explanation,
      funFact: isCorrect ? question.fun_fact : null,
      newBadges: []
    });
  } catch (error) {
    console.error("Submit answer error:", error);
    return Response.json({ error: "Failed to submit answer" }, { status: 500 });
  }
}
