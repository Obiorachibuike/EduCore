export const dynamic = "force-dynamic";
import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { results } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { resultSchema, calculateGrade } from "@/lib/validations";
import { handleApiError, AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const institutionId = request.headers.get("x-institution-id");
    if (!institutionId) throw new AppError("Institution context required.", 400);
    const db = getDb();
    const result = await db.select().from(results).where(eq(results.institutionId, institutionId)).limit(100);
    return Response.json({ data: result });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const institutionId = request.headers.get("x-institution-id");
    if (!institutionId) throw new AppError("Institution context required.", 400);
    const body = await request.json();
    const data = resultSchema.parse(body);
    const { grade, remark } = calculateGrade(data.score);
    const db = getDb();
    const [result] = await db.insert(results).values({
      ...data,
      institutionId,
      grade,
      remark,
      score: String(data.score),
    }).returning();
    return Response.json({ data: result }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
