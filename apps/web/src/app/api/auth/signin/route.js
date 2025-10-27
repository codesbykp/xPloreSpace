import sql from "@/app/api/utils/sql";
import argon2 from "argon2";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    // Validation
    if (!email || !password) {
      return Response.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Find user
    const [user] = await sql`
      SELECT id, name, email, password_hash, current_rank, current_level, total_osp, avatar
      FROM users
      WHERE email = ${email}
    `;

    if (!user) {
      return Response.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Verify password
    const isValidPassword = await argon2.verify(user.password_hash, password);

    if (!isValidPassword) {
      return Response.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    // Remove password hash from response
    delete user.password_hash;

    return Response.json({
      success: true,
      user
    });
  } catch (error) {
    console.error("Signin error:", error);
    return Response.json(
      { error: "Failed to sign in" },
      { status: 500 }
    );
  }
}
