import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { students } from "@/lib/db/schema";
import { eq, ilike, or, count } from "drizzle-orm";
import { studentSchema } from "@/lib/validations";
import { handleApiError } from "@/lib/errors";
import { getRequestContext, requirePermission } from "@/lib/context";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const ctx = await getRequestContext(request);
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") ?? "";
    const page = Math.max(1, Number(searchParams.get("page") ?? "1"));
    const limit = Math.min(100, Number(searchParams.get("limit") ?? "20"));
    const offset = (page - 1) * limit;

    const db = getDb();
    const where = search
      ? or(ilike(students.firstName, `%${search}%`), ilike(students.lastName, `%${search}%`), ilike(students.admissionNumber, `%${search}%`))
      : undefined;

    const [rows, [total]] = await Promise.all([
      db.select().from(students).where(eq(students.institutionId, ctx.institutionId)).limit(limit).offset(offset),
      db.select({ value: count() }).from(students).where(eq(students.institutionId, ctx.institutionId)),
    ]);

    return Response.json({ data: rows, pagination: { page, limit, total: total.value, pages: Math.ceil(total.value / limit) } });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const ctx = await getRequestContext(request);
    requirePermission(ctx, "manage:students");
    const body = await request.json();
    const data = studentSchema.parse(body);
    const { dateOfBirth, ...rest } = data;
    const db = getDb();
    const [student] = await db.insert(students).values({
      ...rest,
      institutionId: ctx.institutionId,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
    }).returning();
    return Response.json({ data: student }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
