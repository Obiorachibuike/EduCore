import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { attendanceRecords } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { attendanceSchema } from "@/lib/validations";
import { handleApiError } from "@/lib/errors";
import { getRequestContext, requirePermission } from "@/lib/context";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const ctx = await getRequestContext(request);
    const db = getDb();
    const rows = await db.select().from(attendanceRecords).where(eq(attendanceRecords.institutionId, ctx.institutionId)).limit(100);
    return Response.json({ data: rows });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const ctx = await getRequestContext(request);
    requirePermission(ctx, "manage:attendance");
    const body = await request.json();
    const data = attendanceSchema.parse(body);
    const db = getDb();
    const records = await db.insert(attendanceRecords).values(
      data.records.map((r) => ({ ...r, institutionId: ctx.institutionId, sessionId: data.sessionId, markedBy: ctx.userId }))
    ).returning();
    return Response.json({ data: records }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
