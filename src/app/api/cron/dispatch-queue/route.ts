import { NextRequest, NextResponse } from "next/server";
import { getDbAndBucket } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { generateNoticePDFBuffer } from "@/lib/pdf-generator";
import { generateLoanNoticePDFBuffer, launchLoanPdfBrowser } from "@/lib/loan-pdf-generator";
import { isZeptoMailConfigured } from "@/lib/zeptomail";
import { fileSentCopiesInSentFolder } from "@/lib/zoho-mail";
import { sendNoticeEmail } from "@/lib/email";
import fs from "fs";
import path from "path";
import { sendNoticeWati, sendPoliceComplaintWati } from "@/lib/wati";
import { sendAndLogClientNotification, logPoliceComplaintClientNotification } from "@/lib/notifications";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { notifyDispatcherOfNotice } from "@/lib/dispatch-batch";
import { sendAutoDispatchLots } from "@/lib/dispatch-auto-lots";
import { NO_EMAIL_ON_FILE, validEmails } from "@/lib/recipient-emails";
import { implantiumNoticeSubject, isImplantiumNotice } from "@/lib/implantium";
import {
  EMAIL_BREAKER_THRESHOLD,
  MIN_SEND_GAP_MS,
  RUN_TIME_BUDGET_MS,
  alertDispatchFailures,
  getHourlySendBudget,
  isEmailBreakerOpen,
  openEmailBreaker,
  recordFailedDispatchAttempt,
  recoverInterruptedDispatches,
  type DispatchFailure,
} from "@/lib/dispatch-guard";

export const maxDuration = 300; // Vercel max timeout
export const dynamic = 'force-dynamic';

function formatDateString(d: Date): string {
  return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
}

const sanitizeField = (val: any) => (val ? String(val).trim() : "");

const BATCH_SIZE = 25;
// Cases dispatched side by side in one run when notices go through ZeptoMail.
// Through the Zoho Mail API (no ZeptoMail key) they stay one at a time, spaced out by MIN_SEND_GAP_MS.
const ZEPTO_DISPATCH_CONCURRENCY = 5;
// Loan notice PDFs drawn at once in the run's shared browser
const PDF_RENDER_CONCURRENCY = 3;

const isBrowserConnected = (browser: any) =>
  typeof browser?.connected === "boolean" ? browser.connected : Boolean(browser?.isConnected?.());

/**
 * One headless browser shared by every loan notice PDF in a run, with a limit on pages drawn at once.
 * A crashed browser is relaunched and the PDF retried once. close() must be called when the run ends.
 */
function createLoanPdfRenderer() {
  let browserPromise: Promise<any> | null = null;
  const launched: Promise<any>[] = [];
  let active = 0;
  const waiting: Array<() => void> = [];

  const getBrowser = async () => {
    if (browserPromise) {
      const browser = await browserPromise.catch(() => null);
      if (browser && isBrowserConnected(browser)) return browser;
    }
    browserPromise = launchLoanPdfBrowser();
    launched.push(browserPromise);
    return browserPromise;
  };

  const render = async (params: any): Promise<Buffer> => {
    if (active >= PDF_RENDER_CONCURRENCY) await new Promise<void>(resolve => waiting.push(resolve));
    active++;
    try {
      try {
        return await generateLoanNoticePDFBuffer(params, await getBrowser());
      } catch (err) {
        const browser = await browserPromise?.catch(() => null);
        if (browser && isBrowserConnected(browser)) throw err;
        console.warn("[Queue Processor] PDF browser stopped; relaunching and retrying once.");
        return await generateLoanNoticePDFBuffer(params, await getBrowser());
      }
    } finally {
      active--;
      waiting.shift()?.();
    }
  };

  const close = async () => {
    await Promise.all(launched.map(p => p.then(b => b.close()).catch(() => {})));
  };

  return { render, close };
}

// --- Modular Helper Functions ---

/**
 * Dispatches the advocate legal notice to the accused via Email and WhatsApp (Step 1, 2, or 3) or SHO (Step 4)
 */
