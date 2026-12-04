import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { students, staff, invoices, attendanceRecords } from "@/lib/db/schema";
import { and, eq, count } from "drizzle-orm";
import { handleApiError } from "@/lib/errors";
import { getRequestContext } from "@/lib/context";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const ctx = await getRequestContext(request);
    const db = getDb();

    const [[studentCount], [staffCount], [pendingInvoices], [attendanceCount]] = await Promise.all([
      db.select({ value: count() }).from(students).where(and(eq(students.institutionId, ctx.institutionId), eq(students.status, "active"))),
      db.select({ value: count() }).from(staff).where(and(eq(staff.institutionId, ctx.institutionId), eq(staff.status, "active"))),
      db.select({ value: count() }).from(invoices).where(and(eq(invoices.institutionId, ctx.institutionId), eq(invoices.status, "pending"))),
      db.select({ value: count() }).from(attendanceRecords).where(eq(attendanceRecords.institutionId, ctx.institutionId)),
    ]);

    return Response.json({
      data: {
        students: studentCount.value,
        staff: staffCount.value,
        pendingInvoices: pendingInvoices.value,
        attendanceRecords: attendanceCount.value,
      },
    });
  } catch (error) {
    return handleApiError(error);
  }
}
