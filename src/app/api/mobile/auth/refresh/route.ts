import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import {
  buildMobileAuthPayload,
  extractBearerToken,
  verifyMobileBearerToken,
} from "@/lib/mobile-auth";

export const dynamic = "force-dynamic";

/**
 * POST /api/mobile/auth/refresh (Protected — Mobile App v1 Endpoint #6c)
 *
 * Called on app boot when the stored Bearer token is more than 24 hours old.
 * Verifies the existing token and returns a fresh 30-day Bearer token.
 */
export async function POST(req: NextRequest) {
  try {
    const rawToken = extractBearerToken(req);
    const verified = verifyMobileBearerToken(rawToken);

    if (!verified) {
      return NextResponse.json(
        {
          error: "Your session has expired. Please log in again.",
          code: "UNAUTHORIZED",
        },
        { status: 401 }
      );
    }

    let userObjectId: ObjectId;
    try {
      userObjectId = new ObjectId(verified.sub);
    } catch {
      return NextResponse.json(
        {
          error: "Your session has expired. Please log in again.",
          code: "UNAUTHORIZED",
        },
        { status: 401 }
      );
    }

    const { db } = await getDbAndBucket("fs");
    const user = await db.collection("users").findOne({ _id: userObjectId });

    if (!user) {
      return NextResponse.json(
        {
          error: "Your session has expired. Please log in again.",
          code: "UNAUTHORIZED",
        },
        { status: 401 }
      );
    }

    await db.collection("users").updateOne(
      { _id: user._id },
      { $set: { lastLoginAt: new Date(), updatedAt: new Date() } }
    );

    const authPayload = await buildMobileAuthPayload(db, user);
    return NextResponse.json(authPayload, { status: 200 });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to refresh your session right now. Please try again.",
        code: "SERVER_ERROR",
      },
      { status: 500 }
    );
  }
}
