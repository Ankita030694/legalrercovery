import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getDbAndBucket } from "@/lib/mongodb";
import { getGoogleConnection } from "@/lib/google-calendar";
import { runConciliationScheduler } from "@/lib/conciliation-dispatch";
import { joinUrl } from "@/lib/conciliation";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

async function isAdmin() {
  const session = await getServerSession(authOptions);
  return (session?.user as any)?.role === "admin";
}

/** GET /api/admin/conciliations — every case with the add-on, its call, delivery and who opened their link. */
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Admins only." }, { status: 401 });
  const { db } = await getDbAndBucket("fs");

  const [google, cases, links] = await Promise.all([
    getGoogleConnection(db),
    db
      .collection("cases")
      .find({ conciliation: { $exists: true } })
      .project({ caseId: 1, clientName: 1, clientPhone: 1, clientEmail: 1, defaulterName: 1, phone: 1, email: 1, stuckAmount: 1, status: 1, currentStep: 1, conciliation: 1 })
      .sort({ "conciliation.purchasedAt": -1 })
      .limit(300)
      .toArray(),
    db.collection("conciliation_links").find({}).project({ caseId: 1, party: 1, clickCount: 1, lastClickAt: 1 }).toArray(),
  ]);

  const opens = new Map<string, Record<string, { count: number; last: Date | null }>>();
  for (const l of links) {
    const k = String(l.caseId);
    opens.set(k, { ...(opens.get(k) || {}), [l.party]: { count: l.clickCount || 0, last: l.lastClickAt || null } });
  }

  return NextResponse.json({
    success: true,
    google,
    cases: cases.map(c => ({
      id: String(c._id),
      caseId: c.caseId,
      clientName: c.clientName,
      clientPhone: c.clientPhone,
      accusedName: c.defaulterName,
      accusedPhone: c.phone,
      accusedEmail: c.email,
      amount: c.stuckAmount,
      caseStatus: c.status,
      currentStep: c.currentStep,
      status: c.conciliation?.status,
      source: c.conciliation?.source,
      purchasedAt: c.conciliation?.purchasedAt,
      booking: c.conciliation?.booking || null,
      noticeSentAt: c.conciliation?.noticeSentAt || null,
      delivery: c.conciliation?.delivery || null,
      meetUrl: c.conciliation?.meetUrl || null,
      advocatesLink: c.conciliation?.joinCodes?.advocates ? joinUrl(c.conciliation.joinCodes.advocates) : null,
      lastError: c.conciliation?.lastError || null,
      opens: opens.get(String(c._id)) || {},
    })),
  });
}

/** POST /api/admin/conciliations { action: "run" } — runs the scheduler now instead of waiting for the cron. */
export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Admins only." }, { status: 401 });
  const body = await req.json().catch(() => ({}));
  if (body?.action !== "run") return NextResponse.json({ error: "Unknown action." }, { status: 400 });
  const { db } = await getDbAndBucket("fs");
  const result = await runConciliationScheduler(db);
  return NextResponse.json({ success: true, result });
}
