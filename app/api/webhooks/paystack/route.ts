import { NextRequest } from "next/server";
import crypto from "crypto";
import { getDb } from "@/lib/db";
import { payments, webhookEvents } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { handleApiError } from "@/lib/errors";

export async function POST(request: NextRequest) {
  try {
    const signature = request.headers.get("x-paystack-signature");
    const body = await request.text();
    const secret = process.env.PAYSTACK_SECRET_KEY;
    if (!secret) throw new Error("PAYSTACK_SECRET_KEY not configured");

    const hash = crypto.createHmac("sha512", secret).update(body).digest("hex");
    if (hash !== signature) {
      return Response.json({ error: "Invalid signature" }, { status: 401 });
    }

    const event = JSON.parse(body);
    const db = getDb();

    await db.insert(webhookEvents).values({
      provider: "paystack",
      eventId: event.data?.id?.toString() ?? crypto.randomUUID(),
      eventType: event.event,
      payload: event,
    }).onConflictDoNothing();

    if (event.event === "charge.success") {
      await db.update(payments)
        .set({ status: "paid", paidAt: new Date() })
        .where(eq(payments.providerReference, event.data.reference));
    }

    return Response.json({ received: true });
  } catch (error) {
    return handleApiError(error);
  }
}
