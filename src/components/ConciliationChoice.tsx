"use client";

import React from "react";
import { Video } from "lucide-react";
import {
  CONCILIATION_POINTS,
  CONCILIATION_SERVICE_NAME,
  CONCILIATION_SUMMARY,
  calculateConciliationFee,
} from "@/lib/conciliation-pricing";

interface ConciliationChoiceProps {
  value: boolean | null;
  onChange: (value: boolean) => void;
  oppositionCount?: number;
}

/** What the add-on covers: the short description and the four points, as the team words them. */
export const ConciliationPoints: React.FC<{ className?: string }> = ({ className = "" }) => (
  <span className={`block ${className}`}>
    <span className="block text-[11px] font-semibold text-slate-600 leading-snug">{CONCILIATION_SUMMARY}</span>
    <span className="block mt-2 space-y-1">
      {CONCILIATION_POINTS.map((point, i) => (
        <span key={point} className="flex gap-1.5 text-[11px] font-semibold text-slate-600 leading-snug">
          <span className="font-black text-[#111827] shrink-0">{i + 1}.</span>
          <span>{point}</span>
        </span>
      ))}
    </span>
  </span>
);

/**
 * The add-on at checkout: one optional tick-box that says what the service covers.
 * /conciliation, linked from here, has the timeline and the questions.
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
        <span className="flex items-start justify-between gap-2">
          <span className="flex items-center gap-1.5 text-xs font-black text-[#111827]">
            <Video className="w-3.5 h-3.5 text-[#DC2626] shrink-0" /> {CONCILIATION_SERVICE_NAME}
            <span className="text-[9px] font-black uppercase tracking-wider text-[#DC2626] bg-red-50 border border-red-100 rounded-full px-1.5 py-0.5">
              Add-on
            </span>
          </span>
          <span className="text-xs font-black text-[#111827] shrink-0">+₹{fee.toLocaleString("en-IN")}</span>
        </span>
        <ConciliationPoints className="mt-1.5" />
        <a
          href="/conciliation"
          target="_blank"
          rel="noopener noreferrer"
          onClick={e => e.stopPropagation()}
          className="inline-block mt-2 text-[11px] text-[#DC2626] font-bold hover:text-[#B91C1C] underline-offset-2 hover:underline"
        >
          How it works
        </a>
      </span>
    </label>
  );
};
