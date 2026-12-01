export const dynamic = "force-dynamic";
import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { students } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { studentSchema } from "@/lib/validations";
import { handleApiError, AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const institutionId = request.headers.get("x-institution-id");
    if (!institutionId) throw new AppError("Institution context required.", 400);
    const db = getDb();
    const result = await db.select().from(students).where(eq(students.institutionId, institutionId)).limit(100);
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
    const data = studentSchema.parse(body);
    const db = getDb();
    const { dateOfBirth, ...rest } = data;
    const [student] = await db.insert(students).values({
      ...rest,
      institutionId,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
    }).returning();
    return Response.json({ data: student }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
