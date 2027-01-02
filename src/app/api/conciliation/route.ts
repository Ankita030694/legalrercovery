import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { loadOwnCase } from "@/lib/conciliation-access";
import {
  CONCILIATION_FEE_PER_PARTY,
  CONCILIATION_TEAM,
  bookSlot,
  canAddConciliation,
  getConciliationWindow,
  joinUrl,
  listSlotOptions,
} from "@/lib/conciliation";
import { callTimeAlert, pushToUser } from "@/lib/push";

export const dynamic = "force-dynamic";

/** What a case page shows about its conciliation: who joins, the user's join link, and the slots to pick from. */
function describe(caseDoc: any, slots: Awaited<ReturnType<typeof listSlotOptions>>) {
  const c = caseDoc.conciliation;
  const window = getConciliationWindow(caseDoc);
  return {
    fee: CONCILIATION_FEE_PER_PARTY,
    advocates: CONCILIATION_TEAM,
    canAdd: canAddConciliation(caseDoc),
    conciliation: c
      ? {
          status: c.status,
          booking: c.booking || null,
          noticeSentAt: c.noticeSentAt || null,
          joinUrl: c.joinCodes?.client ? joinUrl(c.joinCodes.client) : null,
        }
      : null,
    noticeDueAt: window ? window.noticeAt.toISOString() : null,
    notice3DueAt: window ? window.notice3At.toISOString() : null,
    slots,
  };
}

/** GET /api/conciliation?caseId=<db id> */
export async function GET(req: NextRequest) {
  const { db } = await getDbAndBucket("fs");
  const access = await loadOwnCase(req, db, req.nextUrl.searchParams.get("caseId"));
  if ("error" in access) return NextResponse.json({ error: access.error }, { status: access.status });

  const { caseDoc } = access;
  const canPick = ["awaiting_slot", "booked"].includes(caseDoc.conciliation?.status);
  const slots = canPick ? await listSlotOptions(db, caseDoc) : [];
  return NextResponse.json({ success: true, ...describe(caseDoc, slots) });
}

/** POST /api/conciliation { caseId, date: "YYYY-MM-DD", slotId: "1100" | "1500" } books or changes the slot. */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { db } = await getDbAndBucket("fs");
  const access = await loadOwnCase(req, db, body?.caseId);
  if ("error" in access) return NextResponse.json({ error: access.error }, { status: access.status });

  const { caseDoc, isAdmin } = access;
  if (caseDoc.status !== "active") {
    return NextResponse.json({ error: "This case is no longer active." }, { status: 409 });
  }
  if (!["awaiting_slot", "booked"].includes(caseDoc.conciliation?.status)) {
    return NextResponse.json(
      { error: caseDoc.conciliation ? "The conciliation notice has already gone out, so the slot can't change now." : "Add conciliation to this case first." },
      { status: 409 }
    );
  }
  if (!getConciliationWindow(caseDoc)) {
    return NextResponse.json({ error: "You can pick a slot once your first notice has been sent." }, { status: 409 });
  }

  const result = await bookSlot(db, caseDoc, String(body.date || ""), String(body.slotId || ""), isAdmin ? "admin" : "user");
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 409 });
  if (isAdmin) await pushToUser(db, caseDoc.userId, callTimeAlert(caseDoc.caseId));

  const updated = await db.collection("cases").findOne({ _id: caseDoc._id });
  const slots = await listSlotOptions(db, updated);
  return NextResponse.json({ success: true, ...describe(updated, slots) });
}
