"use client";

import React, { useState } from "react";
import { FileText, X } from "lucide-react";
import { trackClarityEvent } from "@/lib/clarity";

/**
 * A look at what gets sent, before anyone pays. The wording follows the first notice in
 * lib/pdf-generator.ts; the parties and the amount are made up, and the signature, stamp and
 * advocate names on the real letterhead are left out on purpose.
 */
const NOTICE_PARAGRAPHS = [
  "Under instructions from and on behalf of our client Rohan Verma, residing at Pune, Maharashtra, we hereby call upon you to address and resolve the pending amount/claim arising out of dealings, transactions, services, agreements, commitments, or obligations between you and our client.",
  "It has been informed to us that despite repeated requests, reminders, and communications made by our client, the matter remains unresolved and an amount of INR 75,000/- (Rupees Seventy Five Thousand Only) is still due/pending towards our client.",
  "Our client has acted in good faith and fulfilled their part of obligations; however, the pending dues/claim have not been settled by you till date.",
];

const LADDER = [
  { day: "Day 0", title: "Legal Demand Notice", text: "Asks for payment or an amicable resolution within 7 days." },
  { day: "Day 7", title: "Second Legal Demand Notice", text: "Points to possible consequences under the Bharatiya Nyaya Sanhita, 2023 and gives 4 more days." },
  { day: "Day 14", title: "Final Legal Demand Notice", text: "A final pre-litigation notice giving 72 hours before a police complaint." },
  { day: "Day 21", title: "Police Complaint", text: "A complaint to the local police station, if all three notices are ignored." },
];

export default function SampleNoticePreview() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          trackClarityEvent("sample_notice_open");
        }}
        className="inline-flex items-center gap-2 text-[13px] font-bold text-[#DC2626] underline"
      >
        <FileText className="h-4 w-4" />
        See a sample notice
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Sample legal notice"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close sample notice"
              className="absolute right-3 top-3 z-10 rounded-full bg-white p-1.5 text-[#6B7280] shadow hover:text-[#111827]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="p-5 sm:p-8">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#DC2626]">Sample</p>
              <h3 className="mt-1 text-lg font-black text-[#111827] sm:text-xl">What the other side receives</h3>
              <p className="mt-1 text-[13px] font-medium leading-relaxed text-[#6B7280]">
                The first of three notices, shown with made-up names and amount. Yours carries the facts you give us,
                and goes out on the letterhead of AMA Legal Solutions with a reference number and date.
              </p>

              {/* The notice itself */}
              <div className="relative mt-5 overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#FFFEFB] p-5 font-serif text-[13px] leading-relaxed text-[#1F2937] sm:p-7">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex select-none items-center justify-center text-6xl font-black tracking-[0.2em] text-[#DC2626]/10 sm:text-7xl"
                  style={{ transform: "rotate(-24deg)" }}
                >
                  SAMPLE
                </span>
                <div className="flex justify-between text-[12px] font-bold">
                  <span>Ref: LR-0000-0000-N1</span>
                  <span>Date: 01 January 2027</span>
                </div>
                <p className="mt-4 text-center text-[15px] font-bold underline">LEGAL DEMAND NOTICE</p>
                <p className="text-center text-[12px] font-bold">THROUGH EMAIL/WHATSAPP</p>
                <p className="mt-4 font-bold">
                  To,
                  <br />
                  Sharma Traders
                  <br />
                  Mobile: 98XXXXXX10
                  <br />
                  Email: accounts@example.com
                  <br />
                  Indore, Madhya Pradesh
                </p>
                <p className="mt-4 font-bold">
                  Subject: Demand Notice for Immediate Clearance of Outstanding Liability of Rs. 75,000 Towards Rohan
                  Verma
                </p>
                <p className="mt-3">Dear Sir/Madam,</p>
                {NOTICE_PARAGRAPHS.map((para) => (
                  <p key={para.slice(0, 24)} className="mt-3">
                    {para}
                  </p>
                ))}
                <p className="mt-3">You are therefore hereby requested to:</p>
                <ol className="mt-1 list-decimal pl-6">
                  <li>Clear/pay the outstanding amount of INR 75,000/- (Rupees Seventy Five Thousand Only); and/or</li>
                  <li>Resolve the matter amicably within 7 (Seven) days from the receipt of this notice.</li>
                </ol>
                <p className="mt-3">
                  Please take notice that failure to respond or resolve the matter within the stipulated time may compel
                  our client to initiate appropriate legal proceedings and remedies available under applicable laws,
                  entirely at your own risk as to costs and consequences.
                </p>
                <p className="mt-4 font-bold">
                  For AMA Legal Solutions
                  <br />
                  Through Authorized Signatory
                </p>
              </div>

              {/* What follows */}
              <h4 className="mt-6 text-[13px] font-extrabold uppercase tracking-wider text-[#111827]">
                What follows if they do not pay
              </h4>
              <ol className="mt-3 space-y-2.5">
                {LADDER.map((item) => (
                  <li key={item.day} className="flex gap-3 text-[13px] leading-snug">
                    <span className="w-14 shrink-0 font-black text-[#DC2626]">{item.day}</span>
                    <span className="text-[#374151]">
                      <span className="font-bold text-[#111827]">{item.title}.</span> {item.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
