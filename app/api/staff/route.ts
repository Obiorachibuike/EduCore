export const dynamic = "force-dynamic";
import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { staff } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { staffSchema } from "@/lib/validations";
import { handleApiError, AppError } from "@/lib/errors";

export async function GET(request: NextRequest) {
  try {
    const institutionId = request.headers.get("x-institution-id");
    if (!institutionId) throw new AppError("Institution context required.", 400);
    const db = getDb();
    const result = await db.select().from(staff).where(eq(staff.institutionId, institutionId)).limit(100);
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
    const data = staffSchema.parse(body);
    const db = getDb();
    const [member] = await db.insert(staff).values({ ...data, institutionId }).returning();
    return Response.json({ data: member }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
