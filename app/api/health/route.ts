import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const checks: Record<string, string> = { status: "ok", timestamp: new Date().toISOString() };

  try {
    const db = getDb();
    await db.execute(sql`SELECT 1`);
    checks.database = "connected";
  } catch (error) {
    checks.database = "error";
    checks.status = "degraded";
    checks.databaseError = error instanceof Error ? error.message : "unknown";
  }

  return NextResponse.json(checks, { status: checks.status === "ok" ? 200 : 503 });
}
