import { NextRequest } from "next/server";
import { z } from "zod";
import { getAuth } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { institutions, memberships, subscriptions, auditLogs } from "@/lib/db/schema";
import { handleApiError, AppError } from "@/lib/errors";

export const dynamic = "force-dynamic";

const onboardingSchema = z.object({
  institutionName: z.string().min(2).max(200),
  institutionType: z.enum(["primary", "secondary", "university", "college", "polytechnic", "vocational"]),
  email: z.string().email(),
  phone: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({ headers: request.headers });
    if (!session?.user) throw new AppError("Authentication required.", 401, "UNAUTHENTICATED");

    const body = await request.json();
    const data = onboardingSchema.parse(body);
    const db = getDb();

    const code = data.institutionName
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, "")
      .substring(0, 8) + "-" + Math.random().toString(36).substring(2, 6).toUpperCase();

    const [institution] = await db
      .insert(institutions)
      .values({ name: data.institutionName, type: data.institutionType, email: data.email, phone: data.phone, code })
      .returning();

    await db.insert(memberships).values({
      userId: session.user.id,
      institutionId: institution.id,
      role: "institution_admin",
      isDefault: true,
    });

    await db.insert(subscriptions).values({
      institutionId: institution.id,
      plan: "trial",
      status: "trial",
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    });

    await db.insert(auditLogs).values({
      institutionId: institution.id,
      userId: session.user.id,
      action: "institution.created",
      entityType: "institution",
      entityId: institution.id,
    });

    return Response.json({ data: { institution } }, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
