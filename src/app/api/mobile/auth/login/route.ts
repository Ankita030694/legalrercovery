import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { normalizePhoneTenDigits } from "@/lib/funnel-config";
import { buildMobileAuthPayload } from "@/lib/mobile-auth";

export const dynamic = "force-dynamic";

const MAX_OTP_ATTEMPTS = 5;

/**
 * POST /api/mobile/auth/login (Public — Mobile App v1 Endpoint #6a)
 *
 * Verifies a 10-digit Indian mobile number + 6-digit OTP issued by
 * `POST /api/auth/send-login-otp` and returns a 30-day mobile Bearer token.
 * Never logs OTPs, Bearer tokens, phones, or emails.
 */
export async function POST(req: NextRequest) {
  try {
    let body: any;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request body.", code: "BAD_REQUEST" },
        { status: 400 }
      );
    }

    const cleanPhone = normalizePhoneTenDigits(String(body?.phone || ""));
    const inputOtp = String(body?.otp || "").trim();

    if (!/^[1-9]\d{9}$/.test(cleanPhone)) {
      return NextResponse.json(
        {
          error: "Please enter a valid 10-digit mobile number.",
          code: "BAD_REQUEST",
        },
        { status: 400 }
      );
    }

    if (!/^\d{6}$/.test(inputOtp)) {
      return NextResponse.json(
        { error: "Enter all 6 digits of your code.", code: "INVALID_OTP" },
        { status: 400 }
      );
    }

    const { db } = await getDbAndBucket("fs");
    const user = await db.collection("users").findOne({ phone: cleanPhone });

    if (!user) {
      return NextResponse.json(
        {
          error:
            "No paid account was found for this mobile number. Please sign up first.",
          code: "NOT_REGISTERED",
        },
        { status: 404 }
      );
    }

    if (!user.loginOtp || !user.loginOtpExpires) {
      return NextResponse.json(
        {
          error: "This code has expired. Tap Resend code to get a new code.",
          code: "OTP_EXPIRED",
          expired: true,
        },
        { status: 400 }
      );
    }

    if (new Date() >= new Date(user.loginOtpExpires)) {
      return NextResponse.json(
        {
          error: "This code has expired. Tap Resend code to get a new code.",
          code: "OTP_EXPIRED",
          expired: true,
        },
        { status: 400 }
      );
    }

    // Track failed attempts scoped strictly to the current OTP's creation time,
    // so requesting a new OTP via /api/auth/send-login-otp resets attempts cleanly.
    const otpCreatedMs = user.loginOtpCreatedAt
      ? new Date(user.loginOtpCreatedAt).getTime()
      : 0;
    const trackedCreatedMs = user.mobileOtpAttemptedCreatedAt
      ? new Date(user.mobileOtpAttemptedCreatedAt).getTime()
      : -1;
    const priorFailures =
      otpCreatedMs > 0 && trackedCreatedMs === otpCreatedMs
        ? Number(user.mobileOtpFailedAttempts) || 0
        : 0;

    if (priorFailures >= MAX_OTP_ATTEMPTS) {
      return NextResponse.json(
        {
          error: "Too many wrong attempts. Tap Resend code to get a new code.",
          code: "OTP_LOCKED",
          locked: true,
          attemptsLeft: 0,
        },
        { status: 400 }
      );
    }

    const storedOtp = String(user.loginOtp);
    const otpMatches =
      storedOtp.length === 6 &&
      inputOtp.length === 6 &&
      crypto.timingSafeEqual(Buffer.from(storedOtp), Buffer.from(inputOtp));

    if (!otpMatches) {
      const nextFailures = priorFailures + 1;
      const attemptsLeft = Math.max(0, MAX_OTP_ATTEMPTS - nextFailures);
      const isLocked = attemptsLeft <= 0;

      await db.collection("users").updateOne(
        { _id: user._id },
        {
          $set: {
            mobileOtpFailedAttempts: nextFailures,
            mobileOtpAttemptedCreatedAt: user.loginOtpCreatedAt
              ? new Date(user.loginOtpCreatedAt)
              : new Date(),
            updatedAt: new Date(),
          },
          ...(isLocked ? { $unset: { loginOtp: "", loginOtpExpires: "" } } : {}),
        }
      );

      if (isLocked) {
        return NextResponse.json(
          {
            error:
              "Too many wrong attempts. Tap Resend code to get a new code.",
            code: "OTP_LOCKED",
            locked: true,
            attemptsLeft: 0,
          },
          { status: 400 }
        );
      }

      const word = attemptsLeft === 1 ? "attempt" : "attempts";
      return NextResponse.json(
        {
          error: `That code is not right. ${attemptsLeft} ${word} left.`,
          code: "INVALID_OTP",
          locked: false,
          attemptsLeft,
        },
        { status: 400 }
      );
    }

    // Atomically clear the OTP so the same code cannot be replayed twice.
    const consumed = await db.collection("users").updateOne(
      { _id: user._id, loginOtp: storedOtp },
      {
        $unset: {
          loginOtp: "",
          loginOtpExpires: "",
          mobileOtpFailedAttempts: "",
          mobileOtpAttemptedCreatedAt: "",
        },
        $set: {
          lastLoginAt: new Date(),
          updatedAt: new Date(),
        },
      }
    );

    if (consumed.modifiedCount === 0) {
      return NextResponse.json(
        {
          error: "This code has already been used. Tap Resend code for a new one.",
          code: "OTP_EXPIRED",
          expired: true,
        },
        { status: 400 }
      );
    }

    const authPayload = await buildMobileAuthPayload(db, user);
    return NextResponse.json(authPayload, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Unable to complete login right now. Please try again.", code: "SERVER_ERROR" },
      { status: 500 }
    );
  }
}
