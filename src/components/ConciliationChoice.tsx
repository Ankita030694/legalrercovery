"use client";

import React from "react";
import { Scale } from "lucide-react";
import { calculateConciliationFee } from "@/lib/conciliation-pricing";

interface ConciliationChoiceProps {
  value: boolean | null;
  onChange: (value: boolean) => void;
  oppositionCount?: number;
}

/** The steps and reasons shown before a user pays for conciliation, in plain words. */
export const ConciliationExplainer: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className={`text-[12px] leading-relaxed text-slate-600 ${compact ? "" : "mt-2"}`}>
    <p className="font-semibold text-slate-700">
      Conciliation is a formal sit-down, on video, where our advocates talk directly to the person who owes you, with you
      on the call. It is a recognised way under Indian law (the Arbitration and Conciliation Act, 1996) to settle a
      dispute without going to court.
    </p>
    <p className="mt-3 font-black text-[#111827]">How it works</p>
    <ol className="mt-1 space-y-1.5 list-decimal pl-4">
      <li>After your first notice goes out, you pick a day and time for the call: 11 am to 12 pm or 3 pm to 4 pm, on a day between your second and third notice.</li>
      <li>The day after your second notice, our advocates send the other party a formal Conciliation Notice with the date, time and a joining link, by email and WhatsApp.</li>
      <li>You, the other party, Advocate Shrey Arora and Advocate Anuj Anand Malik meet on Google Meet. The advocates lead the talk and push for a payment date.</li>
      <li>If they agree to pay, the terms are noted on the call. If they refuse or don&apos;t turn up, that is on record, and your third notice and police complaint go ahead.</li>
    </ol>
    <p className="mt-3 font-black text-[#111827]">Why it helps</p>
    <ul className="mt-1 space-y-1.5 list-disc pl-4">
      <li>A notice can sit unread in an inbox. Two advocates speaking to them face to face is much harder to ignore.</li>
      <li>It shows that you tried to settle before going to the police, which helps your case later.</li>
      <li>Nothing slows down: your notices and police complaint stay on schedule. The call adds pressure in between.</li>
      <li>No travel and no court date. It is a one-hour video call from your phone or laptop.</li>
    </ul>
  </div>
);

/**
 * The add-on at checkout: one optional tick-box, so sign-ups stay quick. The full explanation lives on
 * /conciliation, linked from here.
 */
export const ConciliationChoice: React.FC<ConciliationChoiceProps> = ({ value, onChange, oppositionCount = 1 }) => {
  const fee = calculateConciliationFee(oppositionCount, true);
  const checked = value === true;

  return (
    <label
      className={`flex items-start gap-2.5 p-3 rounded-xl border-2 text-left cursor-pointer transition-colors ${
        checked ? "border-[#DC2626] bg-red-50/50" : "border-[#E5E7EB] bg-[#F9FAFB] hover:border-slate-300"
      }`}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        className="mt-0.5 w-4 h-4 accent-[#DC2626] shrink-0 cursor-pointer"
      />
      <span className="flex-1 min-w-0">
        <span className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-xs font-black text-[#111827]">
            <Scale className="w-3.5 h-3.5 text-[#DC2626]" /> Add a conciliation call
          </span>
          <span className="text-xs font-black text-[#111827] shrink-0">+₹{fee.toLocaleString("en-IN")}</span>
        </span>
        <span className="block text-[11px] font-semibold text-slate-500 mt-0.5 leading-snug">
          Two advocates talk to the other party on a video call before your police complaint.{" "}
          <a
            href="/conciliation"
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="text-[#DC2626] font-bold hover:text-[#B91C1C] underline-offset-2 hover:underline"
          >
            What&apos;s this?
          </a>
        </span>
      </span>
    </label>
  );
};
