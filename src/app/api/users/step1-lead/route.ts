import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { normalizePhoneTenDigits, phoneLookupVariants } from "@/lib/funnel-config";
import { normalizeRecoveryType } from "@/lib/recoveryTypes";
import { sanitizeAttribution, withSignupEntry } from "@/lib/attribution";
import { STEP1_LEADS } from "@/lib/step1-lead";

/**
 * Saves step 1 of the sign-up form (name, phone, what to recover) when the visitor presses
 * "Continue", so the team can follow up with people who leave before entering an email.
 * One row per phone, listed on the Conversion Funnel page. See lib/step1-lead.ts.
 *
 * The form never waits for this call, so every outcome answers 200 except malformed input.
 */

const INDIAN_MOBILE = /^[6-9]\d{9}$/;
const MAX_PER_IP_PER_HOUR = 20;

function cleanName(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[^\p{L}\p{M}\s.'-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const name = cleanName(body.name);
    const phone = normalizePhoneTenDigits(typeof body.phone === "string" ? body.phone : "");
    const recoveryType = normalizeRecoveryType(body.recoveryType);

    if (!name || !INDIAN_MOBILE.test(phone) || !recoveryType) {
      return NextResponse.json({ error: "Invalid details." }, { status: 400 });
    }

    const { db } = await getDbAndBucket("fs");
    const now = new Date();
    const ip = (req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "")
      .split(",")[0]
      .trim()
      .slice(0, 60);

    // Already a client, or already in the funnel table from an earlier attempt: nothing to add
    const byPhone = { phone: { $in: phoneLookupVariants(phone) } };
    const onlyId = { projection: { _id: 1 } };
    const [paidUser, pendingOtp, pendingPayment] = await Promise.all([
      db.collection("users").findOne({ ...byPhone, isPaid: true }, onlyId),
      db.collection("pending_verification").findOne(byPhone, onlyId),
      db.collection("pending_payment").findOne(byPhone, onlyId),
    ]);
    if (paidUser || pendingOtp || pendingPayment) {
      return NextResponse.json({ success: true });
    }

    // One address filling the list with numbers: stop saving, quietly
    if (ip) {
      const recentFromIp = await db.collection(STEP1_LEADS).countDocuments({
        ip,
        lastSeenAt: { $gte: new Date(now.getTime() - 60 * 60 * 1000) },
      });
      if (recentFromIp >= MAX_PER_IP_PER_HOUR) {
        return NextResponse.json({ success: true });
      }
    }

    await db.collection(STEP1_LEADS).updateOne(
      { phone },
      {
        $set: {
          name,
          phone,
          recoveryType,
          attribution: withSignupEntry(sanitizeAttribution(body.attribution), body.signupEntry, body.signupPath),
          userAgent: (req.headers.get("user-agent") || "").slice(0, 300),
          ip,
          lastSeenAt: now,
        },
        $setOnInsert: { createdAt: now },
        // Someone who comes back after the team marked them done is worth another look
        $unset: { doneAt: "", doneBy: "" },
      },
      { upsert: true }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Step 1 lead: save failed", error);
    // Never surface a failure to the form: the visitor is already on step 2
    return NextResponse.json({ success: false });
  }
}
