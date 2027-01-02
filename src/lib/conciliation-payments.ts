import type { Db } from "mongodb";
import { CONCILIATION_FEE_PER_PARTY, newCaseConciliation } from "./conciliation";
import { sendLegalRecoveryEmail } from "./email";
import { paymentAlert, pushToUser } from "./push";

/** pending_payment.purpose for a conciliation bought from a case page after sign-up. */
export const CONCILIATION_ADDON_PURPOSE = "conciliation_addon";

export function isConciliationAddonPayment(pending: any): boolean {
  return pending?.purpose === CONCILIATION_ADDON_PURPOSE;
}

/**
 * Adds the conciliation to the case a verified add-on payment was for. Called by both the PayU browser
 * redirect and the webhook; whichever runs first does the work, so the case, user and transaction are
 * updated once. Returns the case's database id.
 */
export async function applyConciliationAddonPayment(db: Db, pending: any, txnid: string): Promise<string | null> {
  const caseObjectId = pending.conciliationCaseId;
  if (!caseObjectId) return null;
  const now = new Date();
  const fee = Number(pending.expectedAmount) || CONCILIATION_FEE_PER_PARTY;

  const claimed = await db.collection("cases").updateOne(
    { _id: caseObjectId, conciliation: { $exists: false } },
    { $set: { conciliation: newCaseConciliation("case_page", txnid, now), updatedAt: now.toISOString() } }
  );

  if (claimed.modifiedCount === 1) {
    await db.collection("users").updateOne(
      { _id: pending.existingUserId },
      { $inc: { conciliationFeePaid: fee }, $set: { lastPaymentDate: now, updatedAt: now } }
    );
    const alreadyLogged = await db.collection("transactions").findOne({ payuTxnId: txnid });
    if (!alreadyLogged) {
      await db.collection("transactions").insertOne({
        userId: pending.existingUserId,
        phone: pending.contactPhone,
        email: pending.contactEmail,
        payuTxnId: txnid,
        amount: fee,
        conciliationFee: fee,
        purpose: CONCILIATION_ADDON_PURPOSE,
        caseRef: pending.conciliationCaseRef || null,
        status: "success",
        oppositionCount: 0,
        paymentDate: now,
        createdAt: now,
      });
    }

    if (pending.contactEmail) {
      const html = `<div style="font-family: Arial, sans-serif; font-size: 15px; color: #1f2937; line-height: 1.6; max-width: 600px;">
  <p>Dear ${pending.name || "Client"},</p>
  <p>We received your payment of <strong>₹${fee.toLocaleString("en-IN")}</strong> for the conciliation call on case <strong>${pending.conciliationCaseRef || ""}</strong>.</p>
  <p>Next step: open the case in your dashboard and pick a day and time for the call. AMA Legal Solutions will send the Conciliation Notice to the other party the day after your second notice goes out.</p>
  <p><a href="https://legalrecovery.in/user/dashboard" style="color: #DC2626; font-weight: bold;">Open my dashboard</a></p>
  <p>Legal Recovery</p>
</div>`;
      await sendLegalRecoveryEmail(pending.contactEmail, `Conciliation added to case ${pending.conciliationCaseRef || ""}`, html).catch(() => false);
    }
    await pushToUser(db, pending.existingUserId, paymentAlert);
  }

  await db.collection("pending_payment").deleteOne({ _id: pending._id });
  return String(caseObjectId);
}
