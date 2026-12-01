import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { memberships, users } from "@/lib/db/schema";
import { and, eq } from "drizzle-orm";
import { AppError } from "@/lib/errors";

export type Role =
  | "super_admin"
  | "institution_admin"
  | "teacher"
  | "student"
  | "parent"
  | "accountant"
  | "librarian"
  | "hostel_manager"
  | "transport_manager"
  | "hr";

export type Permission =
  | "manage:institutions"
  | "manage:users"
  | "manage:students"
  | "manage:staff"
  | "manage:attendance"
  | "manage:results"
  | "manage:finance"
  | "manage:payroll"
  | "manage:library"
  | "manage:hostel"
  | "manage:transport"
  | "manage:lms"
  | "view:reports"
  | "manage:settings";

const rolePermissions: Record<Role, Permission[]> = {
  super_admin: [
    "manage:institutions",
    "manage:users",
    "manage:students",
    "manage:staff",
    "manage:attendance",
    "manage:results",
    "manage:finance",
    "manage:payroll",
    "manage:library",
    "manage:hostel",
    "manage:transport",
    "manage:lms",
    "view:reports",
    "manage:settings",
  ],
  institution_admin: [
    "manage:users",
    "manage:students",
    "manage:staff",
    "manage:attendance",
    "manage:results",
    "manage:finance",
    "manage:payroll",
    "manage:library",
    "manage:hostel",
    "manage:transport",
    "manage:lms",
    "view:reports",
    "manage:settings",
  ],
  teacher: ["manage:attendance", "manage:results", "manage:lms"],
  student: [],
  parent: [],
  accountant: ["manage:finance", "manage:payroll", "view:reports"],
  librarian: ["manage:library"],
  hostel_manager: ["manage:hostel"],
  transport_manager: ["manage:transport"],
  hr: ["manage:staff", "manage:payroll", "view:reports"],
};

export function getPermissions(role: Role): Permission[] {
  return rolePermissions[role] ?? [];
}

export function hasPermission(role: Role, permission: Permission): boolean {
  return getPermissions(role).includes(permission);
}

export interface SessionUser {
  id: string;
  email: string;
  name: string;
  role: Role;
  institutionId: string | null;
  permissions: Permission[];
}

export async function getSessionUser(request: NextRequest): Promise<SessionUser | null> {
  const userId = request.cookies.get("educore_session")?.value;
  if (!userId) return null;

  const database = getDb();
  const [user] = await database.select().from(users).where(eq(users.id, userId)).limit(1);
  if (!user || !user.isActive) return null;

  const institutionId = request.headers.get("x-institution-id") ?? null;
  let permissions: Permission[] = [];

  if (institutionId) {
    const [membership] = await database
      .select()
      .from(memberships)
      .where(and(eq(memberships.userId, userId), eq(memberships.institutionId, institutionId)))
      .limit(1);
    if (!membership) return null;
    permissions = [...getPermissions(membership.role as Role), ...(membership.permissions as Permission[])];
  } else {
    permissions = getPermissions(user.role as Role);
  }

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role as Role,
    institutionId,
    permissions,
  };
}

export function requirePermission(user: SessionUser | null, permission: Permission): void {
  if (!user) throw new AppError("Authentication required.", 401);
  if (!user.permissions.includes(permission)) {
    throw new AppError("Insufficient permissions.", 403);
  }
}

export function requireTenant(user: SessionUser | null, institutionId: string): void {
  if (!user) throw new AppError("Authentication required.", 401);
  if (user.institutionId !== institutionId) {
    throw new AppError("Tenant access denied.", 403);
  }
}