async function sendAccusedDispatch(
  caseDoc: any,
  step: number,
  pdfBuffer: Buffer,
  pdfFilename: string,
  clientDisplayName: string,
  complainantEmail: string,
  isEmailPending: boolean,
  isWhatsappPending: boolean,
  noticeRef: string,
  ccEmails: string,
  complainantAddress: string,
  isSpecialUser?: boolean
): Promise<{ emailSent: boolean; whatsappSent: boolean }> {
  let emailSubject = "";
  let emailBody = "";

  if (step === 1) {
    emailSubject = caseDoc.category === 'loan-recovery' 
      ? `Legal Demand Notice for Recovery of Outstanding Loan Amount & Filing of Police Complaint (Ref: ${noticeRef})`
      : `Legal Demand Notice – Immediate Attention Required (Ref: ${noticeRef})`;
    emailBody = `<div style="font-family: Arial, sans-serif; font-size: 15px; color: #1f2937; line-height: 1.6; max-width: 650px;">
  <p>Dear ${caseDoc.defaulterName},</p>
  
  <p>Please find attached a Legal Demand Notice issued on behalf of our client, <strong>${clientDisplayName}</strong>, concerning the outstanding amount/claim of <strong>₹${caseDoc.stuckAmount.toLocaleString("en-IN")}</strong> pending against you.</p>
  
  <p>You are hereby called upon to review the attached notice and ensure that the outstanding amount is cleared within <strong>7 (Seven) days</strong> from the receipt of this communication.</p>
  
  <p>Please take notice that failure to clear the outstanding amount or provide a satisfactory response within the stipulated time shall leave our client with no alternative but to initiate appropriate legal proceedings against you without any further reference, notice, or communication. All costs, expenses, liabilities, and consequences arising therefrom shall be solely to your account.</p>
  
  <p>This communication is issued without prejudice to all rights, remedies, and claims available to our client under applicable law, all of which are expressly reserved.</p>
  
  <p>Kindly acknowledge receipt of this email and the attached notice.</p>
  
  <br />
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
  } else if (step === 2) {
    const isLoanRecovery = caseDoc.category === 'loan-recovery';
    if (isLoanRecovery) {
      // loan-recovery Step 2 = police complaint to SHO
      emailSubject = `Complaint on behalf of ${clientDisplayName} against ${caseDoc.defaulterName} for non-payment of dues and breach of trust and cheating - Ref: ${noticeRef}`;
      emailBody = `To,
The Station House Officer,
${caseDoc.policeStationName}
${caseDoc.policeStationAddress}

Respected Sir/Madam,

On behalf of our client (Complainant), namely ${clientDisplayName}, we are formally submitting the fact-verified Criminal Police Complaint against the accused/borrower, ${caseDoc.defaulterName}, for offences of Cheating, Criminal Breach of Trust, and Dishonest Non-Payment under the Bharatiya Nyaya Sanhita (BNS).

Respective details of the Complainant & the Accused:
- Complainant (Client) Name: ${clientDisplayName}
- Complainant (Client) Email ID: ${complainantEmail}
- Accused (Defaulter) Name: ${caseDoc.defaulterName}
- Accused (Defaulter) Email ID: ${caseDoc.email}

Please find the completed and formal signed complaint PDF attached to this email for your immediate action, investigation, and summoning of the accused.

A copy of this communication is marked to both the Complainant and the Accused for their records.

Regards,
Legal Dispatch Desk
AMA Legal Solutions`;
    } else {
      // general-recovery Step 2 = second notice to accused
      emailSubject = `Second & Final Legal Demand Notice (Ref: ${noticeRef})`;
      emailBody = `<div style="font-family: Arial, sans-serif; font-size: 15px; color: #1f2937; line-height: 1.6; max-width: 650px;">
  <p>Dear ${caseDoc.defaulterName},</p>
  
  <p>Please find attached the Second & Final Legal Demand Notice issued on behalf of our client, <strong>${clientDisplayName}</strong>, regarding the outstanding amount/claim of <strong>₹${caseDoc.stuckAmount.toLocaleString("en-IN")}</strong> pending against you.</p>
  
  <p>You are required to clear the outstanding amount or provide a satisfactory response within <strong>7 (Seven) days</strong> from receipt of this communication.</p>
  
  <p>Failing compliance within the stipulated period, our client shall initiate appropriate civil and/or criminal proceedings without any further notice. All costs and consequences arising therefrom shall be solely to your account.</p>
  
  <p>Kindly acknowledge receipt of this email and the attached notice.</p>
  
  <br />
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
    <strong>Confidentiality Notice:</strong> This e-mail and any attachments are intended solely for the of the recipient and may contain privileged or confidential information. If you are not the intended recipient, please notify the sender and delete this message immediately.
  </div>
</div>`;
    }
  } else if (step === 3) {
    emailSubject = caseDoc.category === 'loan-recovery'
      ? `Loan Recall-cum-Recovery Notice and Intimation of Filing Complaint before the Commissioner of Police for Offences under Section 318(4) of the Bharatiya Nyaya Sanhita, 2023 - Ref: ${noticeRef}`
      : `FINAL LEGAL NOTICE – 72 Hours to Comply Failing Which Civil, Criminal and Police Action Shall Be Initiated (Ref: ${noticeRef})`;
    if (caseDoc.category === 'loan-recovery') {
      emailBody = `<div style="font-family: Arial, sans-serif; font-size: 15px; color: #1f2937; line-height: 1.6; max-width: 650px;">
  <p>Dear ${caseDoc.defaulterName},</p>
  
  <p>Please find attached the Recall Notice issued on behalf of our client, <strong>${clientDisplayName}</strong>, having its office through ${complainantAddress}, concerning the outstanding amount of <strong>₹${caseDoc.stuckAmount.toLocaleString("en-IN")}/-</strong> payable by you.</p>
  
  <p>You are hereby finally called upon to clear the entire outstanding amount within <strong>24 (Twenty-Four) hours</strong> from receipt of this communication.</p>
  
  <p>Take further notice that a Police Complaint has already been filed before the competent authorities. Further, lawful visits may be undertaken by the Client’s authorised recovery representatives/field legal team at your registered/KYC address for verification, communication and lawful recovery of the outstanding dues, strictly in accordance with applicable law.</p>
  
  <p>Failure to comply within the stipulated period shall result in our Client pursuing all appropriate civil, criminal and recovery proceedings available under law, including invocation of arbitration, without any further notice or opportunity.</p>
  
  <p>Treat this as your final opportunity to resolve the matter.</p>
  
  <br />`;
    } else {
      emailBody = `<div style="font-family: Arial, sans-serif; font-size: 15px; color: #1f2937; line-height: 1.6; max-width: 650px;">
  <p>Dear ${caseDoc.defaulterName},</p>
  
  <p>Please find attached the Final Legal Notice issued on behalf of our client, <strong>${clientDisplayName}</strong>, regarding the outstanding amount pending against you.</p>
  
  <p>You are required to clear the outstanding amount of <strong>₹${caseDoc.stuckAmount.toLocaleString("en-IN")}</strong> within <strong>72 (Seventy-Two) Hours</strong> from receipt of this communication.</p>
  
  <p>Failing compliance, our client shall initiate appropriate civil and criminal proceedings, including filing a Police Complaint, without any further notice.</p>
  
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
  } else if (step === 4) {
    emailSubject = caseDoc.category === 'loan-recovery'
      ? `Final Demand Cum Legal Action Notice Prior to Commencement of Recovery Proceedings and Invocation of Arbitration - Ref: ${noticeRef}`
      : `Formal Criminal Police Complaint - Cheating, Criminal Breach of Trust & Dishonest Non-Payment - Ref: ${noticeRef}`;
    if (caseDoc.category === 'loan-recovery') {
      emailBody = `<div style="font-family: Arial, sans-serif; font-size: 15px; color: #1f2937; line-height: 1.6; max-width: 650px;">
  <p>Please find attached the FINAL DEMAND CUM LEGAL ACTION NOTICE PRIOR TO COMMENCEMENT OF RECOVERY PROCEEDINGS AND INVOCATION OF ARBITRATION, issued on behalf of <strong>${clientDisplayName}</strong>, having its office through ${complainantAddress}, regarding your outstanding dues of <strong>₹${caseDoc.stuckAmount.toLocaleString("en-IN")}/-</strong>.</p>
  
  <p>You are hereby called upon to clear the entire outstanding amount within <strong>24 (Twenty-Four) hours</strong> from receipt of this communication.</p>
  
  <p>Failing full payment within the stipulated period, our Client shall, without any further reminder or correspondence, proceed with appropriate legal remedies, including invocation of arbitration and/or civil recovery proceedings, along with any other action available under applicable law.</p>
  
  <p>You are further notified that any court/tribunal or other competent authority may issue formal notices, summons or process for service at the registered/KYC address furnished by you, in accordance with law. You shall remain responsible for complying with such process and appearing before the concerned authority wherever required.</p>
  
  <p>Treat this communication as the FINAL OPPORTUNITY to resolve the matter voluntarily. Failure to comply within 24 hours may result in immediate commencement of legal proceedings and additional costs and consequences as permissible under law.</p>
  
  <p>Kindly acknowledge receipt of this email and the attached notice.</p>
  
  <br />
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
    } else {
      emailBody = `To,
The Station House Officer,
${caseDoc.policeStationName}
${caseDoc.policeStationAddress}

Respected Sir/Madam,

On behalf of our client (Complainant), namely ${clientDisplayName}, we are formally submitting the fact-verified Criminal Police Complaint against the accused, ${caseDoc.defaulterName}, for offences of Cheating, Criminal Breach of Trust, and Dishonest Non-Payment under the Bharatiya Nyaya Sanhita (BNS).

Respective details of the Complainant & the Accused:
- Complainant (Client) Name: ${clientDisplayName}
- Complainant (Client) Email ID: ${complainantEmail}
- Accused (Defaulter) Name: ${caseDoc.defaulterName}
- Accused (Defaulter) Email ID: ${caseDoc.email}

Please find the completed and formal signed complaint PDF attached to this email for your immediate action, investigation, and summoning of the accused.

A copy of this communication is marked to both the Complainant and the Accused for their records.

Regards,
Legal Dispatch Desk
AMA Legal Solutions`;
    }
  }

  // Implantium notices to the accused name the accused in the subject
  if (caseDoc.category !== 'loan-recovery' && isImplantiumNotice({
    representeeId: caseDoc.representeeId ? String(caseDoc.representeeId) : undefined,
    isSpecialUser: Boolean(isSpecialUser),
    clientEmail: caseDoc.clientEmail,
    clientName: caseDoc.clientName,
  })) {
    emailSubject = implantiumNoticeSubject(step, caseDoc.defaulterName, noticeRef) || emailSubject;
  }

  const promises: Promise<boolean>[] = [];

  const isLoanRecovery = caseDoc.category === 'loan-recovery';
  // loan-recovery: step 2 (PC) is a police complaint to SHO
  // general-recovery: step 4 is a police complaint to SHO for normal users; AMA (special) accounts send it to the accused only
  const isLoanStep2Complaint = isLoanRecovery && step === 2;
  const isGeneralStep4Complaint = !isLoanRecovery && step === 4 && !isSpecialUser;
  const isComplaintStep = isLoanStep2Complaint || isGeneralStep4Complaint;

  // 1. Email Channel
  if (isEmailPending) {
    if (!isComplaintStep) {
      // Regular notice: send to accused only. Callers skip the email channel when the accused has no usable address.
      const toEmails = validEmails(caseDoc.email, caseDoc.email2).join(",");
      promises.push(toEmails ? sendNoticeEmail(toEmails, emailSubject, emailBody, pdfBuffer, pdfFilename, ccEmails) : Promise.resolve(false));
    } else {
      // Police complaint step: send to SHO + accused, CC client
      const toEmails = validEmails(caseDoc.policeStationEmail, caseDoc.email, caseDoc.email2);
      if (toEmails.length === 0) toEmails.push(ccEmails);
      const recipientTo = toEmails.join(", ");
      promises.push(sendNoticeEmail(recipientTo, emailSubject, emailBody, pdfBuffer, pdfFilename, ccEmails));
    }
  } else {
    promises.push(Promise.resolve(true));
  }

  // 2. WhatsApp Channel
  if (!isWhatsappPending) {
    promises.push(Promise.resolve(true));
  } else if (!isComplaintStep) {
    const watiSends = [
      sendNoticeWati(caseDoc.phone, caseDoc.defaulterName, caseDoc.stuckAmount, clientDisplayName)
    ];
    if (caseDoc.phone2) {
      watiSends.push(
        sendNoticeWati(caseDoc.phone2, caseDoc.defaulterName, caseDoc.stuckAmount, clientDisplayName)
      );
    }
    promises.push(
      Promise.all(watiSends).then(results => results.every(res => res === true))
    );
  } else {
    const watiSends = [
      sendPoliceComplaintWati(
        caseDoc.phone,
        caseDoc.defaulterName,
        caseDoc.policeStationName,
        caseDoc.stuckAmount,
        caseDoc.dueDate,
        clientDisplayName,
        caseDoc.email
      )
    ];
    if (caseDoc.phone2) {
      watiSends.push(
        sendPoliceComplaintWati(
          caseDoc.phone2,
          caseDoc.defaulterName,
          caseDoc.policeStationName,
          caseDoc.stuckAmount,
          caseDoc.dueDate,
          clientDisplayName,
          caseDoc.email
        )
      );
    }
    promises.push(
      Promise.all(watiSends).then(results => results.every(res => res === true))
    );
  }

  const results = await Promise.allSettled(promises);
  
  const emailSent = results[0].status === "fulfilled" ? results[0].value : !isEmailPending;
  const whatsappSent = results[1].status === "fulfilled" ? results[1].value : !isWhatsappPending;

  return { emailSent, whatsappSent };
}

// --- Main Request Handlers ---

export async function POST(req: NextRequest) {
  return handleDispatch(req);
}

export async function GET(req: NextRequest) {
  return handleDispatch(req);
}

async function handleDispatch(req: NextRequest) {
  const session = await getServerSession(authOptions);
  let userIdFilter: string | null = null;
  let isAuthorized = false;
  let forceCaseId: string | null = null;
  let representeeIdFilter: string | null = req.nextUrl.searchParams.get("representeeId");

  let forceCaseIds: string[] = [];
  if (req.method === "POST") {
    try {
      const bodyJson = await req.json();
      if (bodyJson?.forceCaseId) {
        forceCaseId = bodyJson.forceCaseId;
      }
      if (Array.isArray(bodyJson?.forceCaseIds) && bodyJson.forceCaseIds.length > 0) {
        forceCaseIds = bodyJson.forceCaseIds;
      }
      if (bodyJson?.representeeId) {
        representeeIdFilter = bodyJson.representeeId;
      }
    } catch (e) {
      // Ignore if no JSON body
    }
  }

  const { db } = await getDbAndBucket("fs");

  if (session && (session.user as any)?.id) {
    const sessionUserId = (session.user as any).id;
    const sessionUserRole = (session.user as any).role;
    const sessionUserEmail = (session.user as any).email;

    if (sessionUserId === "admin-env-root" || sessionUserRole === "admin" || sessionUserEmail === "admin@legalrecovery.in") {
      isAuthorized = true;
      // If representeeId is provided, filter by it
      if (representeeIdFilter) {
        let repObjId: any = representeeIdFilter;
        try { repObjId = new ObjectId(representeeIdFilter); } catch (e) {}
        // will be applied to query below
      }
    } else {
      let userDoc: any = null;
      try {
        userDoc = await db.collection("users").findOne({ _id: new ObjectId(sessionUserId) });
      } catch (e) {}
      if (userDoc && (userDoc.phone?.replace(/\D/g, '').endsWith('8700343611') || userDoc.phone?.replace(/\D/g, '').endsWith('8130104447'))) {
        userIdFilter = sessionUserId;
        isAuthorized = true;
      }
    }
  }

  // Authorization validation for production environments
  if (!isAuthorized && process.env.NODE_ENV === "production") {
    const authHeader = req.headers.get("Authorization");
    const cronSecret = process.env.CRON_SECRET;
    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "Unauthorized cron request." }, { status: 401 });
    }
  }
  const now = new Date();

  try {
    await alertDispatchFailures(await recoverInterruptedDispatches(db, now));

    // Scheduled runs also email the dispatcher each finished lot of Actoloan / Implantium notices.
    // It never throws, and runs before the sending limits below so a paused queue cannot hold it back.
    if (!forceCaseId && forceCaseIds.length === 0 && !userIdFilter && !representeeIdFilter) {
      await sendAutoDispatchLots(db, now);
    }

    // ZeptoMail has no small hourly cap, so the hourly limit and send spacing apply only to the Zoho Mail API
    const usingZepto = isZeptoMailConfigured();
    // One case forced by an admin is exempt from the volume guards
    const enforceSendLimits = !forceCaseId;
    let sendBudget = Infinity;
    if (enforceSendLimits) {
      const pausedMessage = (await isEmailBreakerOpen(db, now))
        ? "Notice sending is paused for up to 1 hour after repeated email failures."
        : null;
      if (!pausedMessage && !usingZepto) sendBudget = await getHourlySendBudget(db, now);
      if (pausedMessage || sendBudget === 0) {
        return NextResponse.json({
          success: true,
          processed: 0,
          deferred: true,
          message: pausedMessage || "The hourly sending limit has been reached. Due notices will go out automatically.",
        });
      }
    }

    // 1. Fetch cases that have a timeline step due or needing retry
    const query: any = {
      status: "active",
    };
    if (representeeIdFilter) {
      if (representeeIdFilter === "self" || representeeIdFilter === "direct") {
        query.$or = [{ representeeId: { $exists: false } }, { representeeId: null }, { representeeId: "" }];
      } else {
        let rId: any = representeeIdFilter;
        try { rId = new ObjectId(representeeIdFilter); } catch (e) {}
        query.$or = [{ representeeId: rId }, { representeeId: representeeIdFilter }];
      }
    }
    const hasForceCases = Boolean(forceCaseId) || forceCaseIds.length > 0;
    if (forceCaseId) {
      query._id = new ObjectId(forceCaseId);
      query.timeline = {
        $elemMatch: {
          status: { $in: ["pending", "scheduled", "partially_delivered", "failed", "failed_permanent"] }
        }
      };
    } else if (forceCaseIds.length > 0) {
      const objIds = forceCaseIds.map((id: string) => {
        try { return new ObjectId(id); } catch (e) { return id; }
      });
      query._id = { $in: objIds };
      query.timeline = {
        $elemMatch: {
          status: { $in: ["pending", "scheduled", "partially_delivered", "failed", "failed_permanent"] }
        }
      };
    } else if (userIdFilter) {
      // Forceful dispatch for special user: ignore scheduledAt date check
      query.userId = new ObjectId(userIdFilter);
      query.timeline = {
        $elemMatch: {
          status: { $in: ["pending", "scheduled", "partially_delivered", "failed"] }
        }
      };
    } else {
      // Standard cron queue: enforce scheduledAt date check
      query.timeline = {
        $elemMatch: {
          status: { $in: ["scheduled", "partially_delivered", "failed"] },
          scheduledAt: { $lte: now.toISOString() }
        }
      };
    }

    const limit = forceCaseIds.length > 0 ? Math.max(100, forceCaseIds.length) : (userIdFilter ? 100 : BATCH_SIZE);
    const casesToProcess = await db.collection("cases").find(query).limit(limit).toArray();

    console.log(`[Queue Processor] Found ${casesToProcess.length} cases due for dispatch.`);

    let processedCount = 0;
    let dispatchesStarted = 0;
    let lastDispatchAt = 0;
    let consecutiveEmailFailures = 0;
    let breakerOpened = false;
    let deferred = false;
    const permanentFailures: DispatchFailure[] = [];

    const paceNextDispatch = async () => {
      const waitMs = lastDispatchAt + MIN_SEND_GAP_MS - Date.now();
      if (!usingZepto && lastDispatchAt > 0 && waitMs > 0) {
        await new Promise(resolve => setTimeout(resolve, waitMs));
      }
      lastDispatchAt = Date.now();
      dispatchesStarted++;
    };

    const trackEmailOutcome = (emailSent: boolean) => {
      consecutiveEmailFailures = emailSent ? 0 : consecutiveEmailFailures + 1;
    };

    const loanPdfRenderer = createLoanPdfRenderer();
    let stopDispatching = false;

    const processCase = async (caseDoc: any): Promise<void> => {
      if (stopDispatching) return;
      if (dispatchesStarted >= sendBudget || Date.now() - now.getTime() > RUN_TIME_BUDGET_MS) {
        deferred = true;
        stopDispatching = true;
        return;
      }

      if (enforceSendLimits && consecutiveEmailFailures >= EMAIL_BREAKER_THRESHOLD) {
        stopDispatching = true;
        deferred = true;
        if (!breakerOpened) {
          breakerOpened = true;
          await openEmailBreaker(db, now);
          console.error(`[Queue Processor] ${consecutiveEmailFailures} emails failed in a row. Pausing notice sending.`);
        }
        return;
      }

      const stepIndex = (caseDoc.currentStep || 1) - 1;
      if (stepIndex < 0 || stepIndex > 3 || !caseDoc.timeline) {
        console.warn(`[Queue Processor] Case ${caseDoc.caseId} has an invalid step configuration.`);
        return;
      }

      const activeStep = caseDoc.timeline[stepIndex];

      // Verify the step is actually due and not locked
      const isDue = hasForceCases ||
                    activeStep.status === "pending" ||
                    activeStep.status === "scheduled" || 
                    activeStep.status === "partially_delivered" || 
                    activeStep.status === "failed";

      const isTimePassed = hasForceCases || userIdFilter ? true : (new Date(activeStep.scheduledAt) <= now);

      if (!isDue || !isTimePassed) {
        return;
      }

      // 2. Concurrency Control: Acquire an atomic lock on the step
      const lockResult = await db.collection("cases").updateOne(
        {
          _id: caseDoc._id,
          status: "active",
          currentStep: caseDoc.currentStep,
          [`timeline.${stepIndex}.status`]: activeStep.status
        },
        {
          $set: {
            [`timeline.${stepIndex}.status`]: "processing",
            [`timeline.${stepIndex}.lockedAt`]: now.toISOString()
          }
        }
      );

      if (lockResult.modifiedCount === 0) {
        console.log(`[Queue Processor] Lock skipped/already acquired for Case ${caseDoc.caseId}`);
        return;
      }

      processedCount++;

      // Fetch client profile securely
      let userQueryId: any = caseDoc.userId;
      if (typeof caseDoc.userId === 'string' && ObjectId.isValid(caseDoc.userId)) {
        try {
          userQueryId = new ObjectId(caseDoc.userId);
        } catch (e) {}
      }
      const clientUser = await db.collection("users").findOne({ _id: userQueryId });
      const clientDisplayName = caseDoc.clientName || clientUser?.name || clientUser?.companyName || "Tech AMA";
      const isSpecialUser = clientUser?.phone?.replace(/\D/g, '').endsWith('8700343611') || clientUser?.phone?.replace(/\D/g, '').endsWith('8130104447');

      console.log(`[Queue Processor] Processing Case: ${caseDoc.caseId}, Step: ${caseDoc.currentStep}`);

      // For loan-recovery: Step 2 is a police complaint (suffix C2), Steps 1,3,4 are notices (N1, N3, N4)
      // For general-recovery: Steps 1-3 are notices (N1-N3), Step 4 is police complaint to SHO (C4)
      const isLoanRecovery = caseDoc.category === 'loan-recovery';
      const isLoanStep2Complaint = isLoanRecovery && caseDoc.currentStep === 2;
      const isGeneralStep4Complaint = !isLoanRecovery && caseDoc.currentStep === 4;
      const suffix = isLoanStep2Complaint ? "C2" : (isGeneralStep4Complaint ? "C4" : `N${caseDoc.currentStep}`);
      const noticeRef = `${caseDoc.caseId}-${suffix}`;

      // loan-recovery Step 2 is a police complaint — handled in the notice block above via isLoanStep2Complaint flag
      // general-recovery Step 4 OR loan-recovery Step 4 (third notice, treated as final notice to accused)
      // Handle Step 4 for general-recovery as a police complaint to SHO
      // Handle Step 4 for loan-recovery as a third notice to accused (NOT a complaint)
      // loan-recovery Step 4 = third notice to accused, handled in the notices block above (currentStep <= 4)
      // This branch handles ONLY general-recovery Step 4 (police complaint)
      // No additional routing needed here — loan-recovery Steps 2, 3, 4 all go through currentStep <= 4 block

      // Handle Step 1, 2, or 3 (Accused Notices) and loan-recovery Step 4 (Third Notice)
      if (!isGeneralStep4Complaint) {
        const complainantEmail = caseDoc.clientEmail || clientUser?.email || caseDoc.clientEmail;
        const complainantPhone = caseDoc.clientPhone || clientUser?.phone || caseDoc.clientPhone;
        const complainantAddress = caseDoc.clientAddress || clientUser?.address || caseDoc.clientAddress;

        // Generate PDF Buffer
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
            step: caseDoc.currentStep,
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
            noticeRef,
            isSpecialUser: isSpecialUser,
            representeeId: caseDoc.representeeId ? String(caseDoc.representeeId) : undefined,
            category: caseDoc.category || 'general-recovery',
            clientAuthRepName: sanitizeField(caseDoc.clientAuthRepName),
            clientAuthRepPhone: sanitizeField(caseDoc.clientAuthRepPhone),
          };
          
          if (caseDoc.category === 'loan-recovery') {
            pdfBuffer = await loanPdfRenderer.render(pdfParams);
          } else {
            pdfBuffer = await generateNoticePDFBuffer(pdfParams);
          }
        } catch (pdfErr: any) {
          console.error(`[Queue Processor] PDF Generation error for Case ${caseDoc.caseId}:`, pdfErr);
          
          // Revert step status back to allow future retries
          const failure = await recordFailedDispatchAttempt(db, caseDoc, stepIndex, "failed", `PDF generation failed: ${pdfErr.message}.`, now);
          if (failure) permanentFailures.push(failure);
          return;
        }

        const cleanDefaulterName = caseDoc.defaulterName.replace(/[^a-zA-Z0-9]/g, "_");
        const pdfFilename = `${cleanDefaulterName}_Notice_${formatDateString(now)}.pdf`;

        // A notice to an accused with no usable email address goes by WhatsApp only.
        // Police complaints still go to the SHO by email, so they are never skipped.
        const accusedEmails = validEmails(caseDoc.email, caseDoc.email2);
        const emailSkipped = !isLoanStep2Complaint && accusedEmails.length === 0;

        // Determine if we need to dispatch to both or just retry failed channels
        const isEmailPending = !emailSkipped && !activeStep.delivery?.email;
        const isWhatsappPending = !activeStep.delivery?.whatsapp;

        let emailSent = !isEmailPending;
        let whatsappSent = !isWhatsappPending;

        // The client is always copied; a client email also saved in the case's CC list is not copied twice.
        const combinedCcEmails = validEmails(complainantEmail, caseDoc.ccEmails).join(",");

        await paceNextDispatch();
        try {
          const dispatchRes = await sendAccusedDispatch(
            caseDoc,
            caseDoc.currentStep,
            pdfBuffer,
            pdfFilename,
            clientDisplayName,
            complainantEmail,
            isEmailPending,
            isWhatsappPending,
            noticeRef,
            combinedCcEmails,
            sanitizeField(complainantAddress),
            isSpecialUser
          );
          emailSent = dispatchRes.emailSent;
          whatsappSent = dispatchRes.whatsappSent;
        } catch (dispatchErr) {
          console.error(`[Queue Processor] Dispatch error for Case ${caseDoc.caseId}:`, dispatchErr);
        }
        if (!emailSkipped) trackEmailOutcome(emailSent);

        // The notice counts as delivered once email went out, or WhatsApp when there is no email to send to
        const primaryDelivered = emailSkipped ? whatsappSent : emailSent;

        await db.collection("cases").updateOne(
          { _id: caseDoc._id },
          {
            $set: {
              [`timeline.${stepIndex}.delivery`]: emailSkipped
                ? { email: false, emailSkipped: true, whatsapp: whatsappSent }
                : { email: emailSent, whatsapp: whatsappSent }
            }
          }
        );

        // Auditing Ledger
        const ledgerEntry = {
          caseId: caseDoc.caseId,
          dbId: caseDoc._id,
          step: caseDoc.currentStep,
          noticeRef,
          recipientEmail: caseDoc.email2 ? `${caseDoc.email}, ${caseDoc.email2}` : caseDoc.email,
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

        // Timeline Scheduling formatting
        const formatTimelineDate = (d: Date) => {
          return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
        };

        if (primaryDelivered) {
          // --- PRIMARY CHANNEL DELIVERED SUCCESSFULLY ---
          const clientEmail = caseDoc.clientEmail || clientUser?.email || caseDoc.clientEmail || "";
          const clientPhone = caseDoc.clientPhone || clientUser?.phone || caseDoc.clientPhone || "";

          if (isEmailPending || emailSkipped) {
            console.log(`[Queue Processor] Notice delivered. Dispatching client updates inline.`);
            try {
              // loan-recovery Step 2 is a police complaint — use police complaint client notification
              if (isLoanRecovery && caseDoc.currentStep === 2) {
                await logPoliceComplaintClientNotification(
                  db,
                  caseDoc,
                  clientDisplayName,
                  clientEmail,
                  noticeRef
                );
              } else {
                const clientNotifRes = await sendAndLogClientNotification(
                  db,
                  caseDoc,
                  caseDoc.currentStep,
                  clientDisplayName,
                  clientEmail,
                  clientPhone,
                  noticeRef
                );
                console.log(`[Queue Processor] Client notifications result: Email=${clientNotifRes.emailSent}, WhatsApp=${clientNotifRes.watiSent}`);
              }
            } catch (notifErr) {
              console.error(`[Queue Processor] Non-blocking client notification error:`, notifErr);
            }
          }

          const nextStep = caseDoc.currentStep + 1;

          // Interval to next step:
          // loan-recovery:
          //   after N1  (step 1) → +3 days to reach PC on Day 3
          //   after PC  (step 2) → +4 days to reach N3 on Day 7 from case start
          //   after N3  (step 3) → +7 days to reach N4 on Day 14 from case start
          // general-recovery: always +7 days
          let nextIntervalDays = 7;
          if (isLoanRecovery && caseDoc.currentStep === 1) {
            nextIntervalDays = 3; // N1 → PC: 3 days
          } else if (isLoanRecovery && caseDoc.currentStep === 2) {
            nextIntervalDays = 4; // PC → N3: Day 3 + 4 = Day 7 from case start
          }
          const nextScheduledTime = new Date(now.getTime() + nextIntervalDays * 24 * 60 * 60 * 1000);

          const updateDoc: any = {
            currentStep: nextStep,
            updatedAt: now.toISOString(),
            [`timeline.${stepIndex}.status`]: "completed",
            [`timeline.${stepIndex}.completedAt`]: now.toISOString(),
            [`timeline.${stepIndex}.date`]: formatTimelineDate(now),
            [`timeline.${stepIndex}.description`]: isLoanRecovery && caseDoc.currentStep === 2
              ? `Police Complaint dispatched to SHO (${caseDoc.policeStationEmail || 'No Email'}) & accused (${caseDoc.email}) with client in CC.`
              : emailSkipped
                ? "Dispatched via WhatsApp (no email address on file)"
                : "Dispatched via Email & WhatsApp",
          };

          // If there is a next step, unlock and schedule it
          if (nextStep <= 4) {
            const intervalLabel = isLoanRecovery && caseDoc.currentStep === 1 ? "3 days"
              : isLoanRecovery && caseDoc.currentStep === 2 ? "4 days"
              : "7 days";
            updateDoc[`timeline.${stepIndex + 1}.status`] = "scheduled";
            updateDoc[`timeline.${stepIndex + 1}.scheduledAt`] = nextScheduledTime.toISOString();
            updateDoc[`timeline.${stepIndex + 1}.date`] = formatTimelineDate(nextScheduledTime);
            updateDoc[`timeline.${stepIndex + 1}.timeRemaining`] = `${intervalLabel} remaining`;

            if (!isLoanRecovery && nextStep === 4) {
              updateDoc[`timeline.${stepIndex + 1}.description`] = `Police Complaint draft shared with client — dispatching to SHO`;
            } else if (isLoanRecovery && nextStep === 2) {
              updateDoc[`timeline.${stepIndex + 1}.description`] = `Police Complaint dispatched to SHO — 3 days after first notice`;
            } else {
              updateDoc[`timeline.${stepIndex + 1}.description`] = `Dispatched ${intervalLabel} after previous step`;
            }
          }

          await db.collection("cases").updateOne({ _id: caseDoc._id }, { $set: updateDoc });
          console.log(`[Queue Processor] Case ${caseDoc.caseId} Notice ${caseDoc.currentStep} successfully completed. Next scheduled: ${nextScheduledTime}`);

          await notifyDispatcherOfNotice(db, caseDoc, caseDoc.currentStep);
        } else {
          // --- PRIMARY CHANNEL FAILED ---
          // Skip client notifications, update step retry counters, schedule retry
          const failure = await recordFailedDispatchAttempt(
            db,
            caseDoc,
            stepIndex,
            !emailSkipped && whatsappSent ? "partially_delivered" : "failed",
            emailSkipped
              ? `WhatsApp Failed. No email address on file.`
              : `Primary Email Failed. WhatsApp Sent: ${whatsappSent}.`,
            now
          );
          if (failure) permanentFailures.push(failure);

          console.warn(`[Queue Processor] ${emailSkipped ? "WhatsApp" : "Primary email"} failed for Case ${caseDoc.caseId}. Skipped client notifications.`);
        }

      } else if (caseDoc.currentStep === 4) {
        const clientEmail = caseDoc.clientEmail || clientUser?.email || caseDoc.clientEmail;
        
        // Check if PC is disabled: explicit per-case toggle takes precedence, otherwise fallback to user preference
        const sendComplaints = clientUser?.sendPoliceComplaints !== false;
        const shouldSkipPolice = typeof caseDoc.skipPoliceComplaint === "boolean"
          ? caseDoc.skipPoliceComplaint === true
          : !sendComplaints;

        if (shouldSkipPolice) {
          console.log(`[Queue Processor] Police complaint toggle is OFF for case ${caseDoc.caseId} (perCase=${caseDoc.skipPoliceComplaint}, userPreference=${sendComplaints}). Skipping dispatch.`);
          
          await db.collection("cases").updateOne(
            { _id: caseDoc._id },
            {
              $set: {
                status: "completed",
                updatedAt: now.toISOString(),
                "timeline.3.status": "completed",
                "timeline.3.completedAt": now.toISOString(),
                "timeline.3.date": formatDateString(now),
                "timeline.3.description": "Police Complaint skipped as per advocate preference (Police complaints toggle off)."
              }
            }
          );
          
          // Create a mock dispatch log entry so it's documented
          const ledgerEntry = {
            caseId: caseDoc.caseId,
            dbId: caseDoc._id,
            step: 4,
            noticeRef,
            recipientTo: "None (Skipped)",
            clientCc: clientEmail || "None",
            dispatchedAt: new Date().toISOString(),
            channels: {
              email: {
                status: "success",
                error: "Skipped (Police complaints toggle off)"
              },
              whatsapp: {
                status: "success",
                error: "Skipped (Police complaints toggle off)"
              }
            }
          };
          await db.collection("dispatch_logs").insertOne(ledgerEntry);
          
          return;
        }

        // Step 4: SHO Criminal Police Complaint (Direct Email to SHO & Accused, CC Client)
        if (!clientEmail) {
          console.error(`[Queue Processor] Client email missing for Case ${caseDoc.caseId}`);
          const failure = await recordFailedDispatchAttempt(db, caseDoc, 3, "failed", "Client email not found.", now);
          if (failure) permanentFailures.push(failure);
          return;
        }

        const complainantEmail = caseDoc.clientEmail || clientUser?.email || caseDoc.clientEmail;
        const complainantPhone = caseDoc.clientPhone || clientUser?.phone || caseDoc.clientPhone;
        const complainantAddress = caseDoc.clientAddress || clientUser?.address || caseDoc.clientAddress;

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
            step: 4,
            clientName: clientDisplayName,
            clientEmail: complainantEmail,
            clientPhone: complainantPhone,
            clientAddress: sanitizeField(complainantAddress),
            invoiceNo: sanitizeField(caseDoc.invoiceNo || caseDoc.invoices?.[0]?.invoiceNo),
            invoiceDate: sanitizeField(caseDoc.invoiceDate),
            invoices: caseDoc.invoices,
            noticeRef,
            isSpecialUser: isSpecialUser,
            representeeId: caseDoc.representeeId ? String(caseDoc.representeeId) : undefined,
            category: caseDoc.category || 'general-recovery',
            clientAuthRepName: sanitizeField(caseDoc.clientAuthRepName),
            clientAuthRepPhone: sanitizeField(caseDoc.clientAuthRepPhone),
          };
          
          if (caseDoc.category === 'loan-recovery') {
            pdfBuffer = await loanPdfRenderer.render(pdfParams);
          } else {
            pdfBuffer = await generateNoticePDFBuffer(pdfParams);
          }
        } catch (pdfErr: any) {
          console.error(`[Queue Processor] Step 4 PDF Generation failed for Case ${caseDoc.caseId}:`, pdfErr);
          const failure = await recordFailedDispatchAttempt(db, caseDoc, 3, "failed", `PDF generation failed: ${pdfErr.message}.`, now);
          if (failure) permanentFailures.push(failure);
          return;
        }

        const cleanDefaulterName = caseDoc.defaulterName.replace(/[^a-zA-Z0-9]/g, "_");
        const pdfFilename = `${cleanDefaulterName}_Police_Complaint_${formatDateString(now)}.pdf`;

        const combinedCcEmails = validEmails(clientEmail, caseDoc.ccEmails).join(",");

        // AMA accounts send step 4 to the accused only, so it goes by WhatsApp alone when the accused has no usable email
        const accusedEmails = validEmails(caseDoc.email, caseDoc.email2);
        const emailSkipped = Boolean(isSpecialUser) && accusedEmails.length === 0;

        const isEmailPending = !emailSkipped && !activeStep.delivery?.email;
        const isWhatsappPending = !activeStep.delivery?.whatsapp;

        let emailSent = !isEmailPending;
        let whatsappSent = !isWhatsappPending;
        await paceNextDispatch();
        try {
          const dispatchRes = await sendAccusedDispatch(
            caseDoc,
            4,
            pdfBuffer,
            pdfFilename,
            clientDisplayName,
            clientEmail,
            isEmailPending,
            isWhatsappPending,
            noticeRef,
            combinedCcEmails,
            sanitizeField(complainantAddress),
            isSpecialUser
          );
          emailSent = dispatchRes.emailSent;
          whatsappSent = dispatchRes.whatsappSent;
        } catch (dispatchErr) {
          console.error(`[Queue Processor] Step 4 Dispatch error for Case ${caseDoc.caseId}:`, dispatchErr);
        }
        if (!emailSkipped) trackEmailOutcome(emailSent);

        const step4Delivered = emailSkipped ? whatsappSent : emailSent && whatsappSent;

        await db.collection("cases").updateOne(
          { _id: caseDoc._id },
          {
            $set: {
              "timeline.3.delivery": emailSkipped
                ? { email: false, emailSkipped: true, whatsapp: whatsappSent }
                : { email: emailSent, whatsapp: whatsappSent }
            }
          }
        );

        const toEmails = isSpecialUser ? [...accusedEmails] : validEmails(caseDoc.policeStationEmail, caseDoc.email);
        if (toEmails.length === 0) toEmails.push(emailSkipped ? "None (no email address on file)" : clientEmail);
        const recipientTo = toEmails.join(", ");

        const ledgerEntry = {
          caseId: caseDoc.caseId,
          dbId: caseDoc._id,
          step: 4,
          noticeRef,
          recipientTo: recipientTo,
          clientCc: clientEmail,
          dispatchedAt: new Date().toISOString(),
          channels: {
            email: emailSkipped
              ? { status: "skipped", error: NO_EMAIL_ON_FILE }
              : {
                  status: emailSent ? "success" : "failed",
                  error: emailSent ? null : `Direct SHO/Accused send failed`
                },
            whatsapp: {
              status: whatsappSent ? "success" : "failed",
              error: whatsappSent ? null : "WATI complaint broadcast failed"
            }
          }
        };
        await db.collection("dispatch_logs").insertOne(ledgerEntry);

        if (step4Delivered) {
          try {
            await logPoliceComplaintClientNotification(
              db,
              caseDoc,
              clientDisplayName,
              clientEmail,
              noticeRef
            );
          } catch (notifErr) {
            console.error(`[Queue Processor] Step 4 client notification logging error:`, notifErr);
          }

          await db.collection("cases").updateOne(
            { _id: caseDoc._id },
            {
              $set: {
                status: "completed",
                updatedAt: now.toISOString(),
                "timeline.3.status": "completed",
                "timeline.3.completedAt": now.toISOString(),
                "timeline.3.date": formatDateString(now),
                "timeline.3.description": emailSkipped
                  ? "Final notice sent to accused via WhatsApp (no email address on file)."
                  : `Complaint sent directly to SHO (${caseDoc.policeStationEmail || 'No Email'}) & accused (${caseDoc.email}${caseDoc.email2 ? `, ${caseDoc.email2}` : ''}) with client in CC. WhatsApp notice sent to accused.`
              }
            }
          );
          console.log(`[Queue Processor] Step 4 Completed. Case ${caseDoc.caseId} fully completed!`);
        } else {
          const failure = await recordFailedDispatchAttempt(
            db,
            caseDoc,
            3,
            !emailSkipped && (emailSent || whatsappSent) ? "partially_delivered" : "failed",
            emailSkipped
              ? `WhatsApp Failed. No email address on file.`
              : `SHO/Accused dispatch failed. Email Sent: ${emailSent}, WhatsApp Sent: ${whatsappSent}.`,
            now
          );
          if (failure) permanentFailures.push(failure);
          console.warn(`[Queue Processor] Step 4 dispatch failed for Case ${caseDoc.caseId}`);
        }
      }
    };

    // Workers take cases off a shared queue so several are dispatched at once under ZeptoMail
    const pending = [...casesToProcess];
    const workerCount = Math.max(1, Math.min(usingZepto ? ZEPTO_DISPATCH_CONCURRENCY : 1, pending.length));
    try {
      await Promise.all(Array.from({ length: workerCount }, async () => {
        while (!stopDispatching && pending.length > 0) {
          const caseDoc = pending.shift();
          try {
            await processCase(caseDoc);
          } catch (caseErr) {
            // The step stays locked as "processing"; recoverInterruptedDispatches schedules a retry on a later run
            console.error(`[Queue Processor] Unexpected error for Case ${caseDoc?.caseId}:`, caseErr);
          }
        }
      }));
    } finally {
      await loanPdfRenderer.close();
    }

    // ZeptoMail copies of notices land in the mailbox Inbox; file them in Sent.
    // Copies still in transit when a run ends are picked up by the next run (the cron runs every 15 minutes).
    if (usingZepto) await fileSentCopiesInSentFolder();

    await alertDispatchFailures(permanentFailures, breakerOpened);

    return NextResponse.json({
      success: true,
      processed: processedCount,
      deferred,
      // Tells the batch screen it may send several groups at once (no hourly limit or send spacing to respect)
      parallelSafe: usingZepto,
      message: deferred
        ? `Processed ${processedCount} notices. The rest were held back to stay within sending limits and can be sent later.`
        : `Successfully processed ${processedCount} notices.`
    });

  } catch (error: any) {
    console.error("[Queue Processor] Global error in queue:", error);
    return NextResponse.json({ error: "Internal queue runner error: " + error.message }, { status: 500 });
  }
}
