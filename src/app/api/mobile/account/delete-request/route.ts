import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { getApiSession } from "@/lib/mobile-auth";

export const dynamic = "force-dynamic";

/**
 * POST /api/mobile/account/delete-request (Protected — Mobile App v1 Endpoint #17)
 *
 * Mandatory for Apple App Store & Google Play Store account deletion compliance.
 * Records a pending deletion request in `account_deletion_requests` without
 * auto-deleting live user accounts or active legal cases.
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getApiSession(req);
    const userId = (session?.user as any)?.id as string | undefined;

    if (!session || !userId) {
      return NextResponse.json(
        {
          error: "Unauthorized. Please log in first.",
          code: "UNAUTHORIZED",
        },
        { status: 401 }
      );
    }

    let reason: string | null = null;
    try {
      const body = await req.json();
      if (typeof body?.reason === "string" && body.reason.trim()) {
        reason = body.reason.trim().slice(0, 500);
      }
    } catch {
      // Empty request body `{}` is expected and valid.
    }

    const { db } = await getDbAndBucket("fs");
    let user: Record<string, any> | null = null;
    try {
      user = await db
        .collection("users")
        .findOne({ _id: new ObjectId(userId) });
    } catch {
      user = null;
    }

    const now = new Date();
    const platform = (req.headers.get("x-app-platform") || "unknown").trim();
    const appVersion = (req.headers.get("x-app-version") || "unknown").trim();

    await db.collection("account_deletion_requests").updateOne(
      { userId, status: "pending" },
      {
        $set: {
          userId,
          email: user?.email || (session.user as any)?.email || "",
          phone: user?.phone || "",
          name: user?.name || (session.user as any)?.name || "",
          reason,
          source: "mobile_app",
          platform,
          appVersion,
          lastRequestedAt: now,
          updatedAt: now,
        },
        $setOnInsert: {
          status: "pending",
          createdAt: now,
        },
      },
      { upsert: true }
    );

    return NextResponse.json(
      {
        success: true,
        message: "Request received",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error: "Could not submit your request right now. Please try again.",
        code: "SERVER_ERROR",
      },
      { status: 500 }
    );
  }
}
