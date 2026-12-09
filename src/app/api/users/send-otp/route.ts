import { NextRequest, NextResponse, after } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { sendOtpEmail } from "@/lib/email";
import { sendWatiOtp } from "@/lib/wati";
import {
  calculateFunnelPricing,
  generateResumeToken,
  getFunnelSettings,
  normalizePhoneTenDigits,
  resolveEffectiveDiscount,
} from "@/lib/funnel-config";
import crypto from "crypto";
import { normalizeRecoveryType } from "@/lib/recoveryTypes";
import { preferAttribution, sanitizeAttribution, withSignupEntry } from "@/lib/attribution";
import { getMetaRequestContext, sendMetaServerEvent } from "@/lib/metaCapi";

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, state, oppositionCount, recoveryType: rawRecoveryType, physicalDispatch, conciliation, attribution: rawAttribution, signupEntry, signupPath } = await req.json();
    const recoveryType = normalizeRecoveryType(rawRecoveryType);

    if (!name || !email || !phone || !state) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 });
    }

    // Validate phone number format (11 digits if starting with 0, otherwise 10 digits)
    const phoneRegex = /^(0\d{10}|[1-9]\d{9})$/;
    if (!phoneRegex.test(phone)) {
      return NextResponse.json({ error: "Phone number must be 10 digits (or 11 digits if starting with 0)" }, { status: 400 });
    }

    const { db } = await getDbAndBucket("fs");
    const cleanPhone = normalizePhoneTenDigits(phone);

    // Rate-limiting check: block requests if last OTP was sent less than 60 seconds ago
    const [existingVerification, existingPayment] = await Promise.all([
      db.collection("pending_verification").findOne({ $or: [{ phone }, { phone: cleanPhone }] }),
      db.collection("pending_payment").findOne({ $or: [{ phone }, { phone: cleanPhone }] }),
    ]);

    const lastOtpTimestamp = existingVerification?.lastOtpSentAt || existingVerification?.createdAt;
    if (lastOtpTimestamp) {
      const timeElapsed = Date.now() - new Date(lastOtpTimestamp).getTime();
      const COOLDOWN_MS = 60 * 1000; // 60 seconds cooldown
      
      if (timeElapsed < COOLDOWN_MS) {
        const secondsRemaining = Math.ceil((COOLDOWN_MS - timeElapsed) / 1000);
        return NextResponse.json(
          { error: `Please wait ${secondsRemaining} seconds before requesting another verification code.` },
          { status: 429 }
        );
      }
    }

    // Generate a secure 6-digit OTP
    const otp = crypto.randomInt(100000, 1000000).toString();
    const now = new Date();

    // Preserve any existing funnel state if the user re-submits with the same phone number
    const priorSource = existingPayment || existingVerification;
    const resumeToken = existingVerification?.resumeToken || existingPayment?.resumeToken || generateResumeToken();
    const funnelStartedAt =
      existingVerification?.funnelStartedAt ||
      existingPayment?.funnelStartedAt ||
      existingVerification?.createdAt ||
      existingPayment?.createdAt ||
      now;
    const discountPercent = Math.max(
      Number(existingVerification?.discountPercent) || 0,
      Number(existingPayment?.discountPercent) || 0
    );
    const discountUnlockedAt = existingVerification?.discountUnlockedAt || existingPayment?.discountUnlockedAt || null;
    const discountExpiresAt = existingVerification?.discountExpiresAt || existingPayment?.discountExpiresAt || null;
    const retargeting = existingVerification?.retargeting || existingPayment?.retargeting || {
      currentWave: 0,
      waves: {},
    };
    const clickCount = Math.max(
      Number(existingVerification?.clickCount) || 0,
      Number(existingPayment?.clickCount) || 0
    );
    const linkClickedAt = existingVerification?.linkClickedAt || existingPayment?.linkClickedAt || null;

    // Save details and OTP in the 'pending_verification' collection (with 10-minute expiry)
    const pendingUser = {
      name,
      email,
      phone,
      state,
      // Primary "what do you wish to recover" head (lead-level; each case stores its own)
      recoveryType: recoveryType || priorSource?.recoveryType || null,
      attribution: withSignupEntry(
        preferAttribution(priorSource?.attribution, sanitizeAttribution(rawAttribution)),
        signupEntry,
        signupPath
      ),
      otp,
      otpExpires: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes validation window
      otpExpired: false,
      otpLocked: false,
      failedAttempts: 0,
      oppositionCount: oppositionCount ? Number(oppositionCount) : 1,
      physicalDispatch: physicalDispatch === true,
      conciliation: conciliation === true,
      verified: false,
      resumeToken,
      funnelStartedAt,
      discountPercent,
      discountUnlockedAt,
      discountExpiresAt,
      retargeting,
      clickCount,
      linkClickedAt,
      createdAt: priorSource?.createdAt ? new Date(priorSource.createdAt) : now,
      lastOtpSentAt: now,
      updatedAt: now,
    };

    // Upsert by phone number so that if they submit multiple times or request a resend, we update the existing record
    await db.collection("pending_verification").updateOne(
      { phone: existingVerification?.phone || phone },
      { $set: pendingUser },
      { upsert: true }
    );

    // Retrieve the document to get the pendingId (_id)
    const record = await db.collection("pending_verification").findOne({ phone: existingVerification?.phone || phone });
    if (!record) {
      return NextResponse.json({ error: "Failed to initialize verification" }, { status: 500 });
    }

    const pendingId = record._id.toString();

    // Quote the amount checkout will charge: unlocked discount plus any Speed Post fee
    const funnelSettings = await getFunnelSettings(db);
    const { effectiveDiscountPercent } = resolveEffectiveDiscount(record, funnelSettings);
    const { totalPayable } = calculateFunnelPricing(
      record.oppositionCount,
      effectiveDiscountPercent,
      funnelSettings.basePricePerOpposition,
      record.physicalDispatch === true,
      record.conciliation === true
    );

    // Send the OTP via Zoho Mail and WATI WhatsApp in parallel
    const [emailSent, watiSent] = await Promise.all([
      sendOtpEmail(email, otp, name, totalPayable),
      sendWatiOtp(phone, otp)
    ]);

    if (!emailSent && !watiSent) {
      // Nothing was sent, so clear the cooldown: otherwise the client's automatic retry (and the
      // user's own retry) is refused with "Please wait 59 seconds" instead of trying again.
      await db.collection("pending_verification").updateOne({ _id: record._id }, { $unset: { lastOtpSentAt: "" } });
      return NextResponse.json(
        { error: "Failed to send verification OTP. Please check your credentials and try again." },
        { status: 500 }
      );
    }

    // Meta Lead fires once per phone number. Meta only merges a browser + server pair with the same
    // event_id; repeats (Resend OTP, re-submitting the form, a recreated OTP record) would count again.
    // Anyone already in pending_payment verified an OTP before and was counted then.
    // The OTP is already on its way, so a failure here must not turn into a 500: the client would
    // retry, hit the 60-second cooldown and leave the user stuck without a pendingId.
    let trackLead = false;
    try {
      const leadMark = await db.collection("meta_lead_events").updateOne(
        { phone: cleanPhone },
        { $setOnInsert: { phone: cleanPhone, eventId: `lead_${pendingId}`, createdAt: now } },
        { upsert: true }
      );
      trackLead = leadMark.upsertedCount === 1 && !existingPayment;
    } catch (leadError) {
      console.error("Send OTP: meta_lead_events upsert failed", leadError);
    }

    if (trackLead) {
      // Meta Conversions API: server-side copy of the browser pixel's Lead (same event_id, so Meta counts it once)
      const metaContext = getMetaRequestContext(req, pendingUser.attribution);
      after(() =>
        sendMetaServerEvent({
          eventName: "Lead",
          eventId: `lead_${pendingId}`,
          context: metaContext,
          user: { email, phone, firstName: name },
          customData: {
            value: record.oppositionCount * funnelSettings.basePricePerOpposition,
            currency: "INR",
            content_name: "Legal Recovery Notice",
            ...(pendingUser.recoveryType ? { content_category: pendingUser.recoveryType } : {}),
          },
        })
      );
    }

    return NextResponse.json({ pendingId, trackLead, message: "OTP sent successfully" }, { status: 200 });

  } catch (error) {
    console.error("Send OTP Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
