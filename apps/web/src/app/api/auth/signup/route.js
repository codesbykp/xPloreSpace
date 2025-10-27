import sql from "@/app/api/utils/sql";
import argon2 from "argon2";

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();

    // Validation
    if (!name || !email || !password) {
      return Response.json(
        { error: "Name, email, and password are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return Response.json(
        { error: "Password must be at least 6 characters long" },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await sql`
      SELECT id FROM users WHERE email = ${email}
    `;

    if (existingUser.length > 0) {
      return Response.json(
        { error: "Email already registered" },
        { status: 400 }
      );
    }

    // Hash password
    const passwordHash = await argon2.hash(password);

    // Create user
    const [newUser] = await sql`
      INSERT INTO users (name, email, password_hash)
      VALUES (${name}, ${email}, ${passwordHash})
      RETURNING id, name, email, current_rank, current_level, total_osp, avatar
    `;

    // Award first badge (Space Cadet)
    const [firstBadge] = await sql`
      SELECT id FROM badges WHERE name = 'Space Cadet'
    `;

    if (firstBadge) {
      await sql`
        INSERT INTO user_badges (user_id, badge_id)
        VALUES (${newUser.id}, ${firstBadge.id})
      `;
    }

    return Response.json({
      success: true,
      user: newUser
    });
  } catch (error) {
    console.error("Signup error:", error);
    return Response.json(
      { error: "Failed to create account" },
      { status: 500 }
    );
  }
}
