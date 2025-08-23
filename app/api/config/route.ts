import { NextResponse } from "next/server";

export async function GET() {
  try {
    const config = {
      hasDatabaseUrl: !!process.env.NEXT_PUBLIC_DRIZZLE_DATABASE_URL,
      hasWebhookSecret: !!process.env.WEBHOOK_SECRET,
      databaseUrlLength:
        process.env.NEXT_PUBLIC_DRIZZLE_DATABASE_URL?.length || 0,
      webhookSecretLength: process.env.WEBHOOK_SECRET?.length || 0,
      nodeEnv: process.env.NODE_ENV,
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(config);
  } catch (error) {
    console.error("Config check failed:", error);
    return NextResponse.json(
      {
        error: "Config check failed",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
