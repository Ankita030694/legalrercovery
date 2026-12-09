import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getDbAndBucket } from "@/lib/mongodb";
import { buildPayUForm } from "@/lib/payu";
import { loadOwnCase } from "@/lib/conciliation-access";
import { CONCILIATION_FEE_PER_PARTY, canAddConciliation } from "@/lib/conciliation";
import { CONCILIATION_ADDON_PURPOSE } from "@/lib/conciliation-payments";

export const dynamic = "force-dynamic";

/**
 * POST /api/conciliation/checkout { caseId }
 * Starts a PayU payment for the conciliation add-on on one case. The PayU redirect and webhook add it
 * to the case once the payment is verified.
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { db } = await getDbAndBucket("fs");
    const access = await loadOwnCase(req, db, body?.caseId);
    if ("error" in access) return NextResponse.json({ error: access.error }, { status: access.status });

    const { caseDoc } = access;
    if (!canAddConciliation(caseDoc)) {
      return NextResponse.json(
        { error: caseDoc.conciliation ? "This case already has conciliation." : "Conciliation can only be added before the second notice goes out." },
        { status: 409 }
      );
    }

    const user = await db.collection("users").findOne({ _id: new ObjectId(String(caseDoc.userId)) });
    if (!user) return NextResponse.json({ error: "User profile not found." }, { status: 404 });

    const now = new Date();
    // Contact details are stored under their own names: sign-up flows match pending_payment records by
    // phone and email, and must never pick up (or overwrite) this purchase.
    const pending = await db.collection("pending_payment").insertOne({
      purpose: CONCILIATION_ADDON_PURPOSE,
      conciliationCaseId: caseDoc._id,
      conciliationCaseRef: caseDoc.caseId,
      name: user.name,
      contactEmail: user.email,
      contactPhone: user.phone,
      existingUserId: user._id,
      isReturningUser: true,
      verified: true,
      expectedAmount: CONCILIATION_FEE_PER_PARTY,
      createdAt: now,
      updatedAt: now,
    });

    const form = buildPayUForm({
      name: user.name || "Client",
      email: user.email || "client@legalrecovery.in",
      phone: user.phone || "",
      paymentPendingId: pending.insertedId.toString(),
      totalAmount: CONCILIATION_FEE_PER_PARTY,
      origin: req.nextUrl.origin,
    });
    await db.collection("pending_payment").updateOne({ _id: pending.insertedId }, { $set: { txnid: form.txnid } });

    const response = NextResponse.json({ success: true, action: form.action, fields: form.fields });
    response.cookies.set("pending_checkout_id", pending.insertedId.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });
    return response;
  } catch (error) {
    console.error("Conciliation checkout error:", error);
    return NextResponse.json({ error: "Could not start the payment. Please try again." }, { status: 500 });
  }
}
