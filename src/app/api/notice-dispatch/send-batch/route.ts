import { NextRequest, NextResponse } from "next/server";
import { verifyAuth } from "@/lib/auth";
import { getDbAndBucket } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import {
  batchCountsAsMailed,
  getEligibleDispatchStep,
  getCompletedNoticeNumbers,
  noticeNumberToTimelineStep,
  resolveBatchNoticeNumber,
  type NoticeNumber,
} from "@/lib/dispatch-eligibility";
import { getDispatchPool } from "@/lib/dispatch-batch";
import { buildDispatchBatchEmailHtml, dispatchBatchEmailSubject, sendDispatchBatchEmail } from "@/lib/dispatch-batch-email";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

function isSpecialUserPhone(phone: string): boolean {
  const clean = phone.replace(/\D/g, "");
  return clean.endsWith("8700343611") || clean.endsWith("8130104447");
}

function formatCurrency(amount: any): string {
  const val = typeof amount === "string" ? parseFloat(amount.replace(/,/g, "")) : amount;
  if (isNaN(val) || val === null || val === undefined) return "₹0";
  return `₹${Math.round(val).toLocaleString("en-IN")}`;
}

export async function POST(request: NextRequest) {
  try {
    const auth = await verifyAuth(request);
    if (auth.error) return auth.error;
    const session = auth.session;

    const { db } = await getDbAndBucket("fs");
    const userIdStr = (session?.user as any)?.id;
    const userRole = (session?.user as any)?.role;
    const userEmail = (session?.user as any)?.email;

    if (!userIdStr) {
      return NextResponse.json({ error: "Unauthorized session" }, { status: 401 });
    }

    const isAdmin = userIdStr === "admin-env-root" || userRole === "admin" || userEmail === "admin@legalrecovery.in";

    let userObjId: any = null;
    let user: any = null;

    if (isAdmin) {
      user = await db.collection("users").findOne({ phone: "8700343611" });
      if (user) {
        userObjId = user._id;
      } else {
        user = { name: "Super Administrator", email: "admin@legalrecovery.in", phone: "8700343611" };
      }
    } else {
      try {
        userObjId = new ObjectId(userIdStr);
      } catch {
        return NextResponse.json({ error: "Invalid user session ID" }, { status: 400 });
      }

      user = await db.collection("users").findOne({ _id: userObjId });
      if (!user || !isSpecialUserPhone(user.phone || "")) {
        return NextResponse.json(
          { error: "Forbidden: Notice Dispatch features are strictly restricted to Special Administrators." },
          { status: 403 }
        );
      }
    }

    const body = await request.json();
    const { caseIds, dispatcherEmail, notes, targetStep, targetNotice, allowResend } = body;

    const rawRequestedNotice = Number(targetNotice ?? targetStep);
    const requestedNotice: NoticeNumber | null =
      rawRequestedNotice === 1 || rawRequestedNotice === 2 || rawRequestedNotice === 3
        ? (rawRequestedNotice as NoticeNumber)
        : null;

    if (!dispatcherEmail || typeof dispatcherEmail !== "string" || !dispatcherEmail.includes("@")) {
      return NextResponse.json(
        { error: "A valid dispatcher email address is required." },
        { status: 400 }
      );
    }

    // 1. Fetch the selected cases, limited to AMA cases and retail cases that paid for Speed Post
    if (!Array.isArray(caseIds) || caseIds.length === 0) {
      return NextResponse.json({ error: "Please select at least one case." }, { status: 400 });
    }

    const objectIds = caseIds
      .map(id => {
        try {
          return new ObjectId(id);
        } catch {
          return null;
        }
      })
      .filter(Boolean) as ObjectId[];

    if (objectIds.length === 0) {
      return NextResponse.json({ error: "No valid case IDs provided." }, { status: 400 });
    }

    const { conditions: poolConditions } = await getDispatchPool(db);
    const query = { _id: { $in: objectIds }, $or: [...poolConditions, { physicalDispatch: true }] };

    const allMatched = await db
      .collection("cases")
      .find(query)
      .sort({ createdAt: -1 })
      .toArray();

    // Only notices already delivered via Email & WhatsApp are eligible for dispatch
    const eligibleCases = allMatched.filter(c => {
      const completed = getCompletedNoticeNumbers(c);
      if (completed.length === 0) return false;
      if (requestedNotice !== null) {
        return completed.includes(requestedNotice);
      }
      return true;
    });
    const skippedCount = allMatched.length - eligibleCases.length;

    if (eligibleCases.length === 0) {
      return NextResponse.json(
        {
          error: allMatched.length > 0
            ? "None of the selected cases are eligible. Only notices already sent via Email & WhatsApp can be dispatched."
            : "No matching debtor cases found for dispatch."
        },
        { status: allMatched.length > 0 ? 400 : 404 }
      );
    }

    // 2. Generate secure token & batch record
    const token = crypto.randomBytes(32).toString("hex");
    const todayStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const batchId = `DISP-${todayStr}-${randomSuffix}`;
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000); // 14 days expiration

    const resolveCaseNoticeNumber = (c: any): NoticeNumber => {
      const completed = getCompletedNoticeNumbers(c);
      if (requestedNotice !== null && completed.includes(requestedNotice)) {
        return requestedNotice;
      }
      return getEligibleDispatchStep(c) ?? 1;
    };

    // A notice already with the dispatcher is only sent again when the admin confirms it
    const priorBatches = await db
      .collection("dispatch_batches")
      .find({ $or: [{ caseIds: { $in: objectIds } }, { caseIds: { $in: objectIds.map(id => id.toString()) } }] })
      .toArray();
    const isAlreadyMailed = (c: any) =>
      priorBatches.some(
        b =>
          (b.caseIds || []).some((id: any) => String(id) === c._id.toString()) &&
          batchCountsAsMailed(b, c._id.toString()) &&
          resolveBatchNoticeNumber(c, b) === resolveCaseNoticeNumber(c)
      );

    const cases = allowResend === true ? eligibleCases : eligibleCases.filter(c => !isAlreadyMailed(c));
    const alreadyMailedCount = eligibleCases.length - cases.length;

    if (cases.length === 0) {
      return NextResponse.json(
        {
          requiresResendConfirmation: true,
          error: `The selected notice${alreadyMailedCount === 1 ? " has" : "s have"} already been sent to the dispatcher.`,
        },
        { status: 409 }
      );
    }

    const caseDispatches = cases.map(c => {
      const noticeNumber = resolveCaseNoticeNumber(c);
      const timelineStep = noticeNumberToTimelineStep(noticeNumber, c.category) ?? noticeNumber;
      return {
        caseId: c._id.toString(),
        caseRef: c.caseId || `LR-${c._id.toString().slice(-4)}`,
        defaulterName: c.defaulterName || c.opponentName || "Unspecified Person",
        phone: c.phone || c.opponentPhone || "",
        email: c.email || c.opponentEmail || "",
        stuckAmount: Number(c.stuckAmount || c.debtAmount || 0),
        category: c.category || "general-recovery",
        step: noticeNumber,
        noticeNumber,
        timelineStep,
        label: `Notice ${noticeNumber}`,
      };
    });

    const batchDoc = {
      batchId,
      token,
      caseIds: cases.map(c => c._id),
      caseDispatches,
      dispatcherEmail: dispatcherEmail.trim().toLowerCase(),
      notes: notes || "",
      targetNotice: requestedNotice ?? undefined,
      targetStep: requestedNotice ?? undefined,
      createdById: userObjId,
      createdByName: user.name || "Special Admin",
      createdByPhone: user.phone || "",
      totalCases: cases.length,
      status: "active",
      emailSent: false,
      createdAt: now,
      expiresAt,
      downloadCount: 0,
      downloadLogs: [] as any[],
    };

    const insertResult = await db.collection("dispatch_batches").insertOne(batchDoc);

    // 3. Determine Base URL for 1-Click ZIP Download link (favoring production HTTPS domain for email deliverability)
    const host = request.headers.get("x-forwarded-host") || request.headers.get("host") || "";
    const proto = request.headers.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");

    let baseUrl = "";
    if (host && !host.includes("localhost") && !host.includes("127.0.0.1")) {
      baseUrl = `${proto}://${host}`;
    } else if (process.env.NEXT_PUBLIC_APP_URL && !process.env.NEXT_PUBLIC_APP_URL.includes("localhost")) {
      baseUrl = process.env.NEXT_PUBLIC_APP_URL;
    } else if (process.env.NEXTAUTH_URL && !process.env.NEXTAUTH_URL.includes("localhost")) {
      baseUrl = process.env.NEXTAUTH_URL;
    } else {
      baseUrl = "https://www.legalrecovery.in";
    }

    const downloadUrl = `${baseUrl}/notice-dispatch/download?token=${token}`;

    // 4-6. Build the dispatcher email and send it (Zoho Mail REST API, SMTP fallback)
    const emailHtml = buildDispatchBatchEmailHtml({
      batchId,
      token,
      cases,
      now,
      expiresAt,
      senderPhone: user.phone,
      dispatcherEmail,
      notes: notes || "",
      downloadUrl,
      resolveNoticeNumber: resolveCaseNoticeNumber,
    });
    const emailSent = await sendDispatchBatchEmail(dispatcherEmail, dispatchBatchEmailSubject(cases.length), emailHtml);

    await db.collection("dispatch_batches").updateOne(
      { _id: insertResult.insertedId },
      {
        $set: {
          emailSent,
          dispatchedAt: new Date(),
        },
      }
    );

    if (!emailSent) {
      return NextResponse.json(
        {
          success: false,
          emailFailed: true,
          batchId,
          downloadUrl,
          totalCases: cases.length,
          emailSent,
          error: `The email to ${dispatcherEmail} could not be sent, so batch ${batchId} was not delivered. These notices remain pending. You can send them again, or share the download link directly.`,
        },
        { status: 502 }
      );
    }

    const skippedNotes = [
      skippedCount > 0 ? `${skippedCount} ineligible case(s) skipped.` : "",
      alreadyMailedCount > 0 ? `${alreadyMailedCount} already sent to the dispatcher, skipped.` : "",
    ].filter(Boolean).join(" ");

    return NextResponse.json({
      success: true,
      batchId,
      token,
      downloadUrl,
      totalCases: cases.length,
      skippedCount,
      alreadyMailedCount,
      dispatcherEmail: dispatcherEmail.trim().toLowerCase(),
      emailSent,
      dispatchedAt: now.toISOString(),
      dispatchedNotices: caseDispatches,
      message: `Successfully created batch ${batchId} and sent dispatch package email to ${dispatcherEmail}.${skippedNotes ? ` ${skippedNotes}` : ""}`,
    });
  } catch (error: any) {
    console.error("[Send Batch] Error creating dispatch batch:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error occurred while processing dispatch batch." },
      { status: 500 }
    );
  }
}
