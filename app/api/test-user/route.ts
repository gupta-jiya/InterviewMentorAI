import { NextResponse } from "next/server";
import { createUser } from "@/lib/actions/user.actions";

export async function POST(req: Request) {
  try {
    const { id, email } = await req.json();

    if (!id || !email) {
      return NextResponse.json(
        { error: "Missing id or email" },
        { status: 400 }
      );
    }

    // Test database connection first
    try {
      const db = (await import("@/config/database")).db;
    } catch (dbError) {
      return NextResponse.json(
        { error: "Database connection failed", details: dbError },
        { status: 500 }
      );
    }

    const user = {
      id,
      email,
    };

    const newUser = await createUser(user);

    if (newUser) {
      return NextResponse.json({ success: true, user: newUser });
    } else {
      return NextResponse.json(
        { error: "User creation failed - createUser returned null" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Error in test-user endpoint:", error);
    return NextResponse.json(
      { error: "Internal server error", details: error },
      { status: 500 }
    );
  }
}
