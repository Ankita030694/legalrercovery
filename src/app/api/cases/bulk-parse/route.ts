import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { getDbAndBucket } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import OpenAI from "openai";
import { completeAddress } from "@/lib/complete-address";
import { readCasesFromReply, runWithLimit, splitPasteIntoBatches, takeCcLines } from "@/lib/bulk-parse-batches";
import { validEmails } from "@/lib/recipient-emails";

export const dynamic = "force-dynamic";
// Large pastes are parsed in several ChatGPT calls, which can take a few minutes in all.
export const maxDuration = 300;

export async function POST(req: NextRequest) {
  try {
    // 1. Authenticate user
    const session = await getServerSession(authOptions);
    if (!session || !(session.user as any).id) {
      return NextResponse.json({ error: "Unauthorized. Please log in first." }, { status: 401 });
    }

    const { db } = await getDbAndBucket("fs");
    const sessionUserId = (session.user as any).id;
    const userRole = (session.user as any).role;
    const userEmail = (session.user as any).email;
    const isAdmin = sessionUserId === "admin-env-root" || userRole === "admin" || userEmail === "admin@legalrecovery.in";

    if (!isAdmin) {
      let userIdObj: ObjectId;
      try {
        userIdObj = new ObjectId(sessionUserId);
      } catch (e) {
        return NextResponse.json({ error: "Invalid user session ID" }, { status: 400 });
      }
      const user = await db.collection("users").findOne({ _id: userIdObj });
      if (!user || user.hasUnlimitedCases !== true) {
        return NextResponse.json({ error: "Access denied. Only advocate profiles can use bulk recovery features." }, { status: 403 });
      }
    }

    const apiKey = process.env.HELLO_DROP_CHOO;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API configuration secret is not set." },
        { status: 500 }
      );
    }

    const body = await req.json();
    const { text, category } = body;

    if (!text || !text.trim()) {
      return NextResponse.json({ error: "No text data provided." }, { status: 400 });
    }

    // 3. Call OpenAI to parse the text
    const openai = new OpenAI({
      apiKey: apiKey,
    });

    const generalSystemPrompt = `
      **Crucial Guidelines for Handling Tabular Spreadsheet Data:**
      1. **STRICT HORIZONTAL ROW ALIGNMENT**: The text is an Excel paste. You MUST process the text strictly row-by-row. DO NOT attempt to solve a jigsaw puzzle by matching invoice dates to due dates across different rows. If an invoice number and an amount appear on Row 1, they belong together. If an invoice number and an amount appear on Row 2, they belong together.
      
      2. **Amounts**:
      The amount listed on the FIRST row is ONLY the amount for the very first invoice.
      The amount on the SECOND row is ONLY the amount for the second invoice, and so on.
      Do NOT attempt to calculate any grand totals yourself. Extract the exact specific amount for each invoice.
      
      3. **Inheritance for Merged/Sparse Cells**: In tabular data, subsequent rows for the same defaulter will have blank name/contact columns but will contain additional invoices and their corresponding amounts. You MUST group all these subsequent invoices under the same defaulter.
      4. **Group by Defaulter**: You MUST group all invoices and amounts for a single defaulter into a SINGLE case object. Do NOT create separate case objects for the same defaulter.
      5. **Date Years**: If a due date is missing a year (e.g. "25-Sep"), infer the year from the corresponding invoice date on the same line, or the surrounding context.
      
      **Schema Details**:
      For EACH individual case, extract the following:
      - defaulterName: Legal name of the individual or clinic/company (e.g. "Dr. Amrita Sharma", "Ladivya Dental Clinic").
      - entityType: "Company" or "Individual" (infer from name, e.g. names starting with "Dr." or individuals are "Individual", clinics/shops/corporates are "Company").
      - phone: A 10-digit primary phone number, cleaned of spaces/hyphens (e.g. "9716030793"). If multiple, extract the first one here.
      - phone2: An optional secondary phone number, if available.
      - email: Primary email of the defaulter. Crucially, you MUST identify and rectify obvious domain typos in email addresses (e.g., "ggmail.com", "gamil.com", "gmial.com", "gmal.com" should be corrected to "gmail.com").
      - email2: An optional secondary email, if available (also rectifying obvious domain typos).
      - ccEmails: Extract any emails designated as CC (carbon copy). If CC emails are provided globally for the entire batch in the text (e.g. "cc emails: a@b.com, c@d.com"), you MUST apply these same CC emails to EVERY single case you extract. Combine multiple CC emails with a comma. Return empty string if none found.
      - address: Complete physical address of the defaulter.
      - state: Standardized Indian State or UT name matching the address (e.g. "Haryana", "Maharashtra", "Madhya Pradesh"). Extract this from the address or state column.
      - dueDate: The earliest or most relevant payment due date in "YYYY-MM-DD" format. Handle formats like '30.06.2026', '24-Nov' (infer year from context/invoice date). Dates in the future are ACCEPTABLE.
      - invoices: An array of objects representing each individual invoice, containing:
          - invoiceNo: A string representation of the invoice number.
          - invoiceDate: The invoice date in "YYYY-MM-DD" format. Set to null if not present.
          - dueDate: The payment due date of this specific invoice in "YYYY-MM-DD" format. Set to null if not present.
          - amount: The specific outstanding amount for this invoice as a number. Clean all commas and currency symbols.

      **Return ONLY a valid JSON object with this exact structure**:
      {
        "cases": [
          {
            "defaulterName": "...",
            "entityType": "...",
            "phone": "...",
            "phone2": "...",
            "email": "...",
            "email2": "...",
            "ccEmails": "...",
            "address": "...",
            "state": "...",
            "dueDate": "YYYY-MM-DD",
            "invoices": [
              {
                "invoiceNo": "INV-001",
                "invoiceDate": "YYYY-MM-DD",
                "dueDate": "YYYY-MM-DD",
                "amount": 1234.56
              }
            ]
          }
        ]
      }
    `;

    const loanRecoverySystemPrompt = `
      **Crucial Guidelines for Handling Loan Recovery Tabular Spreadsheet Data:**
      1. **STRICT HORIZONTAL ROW ALIGNMENT**: The text is an Excel paste. You MUST process the text strictly row-by-row.
      
      2. **Amounts**:
      Extract the exact specific outstanding loan amount for each borrower. When the sheet has a "Repayment Amount" column, that is the outstanding amount, and the smaller "Loan Amount" / "Disbursed Amount" is the disbursedAmount.
      Ignore any "Overdue Days" / "DPD" column: overdue days are calculated by the system from the repayment date.
      
      3. **Inheritance for Merged/Sparse Cells**: In tabular data, subsequent rows for the same borrower will have blank name/contact columns but will contain additional loans and their corresponding amounts. You MUST group all these subsequent loans under the same borrower.
      4. **Group by Borrower**: You MUST group all loans and amounts for a single borrower into a SINGLE case object. Do NOT create separate case objects for the same borrower.
      5. **Date Years**: If a date is missing a year, infer the year from the corresponding context.
      6. **Dates are day-first**: Every date in a lender sheet is DD/MM/YYYY or DD-MM-YYYY (31/08/2026 is 31 August 2026, 01/10/2026 is 1 October 2026). NEVER read them month-first.
      7. **Rows pasted without a header line**: Lender sheets are often pasted without headers. The standard column order is:
         Loan ID | Borrower Name | Mobile | Email | PAN | Disbursement Date | Disbursed Amount | Repayment Amount | Repayment Date | Current Address | Pincode | City | State | Permanent Address | Pincode | City | State | Overdue Days
         In such a row the FIRST date is the disbursement date and the SECOND date is the repayment date. The FIRST amount is the disbursed amount and the SECOND amount (the larger one) is the repayment amount. The small whole number at the very end of the row is the overdue days and MUST be ignored. When a header line is present, follow the headers instead.
      8. **PAN**: A 10-character code shaped like ABCDE1234F is the borrower's PAN. It is NOT a loan ID, phone number or reference. Do not put it in any field.
      9. **Two addresses**: When a row has both a current/communication address and a permanent address (each followed by its own pincode, city and state), use the FIRST (current) address as the address and take the state from it. Do NOT merge the two addresses and do NOT use the permanent address.
      
      **Schema Details**:
      For EACH individual LOAN RECOVERY case, extract the following:
      - defaulterName: Legal name of the borrower (e.g. "Arun Kumar").
      - entityType: "Company" or "Individual" (infer from name, usually "Individual" for loans).
      - phone: A 10-digit primary phone number of the borrower, cleaned of spaces/hyphens. If multiple, extract the first one here.
      - phone2: An optional secondary phone number, if available.
      - email: Primary email of the borrower. Crucially, you MUST identify and rectify obvious domain typos in email addresses (e.g., "ggmail.com", "gamil.com", "gmial.com", "gmal.com" should be corrected to "gmail.com").
      - email2: An optional secondary email, if available.
      - ccEmails: Extract any emails designated as CC (carbon copy). If globally provided for the batch, apply to EVERY single case. Combine multiple CC emails with a comma. Return empty string if none found.
      - address: Complete physical address of the borrower, exactly as written in the sheet's address column. Do NOT add the pincode, city or state from their separate columns yourself.
      - pincode: The 6-digit pincode of that same address, taken from the Pincode column that immediately follows it or from the address text. Set to null if there is none.
      - state: Standardized Indian State or UT name matching the address. Extract this from the address or state column.
      - dueDate: The "Repayment Date" / due date on which the loan was to be repaid, in "YYYY-MM-DD" format. It is NOT the disbursement date. Sheet dates are day-first (DD/MM/YYYY). Dates in the future are ACCEPTABLE.
      - asOnDate: The date the outstanding amount was calculated as-of in "YYYY-MM-DD" format. Fill it ONLY when the sheet has a column explicitly labelled "As On" / "Outstanding As On". Otherwise set it to null. NEVER use the disbursement date, the repayment date or today's date for it.
      - disbursementDate: The date the loan was disbursed in "YYYY-MM-DD" format. Set to null if not explicitly mentioned.
      - disbursedAmount: The original "Loan Amount" disbursed as a number. Clean all commas and currency symbols. Set to null if not explicitly mentioned.
      - invoices: An array of objects representing each individual LOAN, containing:
          - invoiceNo: A string representation of the Loan Account Number or Loan ID.
          - invoiceDate: The loan disbursement date in "YYYY-MM-DD" format. Set to null if not present.
          - dueDate: The repayment date / payment due date in "YYYY-MM-DD" format. Set to null if not present.
          - amount: The specific "Repayment Amount" / "Total Outstanding" loan amount as a number. Clean all commas and currency symbols.

      **Return ONLY a valid JSON object with this exact structure**:
      {
        "cases": [
          {
            "defaulterName": "...",
            "entityType": "...",
            "phone": "...",
            "phone2": "...",
            "email": "...",
            "email2": "...",
            "ccEmails": "...",
            "address": "...",
            "pincode": "110041",
            "state": "...",
            "dueDate": "YYYY-MM-DD",
            "asOnDate": "YYYY-MM-DD",
            "disbursementDate": "YYYY-MM-DD",
            "disbursedAmount": 450000,
            "invoices": [
              {
                "invoiceNo": "LOAN-123",
                "invoiceDate": "YYYY-MM-DD",
                "dueDate": "YYYY-MM-DD",
                "amount": 500000
              }
            ]
          }
        ]
      }
    `;

    const systemPrompt = category === 'loan-recovery' ? loanRecoverySystemPrompt : generalSystemPrompt;


    // CC lines ("cc emails: a@b.com") apply to every case, so they are read here, not by ChatGPT.
    const { text: rowsText, ccEmails: pastedCcEmails } = takeCcLines(text);
    if (!rowsText.trim()) {
      return NextResponse.json({ error: "Only CC emails were found. Paste the case rows as well." }, { status: 400 });
    }

    const batches = splitPasteIntoBatches(rowsText);
    console.log(`[Bulk AI Parse] Parsing text input of length ${rowsText.length} in ${batches.length} batch(es)...`);

    // Sends one batch to ChatGPT. Returns its cases, or the reason it produced none.
    const parseBatch = async (batchText: string, batchNumber: number): Promise<{ cases: any[] } | { problem: string }> => {
      let problem = "ChatGPT returned no claims.";
      const rowCount = batchText.split(/\r?\n/).filter((line) => line.trim() !== "").length;
      for (let attempt = 1; attempt <= 2; attempt++) {
        // A retry reminds ChatGPT that the text does hold rows; it sometimes answers an empty list straight away.
        const messages: { role: "system" | "user"; content: string }[] = [
          { role: "system", content: systemPrompt },
          { role: "user", content: batchText },
        ];
        if (attempt > 1) {
          messages.push({
            role: "user",
            content: `The text above has ${rowCount} non-empty line(s) of borrower or defaulter data. Your previous reply returned no cases. Extract one case per borrower now, following the schema exactly.`,
          });
        }
        const completion = await openai.chat.completions.create({
          model: "gpt-4o",
          messages,
          response_format: { type: "json_object" },
          temperature: 0.1,
          max_tokens: 16384,
        });
        const choice = completion.choices[0];
        const rawContent = choice?.message?.content || "";
        console.log(`[Bulk AI Parse] Batch ${batchNumber} attempt ${attempt}: finish_reason=${choice?.finish_reason}, refusal=${choice?.message?.refusal ? "yes" : "no"}, reply length=${rawContent.length}`);

        if (choice?.message?.refusal || choice?.finish_reason === "content_filter") {
          problem = `ChatGPT declined to read the data${choice?.message?.refusal ? `: ${choice.message.refusal}` : " (content filter)"}.`;
          continue;
        }
        if (choice?.finish_reason === "length") {
          problem = "ChatGPT's reply was cut off because the paste was too long.";
          continue;
        }
        let json: unknown = null;
        try {
          json = JSON.parse(rawContent || "{}");
        } catch {
          problem = "ChatGPT's reply could not be read.";
          continue;
        }
        const cases = readCasesFromReply(json);
        if (cases && cases.length > 0) return { cases };
        console.warn(`[Bulk AI Parse] Batch ${batchNumber} attempt ${attempt} returned no cases. Reply keys: ${JSON.stringify(json && typeof json === "object" ? Object.keys(json) : [])}`);
        problem = "ChatGPT returned no claims.";
      }
      return { problem };
    };

    const batchResults = await runWithLimit(batches.map((batch, index) => () => parseBatch(batch, index + 1)), 4);
    const parsedCases = batchResults.flatMap((result) => ("cases" in result ? result.cases : []));
    const problems = batchResults.flatMap((result, index) => ("problem" in result ? [`part ${index + 1} of ${batches.length}: ${result.problem}`] : []));

    if (parsedCases.length === 0) {
      const tabHint = category === "loan-recovery"
        ? "Check that the pasted text contains the borrower rows."
        : "If these are loan rows, select the Loan Recovery tab before parsing.";
      return NextResponse.json(
        { error: `No claims could be extracted. ${problems[0]?.replace(/^part 1 of 1: /, "") || ""} ${tabHint}`.replace(/\s+/g, " ").trim() },
        { status: 422 }
      );
    }

    // Manually calculate stuckAmount for each case by summing invoice amounts
    parsedCases.forEach((c: any) => {
      let total = 0;
      if (c.invoices && Array.isArray(c.invoices)) {
        c.invoices.forEach((inv: any) => {
          if (typeof inv.amount === "number") {
            total += inv.amount;
          } else if (typeof inv.amount === "string") {
            const parsed = parseFloat(inv.amount.replace(/[^0-9.-]+/g, ""));
            if (!isNaN(parsed)) total += parsed;
          }
        });
      }
      // Set the calculated sum as stuckAmount
      c.stuckAmount = parseFloat(total.toFixed(2));
      // Every case gets the pasted CC emails, after any CC ChatGPT found for that row.
      c.ccEmails = validEmails(c.ccEmails, pastedCcEmails.join(",")).join(", ");
    });

    console.log(`[Bulk AI Parse] Successfully parsed ${parsedCases.length} cases and calculated stuckAmounts.`);

    // 4. Fetch police station directory to auto-populate jurisdictional SHO details
    const stations = await db.collection("police_stations").find({}).toArray();

    // 5. Map police station details based on state
    const finalCases = parsedCases.map((c: any) => {
      let policeStationName = "";
      let policeStationEmail = "";
      let policeStationAddress = "";

      if (c.state) {
        const stationMatch = stations.find(
          (s: any) => s.state.toLowerCase() === c.state.toLowerCase()
        );
        if (stationMatch) {
          policeStationName = stationMatch.hqName;
          policeStationEmail = stationMatch.emails[0] || "";
          policeStationAddress = stationMatch.hqAddress;
        }
      }

      return {
        ...c,
        // Loan sheets carry the pincode and state in separate columns; add them when the address lacks them.
        address: category === 'loan-recovery' ? completeAddress(c.address, c.state, c.pincode) : c.address,
        policeStationName,
        policeStationEmail,
        policeStationAddress
      };
    });

    return NextResponse.json({
      success: true,
      count: finalCases.length,
      cases: finalCases,
      ccEmails: pastedCcEmails,
      // Parts of a large paste that produced nothing; the cases from the other parts are still returned.
      ...(problems.length ? { warning: `Some rows may be missing (${problems.join("; ")}). Check the count against your sheet.` } : {})
    });

  } catch (error: any) {
    console.error("[Bulk AI Parse API] Error:", error);
    return NextResponse.json({ error: error.message || "Internal server error" }, { status: 500 });
  }
}
