import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getDbAndBucket } from "@/lib/mongodb";
import { saveGoogleConnection } from "@/lib/google-calendar";

export const dynamic = "force-dynamic";

/** GET /api/admin/google-calendar/callback — Google sends the admin back here after sign-in. */
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if ((session?.user as any)?.role !== "admin") {
    return NextResponse.json({ error: "Admins only." }, { status: 401 });
  }
  const state = req.nextUrl.searchParams.get("state");
  const code = req.nextUrl.searchParams.get("code");
  const error = req.nextUrl.searchParams.get("error");
  if (error) return new NextResponse(`Google sign-in was not completed: ${error}`, { status: 400 });
  if (!code || !state || state !== req.cookies.get("google_calendar_state")?.value) {
    return new NextResponse("This sign-in link expired. Open /api/admin/google-calendar/connect again.", { status: 400 });
  }

  try {
    const { db } = await getDbAndBucket("fs");
    const { email } = await saveGoogleConnection(db, code, req.nextUrl.origin);
    const response = new NextResponse(
      `<!doctype html><meta charset="utf-8"><title>Google Calendar connected</title>
<body style="font-family:Arial,sans-serif;padding:40px;max-width:560px">
<h2>Google Calendar connected</h2>
<p>Conciliation calls will now be created on <strong>${email || "the Gmail account you signed in with"}</strong>, with a Google Meet link, and Google will email the invites.</p>
<p>Whoever hosts the calls should join them signed in to this account, so they can let the user and the accused in.</p>
</body>`,
      { headers: { "Content-Type": "text/html; charset=utf-8" } }
    );
    response.cookies.delete("google_calendar_state");
    return response;
  } catch (err: any) {
    console.error("[Google Calendar] Connect failed:", err);
    return new NextResponse(`Could not connect Google Calendar: ${err.message}`, { status: 500 });
  }
}
