import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { staff } from "@/lib/db/schema";
import { eq, count } from "drizzle-orm";
import { staffSchema } from "@/lib/validations";
import { handleApiError } from "@/lib/errors";
import { getRequestContext, requirePermission } from "@/lib/context";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const ctx = await getRequestContext(request);
    const db = getDb();
    const rows = await db.select().from(staff).where(eq(staff.institutionId, ctx.institutionId)).limit(100);
    return Response.json({ data: rows });
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const ctx = await getRequestContext(request);
    requirePermission(ctx, "manage:staff");
    const body = await request.json();
    const data = staffSchema.parse(body);
    const db = getDb();
    const [member] = await db.insert(staff).values({ ...data, institutionId: ctx.institutionId }).returning();
    return Response.json({ data: member }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
