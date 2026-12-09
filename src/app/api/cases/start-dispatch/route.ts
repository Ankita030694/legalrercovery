import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { getApiSession } from "@/lib/mobile-auth";
import { ObjectId } from "mongodb";
import fs from "fs";
import path from "path";
import { generateNoticePDFBuffer } from "@/lib/pdf-generator";
import { generateLoanNoticePDFBuffer } from "@/lib/loan-pdf-generator";
import { sendNoticeEmail } from "@/lib/email";
import { sendNoticeWati } from "@/lib/wati";
import { sendAndLogClientNotification } from "@/lib/notifications";
import { notifyDispatcherOfNotice } from "@/lib/dispatch-batch";
import { NO_EMAIL_ON_FILE, validEmails } from "@/lib/recipient-emails";
import { implantiumNoticeSubject, isImplantiumNotice } from "@/lib/implantium";

export const maxDuration = 60;
export const dynamic = 'force-dynamic';

function formatDateString(d: Date): string {
  return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
}

export async function POST(req: NextRequest) {
  const session = await getApiSession(req);
  if (!session || !(session.user as any).id) { 
    return NextResponse.json({ error: "Unauthorized. Please log in first." }, { status: 401 });
  }

  try {
    const sessionUserId = (session.user as any).id;
    const userRole = (session.user as any).role;
    const userEmail = (session.user as any).email;
    const isAdmin = sessionUserId === "admin-env-root" || userRole === "admin" || userEmail === "admin@legalrecovery.in";

    const body = await req.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: "Case ID is required." }, { status: 400 });
    }

    const { db } = await getDbAndBucket("fs");

    // Fetch the case document
    let caseDoc: any;
    try {
      caseDoc = await db.collection("cases").findOne({ _id: new ObjectId(id) });
    } catch (e) {
      return NextResponse.json({ error: "Invalid case ID format." }, { status: 400 });
    }

    if (!caseDoc) {
      return NextResponse.json({ error: "Case not found." }, { status: 404 });
    }

    if (!isAdmin && caseDoc.userId?.toString() !== sessionUserId) {
      return NextResponse.json({ error: "Case not found or access denied." }, { status: 404 });
    }

    let clientUser: any = null;
    if (caseDoc.userId) {
      try {
        clientUser = await db.collection("users").findOne({ _id: new ObjectId(caseDoc.userId) });
      } catch (e) {}
    }
    if (!clientUser && isAdmin) {
      clientUser = await db.collection("users").findOne({ phone: "8700343611" }) || {
        name: "Tech AMA",
        email: "tech.ama123@gmail.com",
        phone: "8700343611"
      };
    }

    if (!clientUser) {
      clientUser = {
        name: caseDoc.clientName || "Tech AMA",
        email: caseDoc.clientEmail || "",
        phone: caseDoc.clientPhone || "8700343611"
      };
    }

    const isSpecialUser = isAdmin || 
      clientUser?.phone?.replace(/\D/g, '').endsWith('8700343611') || 
      clientUser?.phone?.replace(/\D/g, '').endsWith('8130104447');

    // Sanitize helper: replace newlines with a comma-space so multiline addresses render cleanly
    const sanitizeField = (val: string | undefined | null): string =>
      (val || "").replace(/\r\n/g, ", ").replace(/\n/g, ", ").replace(/\r/g, ", ").trim();

    // Verify step 1 is pending
    if (!caseDoc.timeline || caseDoc.timeline[0].status !== "pending") {
      return NextResponse.json({ error: "First notice is already dispatched or currently active." }, { status: 400 });
    }

    console.log(`[Manual Start] Starting dispatch sequence for Case: ${caseDoc.caseId}, Defaulter: ${caseDoc.defaulterName}`);

    // Update step 1 status to processing immediately to act as a lock
    await db.collection("cases").updateOne(
      { _id: new ObjectId(id) },
      { $set: { "timeline.0.status": "processing", "timeline.0.lockedAt": new Date().toISOString() } }
    );

    // 1. Generate PDF buffer dynamically on the fly
    const clientDisplayName = caseDoc.clientName || clientUser.name || clientUser.companyName || "Tech AMA";
    const complainantEmail = caseDoc.clientEmail || clientUser.email || caseDoc.clientEmail;
    const complainantPhone = caseDoc.clientPhone || clientUser.phone || caseDoc.clientPhone;
    const complainantAddress = caseDoc.clientAddress || clientUser.address || caseDoc.clientAddress;

    let pdfBuffer: Buffer;
    try {
      const pdfParams = {
        defaulterName: sanitizeField(caseDoc.defaulterName),
        phone: sanitizeField(caseDoc.phone),
        email: sanitizeField(caseDoc.email),
        address: sanitizeField(caseDoc.address),
        stuckAmount: caseDoc.stuckAmount,
        policeStationName: sanitizeField(caseDoc.policeStationName),
        policeStationAddress: sanitizeField(caseDoc.policeStationAddress),
        policeStationEmail: sanitizeField(caseDoc.policeStationEmail),
        createdAt: caseDoc.createdAt,
        step: 1,
        clientName: clientDisplayName,
        clientEmail: complainantEmail,
        clientPhone: complainantPhone,
        clientAddress: sanitizeField(complainantAddress),
        invoiceNo: sanitizeField(caseDoc.invoiceNo || caseDoc.invoices?.[0]?.invoiceNo),
        invoiceDate: sanitizeField(caseDoc.invoiceDate),
        asOnDate: sanitizeField(caseDoc.asOnDate),
        disbursementDate: sanitizeField(caseDoc.disbursementDate),
        disbursedAmount: caseDoc.disbursedAmount,
        repaymentDate: sanitizeField(caseDoc.dueDate),
        invoices: caseDoc.invoices,
        noticeRef: `${caseDoc.caseId}-N1`,
        isSpecialUser: isSpecialUser,
        representeeId: caseDoc.representeeId ? String(caseDoc.representeeId) : undefined,
        category: caseDoc.category || 'general-recovery',
      };
      
      if (caseDoc.category === 'loan-recovery') {
        pdfBuffer = await generateLoanNoticePDFBuffer(pdfParams);
      } else {
        pdfBuffer = await generateNoticePDFBuffer(pdfParams);
      }
    } catch (pdfErr: any) {
      console.error("[Manual Start] PDF generation failed:", pdfErr);
      await db.collection("cases").updateOne(
        { _id: new ObjectId(id) },
        { $set: { "timeline.0.status": "pending", "timeline.0.error": "PDF Generation failed: " + pdfErr.message } }
      );
      return NextResponse.json({ error: "Failed to generate legal notice PDF: " + pdfErr.message }, { status: 500 });
    }

    // Prepare dispatch payloads
    const cleanDefaulterName = caseDoc.defaulterName.replace(/[^a-zA-Z0-9]/g, "_");
    const formattedDate = formatDateString(new Date());
    const pdfFilename = `${cleanDefaulterName}_Notice_${formattedDate}.pdf`;

    const isImplantium = caseDoc.category !== 'loan-recovery' && isImplantiumNotice({
      representeeId: caseDoc.representeeId ? String(caseDoc.representeeId) : undefined,
      isSpecialUser: Boolean(isSpecialUser),
      clientEmail: caseDoc.clientEmail,
      clientName: caseDoc.clientName,
    });
    const emailSubject = caseDoc.category === 'loan-recovery'
      ? `LEGAL DEMAND NOTICE FOR RECOVERY OF OUTSTANDING LOAN AMOUNT & FILING OF POLICE COMPLAINT (Ref: ${caseDoc.caseId}-N1)`
      : (isImplantium && implantiumNoticeSubject(1, caseDoc.defaulterName, `${caseDoc.caseId}-N1`))
        || `Legal Demand Notice – Immediate Attention Required (Ref: ${caseDoc.caseId})`;

    let emailBody = '';
    if (caseDoc.category === 'loan-recovery') {
      emailBody = `<div style="font-family: Arial, sans-serif; font-size: 15px; color: #1f2937; line-height: 1.6; max-width: 650px;">
  <p>Dear ${caseDoc.defaulterName},</p>
  
  <p>Please find attached the Legal Demand Notice issued on behalf of our client, <strong>${clientDisplayName}</strong>, having its office through ${sanitizeField(complainantAddress)}, for recovery of the outstanding <strong>₹${caseDoc.stuckAmount.toLocaleString("en-IN")}/-</strong>.</p>
  
  <p>You are finally called upon to clear the entire outstanding amount within <strong>7 (Seven) days</strong> of receipt. You are advised to read the enclosed Notice carefully and take immediate steps to comply.</p>
  
  <p>Please further take notice that, in the event of non-payment, our client shall proceed with filing an appropriate police complaint before the competent police authorities having jurisdiction over the registered/KYC address furnished by you, in addition to initiating appropriate recovery and other legal proceedings available under law.</p>
  
  <p>No further opportunity or correspondence may be extended.</p>
  
  <p>Treat this communication as your final opportunity to resolve the matter without further legal action.</p>
  
  <br />`;
    } else {
      emailBody = `<div style="font-family: Arial, sans-serif; font-size: 15px; color: #1f2937; line-height: 1.6; max-width: 650px;">
  <p>Dear ${caseDoc.defaulterName},</p>
  
  <p>Please find attached a Legal Demand Notice issued on behalf of our client, <strong>${clientDisplayName}</strong>, concerning the outstanding amount/claim of <strong>₹${caseDoc.stuckAmount.toLocaleString("en-IN")}</strong> pending against you.</p>
  
  <p>You are hereby called upon to review the attached notice and ensure that the outstanding amount is cleared within <strong>7 (Seven) days</strong> from the receipt of this communication.</p>
  
  <p>Please take notice that failure to clear the outstanding amount or provide a satisfactory response within the stipulated time shall leave our client with no alternative but to initiate appropriate legal proceedings against you without any further reference, notice, or communication. All costs, expenses, liabilities, and consequences arising therefrom shall be solely to your account.</p>
  
  <p>This communication is issued without prejudice to all rights, remedies, and claims available to our client under applicable law, all of which are expressly reserved.</p>
  
  <p>Kindly acknowledge receipt of this email and the attached notice.</p>
  
  <br />`;
    }
    
    emailBody += `
  <div style="border-top: 1px solid #e5e7eb; padding-top: 15px; margin-top: 20px;">
    <img src="https://www.legalrecovery.in/notices/ama_logo.png" width="220" height="61" alt="AMA Legal Solutions" style="width: 220px; height: 61px; display: block; margin-bottom: 10px;" />
    <strong style="color: #111827; font-size: 16px; display: block; letter-spacing: 0.5px;">AMA LEGAL SOLUTIONS</strong>
    <span style="font-size: 14px; color: #4b5563; display: block; font-weight: 600;">Advocate & Solicitors</span>
    <span style="font-size: 13px; color: #6b7280; display: block;">HIGH COURT OF DELHI</span>
    <span style="font-size: 13px; color: #6b7280; display: block;">MEMBER - BAR COUNCIL OF DELHI</span>
    <span style="font-size: 13px; color: #6b7280; display: block;">MEMBER - MCIA (MUMBAI) ASSOCIATION</span>
    <span style="font-size: 13px; color: #6b7280; display: block;">MEMBER - IACC</span>
    <span style="font-size: 13px; color: #6b7280; display: block; margin-top: 5px;">Gurugram-Delhi-Noida-Bengaluru-Mumbai</span>
    <a href="https://www.amalegalsolutions.com" style="font-size: 13px; color: #0066cc; text-decoration: underline; display: block; margin-top: 2px;">www.amalegalsolutions.com</a>
  </div>
  
  <br />
  <div style="font-size: 11px; color: #9ca3af; line-height: 1.4; border-top: 1px dashed #e5e7eb; padding-top: 10px;">
    <strong>Confidentiality Notice:</strong> This e-mail and any attachments are intended solely for the use of the recipient and may contain privileged or confidential information. If you are not the intended recipient, please notify the sender and delete this message immediately.
  </div>
</div>`;

    // 2. Perform parallel dispatch: Zoho Email + WATI WhatsApp
    // With no usable address for the accused, the notice goes by WhatsApp only.
    const accusedEmails = validEmails(caseDoc.email, caseDoc.email2);
    const emailSkipped = accusedEmails.length === 0;
    const toEmails = accusedEmails.join(",");
    const watiPromises = [
      sendNoticeWati(caseDoc.phone, caseDoc.defaulterName, caseDoc.stuckAmount, clientDisplayName)
    ];
    if (caseDoc.phone2) {
      watiPromises.push(
        sendNoticeWati(caseDoc.phone2, caseDoc.defaulterName, caseDoc.stuckAmount, clientDisplayName)
      );
    }

    const clientEmail = caseDoc.clientEmail || clientUser.email || caseDoc.clientEmail;
    // The client is always copied; a client email also saved in the case's CC list is not copied twice.
    const combinedCcEmails = validEmails(clientEmail, caseDoc.ccEmails).join(",");

    const [emailSent, watiResults] = await Promise.all([
      emailSkipped
        ? Promise.resolve(false)
        : sendNoticeEmail(toEmails, emailSubject, emailBody, pdfBuffer, pdfFilename, combinedCcEmails),
      Promise.all(watiPromises)
    ]);

    const whatsappSent = watiResults.every(r => r === true);
    const delivered = emailSkipped ? whatsappSent : emailSent && whatsappSent;

    console.log(`[Manual Start] Dispatches complete. Zoho Email status: ${emailSent}, WhatsApp status: ${whatsappSent}`);

    // Update dispatch log ledger for audit proof
    const ledgerEntry = {
      caseId: caseDoc.caseId,
      dbId: caseDoc._id,
      step: 1,
      recipientEmail: emailSkipped ? caseDoc.email || "" : toEmails,
      recipientPhone: caseDoc.phone2 ? `${caseDoc.phone}, ${caseDoc.phone2}` : caseDoc.phone,
      dispatchedAt: new Date().toISOString(),
      channels: {
        email: emailSkipped
          ? { status: "skipped", error: NO_EMAIL_ON_FILE }
          : {
              status: emailSent ? "success" : "failed",
              error: emailSent ? null : "Nodemailer dispatch failed"
            },
        whatsapp: {
          status: whatsappSent ? "success" : "failed",
          error: whatsappSent ? null : "WATI broadcast API failed"
        }
      }
    };
    await db.collection("dispatch_logs").insertOne(ledgerEntry);

    // 3. Handle state transitions based on success/failure
    const today = new Date();
    const isLoanRecovery = caseDoc.category === 'loan-recovery';

    // loan-recovery: police complaint fires 3 days after first notice
    // general-recovery: second notice fires 7 days after first notice
    const step2IntervalDays = isLoanRecovery ? 3 : 7;
    const step2ScheduledAt = new Date(today.getTime() + step2IntervalDays * 24 * 60 * 60 * 1000);

    const formatTimelineDate = (d: Date) => {
      return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    };

    if (delivered) {
      // SUCCESS STATE

      const step2Description = isLoanRecovery
        ? `Police Complaint dispatched to SHO — 3 days after first notice`
        : `Dispatched exactly 1 week after first notice`;
      const step2TimeRemaining = isLoanRecovery ? "3 days remaining" : "7 days remaining";

      const updateDoc = {
        status: "active",
        currentStep: 2,
        updatedAt: today.toISOString(),
        "timeline.0.status": "completed",
        "timeline.0.completedAt": today.toISOString(),
        "timeline.0.date": formatTimelineDate(today),
        "timeline.0.description": emailSkipped
          ? "Dispatched via WhatsApp (no email address on file)"
          : "Dispatched via Email & WhatsApp",
        "timeline.0.delivery": { email: emailSent, whatsapp: whatsappSent, ...(emailSkipped ? { emailSkipped: true } : {}) },
        "timeline.1.status": "scheduled",
        "timeline.1.scheduledAt": step2ScheduledAt.toISOString(),
        "timeline.1.date": formatTimelineDate(step2ScheduledAt),
        "timeline.1.description": step2Description,
        "timeline.1.timeRemaining": step2TimeRemaining
      };

      // Dispatch client notification immediately inline
      try {
        const clientPhone = clientUser.phone || caseDoc.clientPhone || "";
        const suffix = "N1";
        const noticeRef = `${caseDoc.caseId}-${suffix}`;
        await sendAndLogClientNotification(
          db,
          caseDoc,
          1,
          clientDisplayName,
          clientEmail,
          clientPhone,
          noticeRef
        );
      } catch (notifErr) {
        console.error("[Manual Start] Non-blocking client notification error:", notifErr);
      }

      await db.collection("cases").updateOne(
        { _id: new ObjectId(id) },
        { $set: updateDoc }
      );

      await notifyDispatcherOfNotice(db, caseDoc, 1);

      return NextResponse.json({
        success: true,
        message: emailSkipped
          ? "Notice dispatched via WhatsApp (no email address on file). Step 2 scheduled."
          : "Notice successfully dispatched via email & WhatsApp. Step 2 scheduled."
      });
    } else {
      // PARTIAL OR FULL FAILURE
      // With no email on file, a WhatsApp failure means nothing was delivered.
      const isPartial = !emailSkipped && (emailSent || whatsappSent);
      const finalStatus = isPartial ? "partially_delivered" : "failed";
      
      // If partial, schedule the retry in 15 minutes
      const retryTime = new Date(today.getTime() + 15 * 60 * 1000);
      
      await db.collection("cases").updateOne(
        { _id: new ObjectId(id) },
        {
          $set: {
            status: isPartial ? "active" : "active", // Keep case active for retries
            "timeline.0.status": finalStatus,
            "timeline.0.delivery": { email: emailSent, whatsapp: whatsappSent, ...(emailSkipped ? { emailSkipped: true } : {}) },
            "timeline.0.scheduledAt": isPartial ? retryTime.toISOString() : null,
            "timeline.0.error": `Email: ${emailSkipped ? 'Skipped (no email address on file)' : emailSent ? 'Delivered' : 'Failed'}, WhatsApp: ${whatsappSent ? 'Delivered' : 'Failed'}`,
            updatedAt: today.toISOString()
          }
        }
      );

      if (isPartial) {
        return NextResponse.json({
          success: true,
          warning: `Notice partially delivered. Email: ${emailSent}, WhatsApp: ${whatsappSent}. System will automatically retry WhatsApp in 15 minutes.`,
          status: "partially_delivered"
        });
      } else {
        return NextResponse.json({
          success: false,
          error: emailSkipped
            ? "Notice dispatch failed. There is no email address on file and WhatsApp rejected the request."
            : "Notice dispatch completely failed. Both Email and WhatsApp channels rejected the request."
        }, { status: 500 });
      }
    }

  } catch (error: any) {
    console.error("[Manual Start] Error in POST API:", error);
    return NextResponse.json({ error: "Internal server error: " + error.message }, { status: 500 });
  }
}
