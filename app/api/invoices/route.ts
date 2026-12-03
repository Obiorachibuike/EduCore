export const dynamic = "force-dynamic";
import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { invoices } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { invoiceSchema } from "@/lib/validations";
import { handleApiError, AppError } from "@/lib/errors";
import { generateId } from "@/lib/utils";

export async function GET(request: NextRequest) {
  try {
    const institutionId = request.headers.get("x-institution-id");
    if (!institutionId) throw new AppError("Institution context required.", 400);
    const db = getDb();
    const result = await db.select().from(invoices).where(eq(invoices.institutionId, institutionId)).limit(100);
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
    const data = invoiceSchema.parse(body);
    const db = getDb();
    const { items, dueDate, ...rest } = data;
    const [invoice] = await db.insert(invoices).values({
      ...rest,
      institutionId,
      invoiceNumber: generateId("INV"),
      amount: String(data.amount),
      dueDate: dueDate ? new Date(dueDate) : undefined,
    }).returning();
    return Response.json({ data: invoice }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
