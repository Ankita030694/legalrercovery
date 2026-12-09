import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { googleConsentUrl } from "@/lib/google-calendar";

export const dynamic = "force-dynamic";

/**
 * GET /api/admin/google-calendar/connect
 * Admin only. Sends the browser to Google to sign in with the Gmail that organises conciliation calls.
 */
export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if ((session?.user as any)?.role !== "admin") {
    return NextResponse.json({ error: "Admins only." }, { status: 401 });
  }
  const state = crypto.randomBytes(16).toString("hex");
  let url: string;
  try {
    url = googleConsentUrl(req.nextUrl.origin, state);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
  const response = NextResponse.redirect(url, 302);
  response.cookies.set("google_calendar_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/api/admin/google-calendar",
    maxAge: 10 * 60,
  });
  return response;
}
