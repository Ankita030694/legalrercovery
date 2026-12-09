import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getDbAndBucket } from "@/lib/mongodb";
import { runConciliationScheduler } from "@/lib/conciliation-dispatch";

export const maxDuration = 300;
export const dynamic = "force-dynamic";

/**
 * GET /api/cron/conciliation — run by Vercel Cron every 15 minutes (Bearer CRON_SECRET), or by an admin.
 * Sends conciliation notices and Meet invites the day after notice 2, reminders on the day, and closes calls after.
 */
export async function GET(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const isCron = Boolean(cronSecret) && req.headers.get("Authorization") === `Bearer ${cronSecret}`;
  if (!isCron && process.env.NODE_ENV === "production") {
    const session = await getServerSession(authOptions);
    if ((session?.user as any)?.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized cron request." }, { status: 401 });
    }
  }

  try {
    const { db } = await getDbAndBucket("fs");
    const result = await runConciliationScheduler(db);
    return NextResponse.json({ success: true, ...result });
  } catch (error: any) {
    console.error("[Conciliation cron] Failed:", error);
    return NextResponse.json({ error: error?.message || "Conciliation scheduler failed." }, { status: 500 });
  }
}
