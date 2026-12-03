import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { results } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { resultSchema, calculateGrade } from "@/lib/validations";
import { handleApiError } from "@/lib/errors";
import { getRequestContext, requirePermission } from "@/lib/context";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const ctx = await getRequestContext(request);
    const db = getDb();
    const rows = await db.select().from(results).where(eq(results.institutionId, ctx.institutionId)).limit(100);
    return Response.json({ data: rows });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const ctx = await getRequestContext(request);
    requirePermission(ctx, "manage:results");
    const body = await request.json();
    const data = resultSchema.parse(body);
    const { grade, remark } = calculateGrade(data.score);
    const db = getDb();
    const [result] = await db.insert(results).values({
      ...data,
      institutionId: ctx.institutionId,
      grade,
      remark,
      score: String(data.score),
    }).returning();
    return Response.json({ data: result }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
