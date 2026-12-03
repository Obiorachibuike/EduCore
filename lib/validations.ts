import { z } from "zod";

export const studentSchema = z.object({
  admissionNumber: z.string().min(1).max(50),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  dateOfBirth: z.string().optional(),
  gender: z.enum(["male", "female", "other"]).optional(),
  bloodGroup: z.string().optional(),
  address: z.string().optional(),
  classId: z.string().uuid().optional(),
});

export const staffSchema = z.object({
  employeeNumber: z.string().min(1).max(50),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  email: z.string().email(),
  phone: z.string().optional(),
  department: z.string().optional(),
  designation: z.string().optional(),
  salary: z.string().optional(),
});

export const invoiceSchema = z.object({
  studentId: z.string().uuid(),
  amount: z.number().positive(),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  items: z.array(z.object({
    description: z.string(),
    quantity: z.number().int().positive(),
    unitPrice: z.number().positive(),
  })).optional(),
});

export const resultSchema = z.object({
  studentId: z.string().uuid(),
  courseId: z.string().uuid().optional(),
  assessmentId: z.string().uuid().optional(),
  score: z.number().min(0).max(100),
  grade: z.string().optional(),
  remark: z.string().optional(),
});

export const attendanceSchema = z.object({
  sessionId: z.string().uuid(),
  records: z.array(z.object({
    studentId: z.string().uuid(),
    status: z.enum(["present", "absent", "late", "excused"]),
  })),
});

export function calculateGrade(score: number): { grade: string; remark: string } {
  if (score >= 70) return { grade: "A", remark: "Excellent" };
  if (score >= 60) return { grade: "B", remark: "Very Good" };
  if (score >= 50) return { grade: "C", remark: "Good" };
  if (score >= 45) return { grade: "D", remark: "Fair" };
  if (score >= 40) return { grade: "E", remark: "Pass" };
  return { grade: "F", remark: "Fail" };
}

export function calculateGPA(results: { score: number; credits: number }[]): number {
  if (results.length === 0) return 0;
  const totalPoints = results.reduce((sum, r) => {
    const point = r.score >= 70 ? 5 : r.score >= 60 ? 4 : r.score >= 50 ? 3 : r.score >= 45 ? 2 : r.score >= 40 ? 1 : 0;
    return sum + point * r.credits;
  }, 0);
  const totalCredits = results.reduce((sum, r) => sum + r.credits, 0);
  return totalCredits > 0 ? Math.round((totalPoints / totalCredits) * 100) / 100 : 0;
}
