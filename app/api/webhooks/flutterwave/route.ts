import { NextRequest } from "next/server";
import { getDb } from "@/lib/db";
import { payments, webhookEvents } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { handleApiError } from "@/lib/errors";
import crypto from "crypto";

export async function POST(request: NextRequest) {
  try {
    const signature = request.headers.get("verif-hash");
    const secret = process.env.FLUTTERWAVE_SECRET_KEY;
    if (!secret || signature !== secret) {
      return Response.json({ error: "Invalid signature" }, { status: 401 });
    }

    const event = await request.json();
    const db = getDb();

    await db.insert(webhookEvents).values({
      provider: "flutterwave",
      eventId: event.data?.id?.toString() ?? crypto.randomUUID(),
      eventType: event.event,
      payload: event,
    }).onConflictDoNothing();

    if (event.event === "charge.completed" && event.data.status === "successful") {
      await db.update(payments)
        .set({ status: "paid", paidAt: new Date() })
        .where(eq(payments.providerReference, event.data.tx_ref));
    }

    return Response.json({ received: true });
  } catch (error) {
    return handleApiError(error);
  }
}
