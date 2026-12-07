import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { buildMobileAuthPayload } from "@/lib/mobile-auth";

export const dynamic = "force-dynamic";

/**
 * POST /api/mobile/auth/exchange (Public — Mobile App v1 Endpoint #6b)
 *
 * Consumes a single-use `autoLoginToken` (from PayU post-payment redirect or
 * returning-user signup verification) and exchanges it for a 30-day Bearer token.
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

    const autoLoginToken = String(body?.autoLoginToken || "").trim();
    if (!autoLoginToken || autoLoginToken.length < 16) {
      return NextResponse.json(
        {
          error: "Invalid login token. Please log in with your mobile number.",
          code: "BAD_REQUEST",
        },
        { status: 400 }
      );
    }

    const { db } = await getDbAndBucket("fs");
    const now = new Date();

    // Atomically find and invalidate the single-use token to prevent replay races.
    const user = await db.collection("users").findOneAndUpdate(
      {
        autoLoginToken,
        autoLoginTokenExpires: { $gt: now },
      },
      {
        $unset: {
          autoLoginToken: "",
          autoLoginTokenExpires: "",
        },
        $set: {
          lastLoginAt: now,
          updatedAt: now,
        },
      },
      { returnDocument: "before" }
    );

    if (!user) {
      return NextResponse.json(
        {
          error:
            "Your login link has expired. Please log in with your mobile number.",
          code: "UNAUTHORIZED",
        },
        { status: 401 }
      );
    }

    const authPayload = await buildMobileAuthPayload(db, user);
    return NextResponse.json(authPayload, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to complete sign-in right now. Please try again.",
        code: "SERVER_ERROR",
      },
      { status: 500 }
    );
  }
}
