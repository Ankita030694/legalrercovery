import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { inboxAlert, pushToUser } from "@/lib/push";
import { findCaseForWhatsApp, readWatiMessage } from "@/lib/wati-inbound";

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    // Validate authorization token to prevent spoofing
    const token = req.nextUrl.searchParams.get("token");
    const authHeader = req.headers.get("Authorization");
    const secureToken = process.env.ADMIN_API_KEY || "legalrecovery_admin_secure_secret_token_123";

    const isTokenValid = token === secureToken || (authHeader && authHeader === `Bearer ${secureToken}`);

    if (!isTokenValid) {
      console.warn("[WATI Webhook] Unauthorized access attempt.");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const payload = await req.json();
    console.log("[WATI Webhook] Received payload:", JSON.stringify(payload));

    const message = readWatiMessage(payload);
    if (!message) {
      console.log(`[WATI Webhook] Ignored event type: ${payload?.eventType}`);
      return NextResponse.json({ success: true, message: "Event ignored" });
    }

    const { db } = await getDbAndBucket("fs");

    const matchedCase = await findCaseForWhatsApp(db, message.phone);
    if (!matchedCase) {
      console.warn(`[WATI Webhook] No single case matched for phone suffix: ${message.phone}`);
      // Return 200 to WATI so it doesn't retry, but log it
      return NextResponse.json({ success: false, message: "No matching case found" });
    }

    console.log(`[WATI Webhook] Matched Case: ${matchedCase.caseId} for client user: ${matchedCase.userId}`);

    // Check for duplicate messages using idempotency key (WhatsApp message id)
    if (message.messageId) {
      const existing = await db.collection("notifications").findOne({
        "metadata.messageId": message.messageId
      });
      if (existing) {
        console.log(`[WATI Webhook] Duplicate webhook trigger ignored for messageId: ${message.messageId}`);
        return NextResponse.json({ success: true, message: "Duplicate event ignored" });
      }
    }

    // Insert new WhatsApp reply notification card in DB
    const notification = {
      userId: matchedCase.userId.toString(),
      caseId: matchedCase.caseId,
      caseName: matchedCase.defaulterName,
      type: "whatsapp_reply",
      title: `WhatsApp reply from ${matchedCase.defaulterName}`,
      description: message.text,
      status: "success",
      date: new Date().toISOString(),
      isRead: false,
      metadata: {
        messageId: message.messageId || `wati-${Date.now()}`,
        senderPhone: message.phone,
        senderName: message.senderName || matchedCase.defaulterName
      }
    };

    await db.collection("notifications").insertOne(notification);
    await pushToUser(db, notification.userId, inboxAlert(notification));
    console.log(`[WATI Webhook] Notification created for client dashboard. Case: ${matchedCase.caseId}`);

    return NextResponse.json({ success: true, message: "Notification successfully processed" });
  } catch (error: any) {
    console.error("[WATI Webhook] Error processing incoming payload:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
