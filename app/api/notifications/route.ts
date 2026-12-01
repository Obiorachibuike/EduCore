export const dynamic = "force-dynamic";
import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { notifications } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { handleApiError, AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const institutionId = request.headers.get("x-institution-id");
    if (!institutionId) throw new AppError("Institution context required.", 400);
    const db = getDb();
    const result = await db.select().from(notifications).where(eq(notifications.institutionId, institutionId)).limit(50);
    return Response.json({ data: result });
  } catch (error) {
    return handleApiError(error);
  }
}
