import { NextResponse } from "next/server";
import { db } from "@/config/database";
import { users } from "@/config/database/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    // Test basic database connection
    console.log("Testing database connection...");

    // Try to query the users table
    const userCount = await db.select().from(users).limit(1);

    // Try to get table information
    let tableInfo = "unknown";
    let insertTest = "not_tested";

    try {
      // This is a simple way to check if the table exists and has the right structure
      const sampleUser = await db
        .select({
          id: users.id,
          email: users.email,
          createdAt: users.createdAt,
          updatedAt: users.updatedAt,
        })
        .from(users)
        .limit(1);
      tableInfo = "structure_valid";

      // Test insert operation (we'll rollback immediately)
      const testId = `test_${Date.now()}`;
      const testUser = await db
        .insert(users)
        .values({
          id: testId,
          email: `test_${Date.now()}@example.com`,
        })
        .returning();

      if (testUser.length > 0) {
        // Clean up the test user
        await db.delete(users).where(eq(users.id, testId));
        insertTest = "successful";
      } else {
        insertTest = "failed";
      }
    } catch (tableError) {
      console.error("Table structure check failed:", tableError);
      tableInfo = "structure_invalid";
      insertTest = "failed";
    }

    return NextResponse.json({
      status: "healthy",
      database: "connected",
      tables: {
        users: tableInfo,
      },
      userCount: userCount.length,
      insertTest: insertTest,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Health check failed:", error);
    return NextResponse.json(
      {
        status: "unhealthy",
        database: "connection_failed",
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
