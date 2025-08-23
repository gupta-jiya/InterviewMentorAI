import { NextResponse } from "next/server";
import { db } from "@/config/database";
import {
  users,
  resumes,
  questions,
  projects,
  userAnswers,
  correctAnswers,
  suggestions,
} from "@/config/database/schema";

export async function POST() {
  try {
    // Check if users table exists by trying to query it
    try {
      const userCount = await db.select().from(users).limit(1);
    } catch (error) {
      console.error("Users table query failed:", error);
      return NextResponse.json(
        {
          error: "Users table does not exist or is not accessible",
          details: error instanceof Error ? error.message : "Unknown error",
        },
        { status: 500 }
      );
    }

    // Check other tables
    const tableChecks = {
      users: "accessible",
      resumes: "not_checked",
      questions: "not_checked",
      projects: "not_checked",
      userAnswers: "not_checked",
      correctAnswers: "not_checked",
      suggestions: "not_checked",
    };

    // Test resumes table
    try {
      await db.select().from(resumes).limit(1);
      tableChecks.resumes = "accessible";
    } catch (error) {
      tableChecks.resumes = "error";
    }

    // Test questions table
    try {
      await db.select().from(questions).limit(1);
      tableChecks.questions = "accessible";
    } catch (error) {
      tableChecks.questions = "error";
    }

    return NextResponse.json({
      status: "setup_complete",
      tables: tableChecks,
      message: "Database setup check completed",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Database setup failed:", error);
    return NextResponse.json(
      {
        error: "Database setup failed",
        details: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
