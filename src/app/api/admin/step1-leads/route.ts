import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { ObjectId } from "mongodb";
import { authOptions } from "@/lib/auth";
import { getDbAndBucket } from "@/lib/mongodb";
import { normalizePhoneTenDigits, phoneLookupVariants } from "@/lib/funnel-config";
import { getRecoveryTypeLabel } from "@/lib/recoveryTypes";
import { STEP1_LEADS } from "@/lib/step1-lead";

export const dynamic = "force-dynamic";

/**
 * People who filled step 1 of the sign-up form and left, for the Conversion Funnel admin page.
 * Anyone whose number later reached the OTP step, the payment step or paid is left out: they are in
 * the funnel table already. Admin only.
 */

async function adminSession() {
  const session = await getServerSession(authOptions);
  const user = session?.user as any;
  return user?.id && user?.role === "admin" ? user : null;
}

export async function GET(req: NextRequest) {
  if (!(await adminSession())) {
    return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 401 });
  }

  try {
    const { db } = await getDbAndBucket("fs");
    const requestedDays = parseInt(new URL(req.url).searchParams.get("days") || "30", 10);
    const days = Math.min(90, Math.max(1, Number.isFinite(requestedDays) ? requestedDays : 30));
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const docs = await db
      .collection(STEP1_LEADS)
      .find({ lastSeenAt: { $gte: since } })
      .sort({ lastSeenAt: -1 })
      .limit(1000)
      .toArray();

    // Which of these numbers went further in the sign-up
    const wentOn = new Set<string>();
    if (docs.length > 0) {
      const byPhone = { phone: { $in: docs.flatMap((d) => phoneLookupVariants(d.phone || "")) } };
      const onlyPhone = { projection: { phone: 1 } };
      const later = await Promise.all([
        db.collection("pending_verification").find(byPhone, onlyPhone).toArray(),
        db.collection("pending_payment").find(byPhone, onlyPhone).toArray(),
        db.collection("users").find({ ...byPhone, isPaid: true }, onlyPhone).toArray(),
      ]);
      for (const d of later.flat()) wentOn.add(normalizePhoneTenDigits(d.phone || ""));
    }

    const stopped = docs.filter((d) => !wentOn.has(normalizePhoneTenDigits(d.phone || "")));
    const iso = (value: unknown) => (value ? new Date(value as string).toISOString() : null);
    const items = stopped.map((d) => ({
      id: d._id.toString(),
      name: d.name || "Unknown",
      phone: d.phone || "",
      recoveryLabel: getRecoveryTypeLabel(d.recoveryType),
      channel: d.attribution?.channel || null,
      page: d.attribution?.signupPath || null,
      firstSeenAt: iso(d.createdAt),
      lastSeenAt: iso(d.lastSeenAt),
      doneAt: iso(d.doneAt),
      doneBy: d.doneBy || null,
    }));

    return NextResponse.json({
      days,
      items,
      counts: {
        saved: docs.length,
        wentOn: docs.length - stopped.length,
        toFollowUp: items.filter((item) => !item.doneAt).length,
        done: items.filter((item) => item.doneAt).length,
      },
    });
  } catch (error) {
    console.error("[Step 1 leads GET] Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

/** Mark a lead as followed up ("done"), or put it back on the list ("reopen"). Nothing is deleted. */
export async function POST(req: NextRequest) {
  const admin = await adminSession();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized. Admin access required." }, { status: 401 });
  }

  try {
    const body = await req.json().catch(() => null);
    const id = typeof body?.id === "string" ? body.id : "";
    if (!ObjectId.isValid(id) || (body.action !== "done" && body.action !== "reopen")) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const { db } = await getDbAndBucket("fs");
    const result = await db.collection(STEP1_LEADS).updateOne(
      { _id: new ObjectId(id) },
      body.action === "done"
        ? { $set: { doneAt: new Date(), doneBy: String(admin.email || admin.name || admin.id).slice(0, 120) } }
        : { $unset: { doneAt: "", doneBy: "" } }
    );
    if (result.matchedCount === 0) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Step 1 leads POST] Error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
