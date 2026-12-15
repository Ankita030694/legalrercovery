import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { normalizePhoneTenDigits, phoneLookupVariants } from "@/lib/funnel-config";
import { RECOVERY_TYPES, normalizeRecoveryType } from "@/lib/recoveryTypes";
import { sanitizeAttribution, withSignupEntry } from "@/lib/attribution";
import { STEP1_LEAD_SOURCE } from "@/lib/step1-lead";

/**
 * Step 1 of the sign-up form (name, phone, what to recover), saved when the visitor presses
 * "Continue", so the team can follow up with people who leave before the payment step.
 *
 * Stored in `contact_submissions` (the list at /authority/contact-submissions), one row per phone.
 * It is deliberately kept out of `pending_verification` / `pending_payment`: those feed the automated
 * WhatsApp and email retargeting, which needs an email address and a verified number.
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
    const nowIso = now.toISOString();
    const ip = (req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "")
      .split(",")[0]
      .trim()
      .slice(0, 60);

    // Someone who already paid is a client, not a lead
    const paidUser = await db
      .collection("users")
      .findOne({ phone: { $in: phoneLookupVariants(phone) }, isPaid: true }, { projection: { _id: 1 } });
    if (paidUser) {
      return NextResponse.json({ success: true });
    }

    // One address filling the list with numbers: stop saving, quietly
    if (ip) {
      const recentFromIp = await db.collection("contact_submissions").countDocuments({
        source: STEP1_LEAD_SOURCE,
        ip,
        createdAt: { $gte: new Date(now.getTime() - 60 * 60 * 1000).toISOString() },
      });
      if (recentFromIp >= MAX_PER_IP_PER_HOUR) {
        return NextResponse.json({ success: true });
      }
    }

    const attribution = withSignupEntry(
      sanitizeAttribution(body.attribution),
      body.signupEntry,
      body.signupPath
    );
    const typeLabel = RECOVERY_TYPES.find((t) => t.value === recoveryType)?.label || "Other";
    const page = attribution?.signupPath ? ` Page: ${attribution.signupPath}.` : "";

    await db.collection("contact_submissions").updateOne(
      { source: STEP1_LEAD_SOURCE, phone },
      {
        $set: {
          name,
          phone,
          email: "",
          state: "",
          serviceCategory: typeLabel,
          recoveryType,
          message: `Filled step 1 of the sign-up form (name, phone, what to recover).${page}`,
          source: STEP1_LEAD_SOURCE,
          attribution,
          userAgent: (req.headers.get("user-agent") || "").slice(0, 300),
          ip,
          // The list sorts on createdAt (an ISO string, like the other rows), so a returning visitor moves to the top
          createdAt: nowIso,
        },
        $setOnInsert: { firstSeenAt: nowIso },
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
