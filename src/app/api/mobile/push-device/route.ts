import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { getApiSession } from "@/lib/mobile-auth";
import { isPushConfigured, savePushDevice } from "@/lib/push";

export const dynamic = "force-dynamic";

/**
 * POST /api/mobile/push-device { fid } (Protected)
 *
 * The app calls this when it starts, so notifications reach this phone. `active: false` means the
 * server can't send any yet, and the app then keeps looking for news itself.
 *
 * `fid` is the phone's Firebase installation ID. There is no call to remove a phone: on logout the
 * app unregisters it at Firebase, and the next message to it removes it here.
 */
export async function POST(req: NextRequest) {
  try {
    const session = await getApiSession(req);
    const userId = (session?.user as any)?.id as string | undefined;
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized. Please log in first.", code: "UNAUTHORIZED" }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const fid = typeof body?.fid === "string" ? body.fid.trim() : "";
    if (!/^[\w-]{20,64}$/.test(fid)) {
      return NextResponse.json({ error: "Invalid installation ID.", code: "VALIDATION_ERROR" }, { status: 400 });
    }
    if (!isPushConfigured()) return NextResponse.json({ success: true, active: false });

    const platform = req.headers.get("x-app-platform") === "ios" ? "ios" : "android";
    const { db } = await getDbAndBucket("fs");
    await savePushDevice(db, userId, fid, platform);
    return NextResponse.json({ success: true, active: true });
  } catch (error) {
    console.error("[Push Device] Error:", error);
    return NextResponse.json({ error: "Could not turn on notifications right now.", code: "SERVER_ERROR" }, { status: 500 });
  }
}
