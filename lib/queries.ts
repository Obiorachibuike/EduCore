import { eq, and, desc, count } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { students, staff, invoices, payments, attendanceRecords } from "@/lib/db/schema";

export async function getDashboardStats(institutionId: string) {
  const db = getDb();
  const [[studentCount], [staffCount], [pendingInvoices], [todayAttendance]] = await Promise.all([
    db.select({ value: count() }).from(students).where(and(eq(students.institutionId, institutionId), eq(students.status, "active"))),
    db.select({ value: count() }).from(staff).where(and(eq(staff.institutionId, institutionId), eq(staff.status, "active"))),
    db.select({ value: count() }).from(invoices).where(and(eq(invoices.institutionId, institutionId), eq(invoices.status, "pending"))),
    db.select({ value: count() }).from(attendanceRecords).where(eq(attendanceRecords.institutionId, institutionId)),
  ]);

  const recentPayments = await db
    .select()
    .from(payments)
    .where(eq(payments.institutionId, institutionId))
    .orderBy(desc(payments.createdAt))
    .limit(5);

  return {
    students: studentCount.value,
    staff: staffCount.value,
    pendingInvoices: pendingInvoices.value,
    attendanceRecords: todayAttendance.value,
    recentPayments,
  };
}
