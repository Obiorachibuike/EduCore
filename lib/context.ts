import { NextRequest } from "next/server";
import { headers } from "next/headers";
import { getAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { memberships } from "@/lib/db/schema";
import { and, eq } from "drizzle-orm";
import { AppError } from "@/lib/errors";
import type { Role, Permission } from "@/lib/auth/rbac";
import { getPermissions } from "@/lib/auth/rbac";

export interface RequestContext {
  userId: string;
  email: string;
  name: string;
  institutionId: string;
  role: Role;
  permissions: Permission[];
}

/**
 * Resolves the authenticated session + tenant context for an API request.
 * Tenant ID comes ONLY from the user's verified membership — never trusted from the client body.
 */
export async function getRequestContext(request: NextRequest): Promise<RequestContext> {
  const auth = getAuth();
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) throw new AppError("Authentication required.", 401, "UNAUTHENTICATED");

  const institutionId = request.headers.get("x-institution-id");
  if (!institutionId) throw new AppError("Institution context required.", 400, "TENANT_REQUIRED");

  const db = getDb();
  const [membership] = await db
    .select()
    .from(memberships)
    .where(and(eq(memberships.userId, session.user.id), eq(memberships.institutionId, institutionId)))
    .limit(1);

  if (!membership) throw new AppError("You are not a member of this institution.", 403, "TENANT_ACCESS_DENIED");

  const role = membership.role as Role;
  const permissions = [...getPermissions(role), ...((membership.permissions as Permission[]) ?? [])];

  return {
    userId: session.user.id,
    email: session.user.email,
    name: session.user.name,
    institutionId,
    role,
    permissions,
  };
}

export function requirePermission(ctx: RequestContext, permission: Permission): void {
  if (!ctx.permissions.includes(permission)) {
    throw new AppError("Insufficient permissions.", 403, "FORBIDDEN", { required: permission });
  }
}
