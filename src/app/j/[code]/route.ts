import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { JOIN_CLOSES_AFTER_MS, JOIN_OPENS_BEFORE_MS, formatCallDate, slotLabel } from "@/lib/conciliation";

export const dynamic = "force-dynamic";

const esc = (v: unknown) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function page(title: string, body: string, status = 200, refreshSeconds?: number) {
  return new NextResponse(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">${refreshSeconds ? `<meta http-equiv="refresh" content="${refreshSeconds}">` : ""}
<title>${esc(title)} | Legal Recovery</title></head>
<body style="margin:0;background:#FAFAFA;font-family:Arial,Helvetica,sans-serif;color:#111827">
<div style="max-width:460px;margin:0 auto;padding:48px 20px">
<div style="font-weight:900;font-size:18px;margin-bottom:28px"><span style="color:#DC2626">Legal</span> Recovery</div>
<div style="background:#fff;border:1px solid #E5E7EB;border-radius:16px;padding:28px">${body}</div>
<p style="font-size:12px;color:#6B7280;margin-top:18px">Conciliation calls are held on Google Meet and facilitated by AMA Legal Solutions.</p>
</div></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } }
  );
}

/**
 * GET /j/<code> — a person's own link to their conciliation call. Opens Google Meet from 15 minutes
 * before the call until an hour after it; before that it shows when the call is. Every open is logged.
 */
export async function GET(req: NextRequest, { params }: { params: Promise<{ code: string }> }) {
  const { code: rawCode } = await params;
  const code = String(rawCode || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  const { db } = await getDbAndBucket("fs");
  const link = code ? await db.collection<any>("conciliation_links").findOne({ _id: code }) : null;
  if (!link) {
    return page("Link not found", `<h1 style="font-size:20px;margin:0 0 10px">This link isn't valid</h1><p style="color:#4B5563">Please check the link in your email or WhatsApp message.</p>`, 404);
  }

  const now = new Date();
  await db.collection<any>("conciliation_links").updateOne(
    { _id: code },
    {
      $inc: { clickCount: 1 },
      $set: { lastClickAt: now },
      $push: { clicks: { $each: [{ at: now, userAgent: (req.headers.get("user-agent") || "").slice(0, 200) }], $slice: -50 } },
    } as any
  );

  const caseDoc = await db.collection("cases").findOne({ _id: link.caseId }, { projection: { conciliation: 1, caseId: 1 } });
  const con = caseDoc?.conciliation;
  const b = con?.booking;
  if (!b || ["cancelled", "unschedulable"].includes(con.status)) {
    return page("Call not scheduled", `<h1 style="font-size:20px;margin:0 0 10px">This call isn't scheduled</h1><p style="color:#4B5563">Please contact Legal Recovery for help.</p>`);
  }

  const start = new Date(b.startAt).getTime();
  const end = new Date(b.endAt).getTime();
  const when = `<p style="font-size:17px;font-weight:700;margin:14px 0 4px">${esc(formatCallDate(b.date))}</p><p style="margin:0;color:#4B5563">${esc(slotLabel(b.slotId))} (India time) on Google Meet</p>`;

  if (now.getTime() > end + JOIN_CLOSES_AFTER_MS) {
    return page("Call ended", `<h1 style="font-size:20px;margin:0">This conciliation call has ended</h1>${when}`);
  }
  if (now.getTime() < start - JOIN_OPENS_BEFORE_MS) {
    return page(
      "Conciliation call",
      `<h1 style="font-size:20px;margin:0">Your conciliation call</h1>${when}<p style="color:#4B5563;margin-top:18px">Open this same link at that time. It takes you straight into the call from 15 minutes before it starts.</p>`
    );
  }
  if (!con.meetUrl) {
    return page(
      "Call starting soon",
      `<h1 style="font-size:20px;margin:0">The call is being set up</h1>${when}<p style="color:#4B5563;margin-top:18px">This page refreshes by itself in 30 seconds.</p>`,
      200,
      30
    );
  }
  return NextResponse.redirect(con.meetUrl, 302);
}
