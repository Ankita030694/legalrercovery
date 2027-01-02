"use client";

import React from "react";
import { Check, Clock, Mail, MessageCircle, Plus, Video } from "lucide-react";
import { PHYSICAL_DISPATCH_FEE_PER_PARTY } from "@/lib/physical-dispatch";
import { CONCILIATION_FEE_PER_PARTY } from "@/lib/conciliation-pricing";
import { buildWhatsAppQuestionUrl } from "@/lib/whatsapp-chat";
import { trackClarityEvent } from "@/lib/clarity";
import SampleNoticePreview from "@/components/SampleNoticePreview";

/** List price per opposing party. The live price at checkout comes from the funnel settings. */
export const BASE_PRICE = 999;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const PLAN_POINTS = [
  "3 advocate-drafted legal notices, a week apart",
  "1 police complaint if all 3 are ignored",
  "Sent by Email and WhatsApp",
  "Live tracking on your dashboard",
];

/** Both are optional and chosen separately at checkout; neither is part of the plan. */
const ADD_ONS = [
  {
    icon: Mail,
    name: "Speed Post",
    price: PHYSICAL_DISPATCH_FEE_PER_PARTY,
    text: "All 3 notices are also sent by Speed Post. Postage is charged at cost.",
  },
  {
    icon: Video,
    name: "Video Call Conciliation",
    price: CONCILIATION_FEE_PER_PARTY,
    text: "A video call with the other side, run by our team, between the 2nd and 3rd notice.",
  },
];

/**
 * The whole price in one place: the one plan, the two optional add-ons, the 24-hour dispatch
 * promise, a sample notice, and a way to ask a person a question. Prices are per opposing party.
 */
export default function PlanOptions({ onStart }: { onStart?: () => void }) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* The plan */}
        <div className="flex flex-col rounded-2xl border border-[#DC2626] bg-white p-5 sm:p-6 shadow-[0_8px_30px_rgba(220,38,38,0.08)]">
          <p className="text-[13px] font-extrabold uppercase tracking-wider text-[#111827]">The plan</p>
          <div className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-black tracking-tight text-[#111827]">{inr(BASE_PRICE)}</span>
            <span className="text-xs font-bold text-[#6B7280]">per opposing party</span>
          </div>
          <ul className="mt-4 space-y-2">
            {PLAN_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2 text-[13px] font-medium leading-snug text-[#374151]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 stroke-[3] text-[#10B981]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Optional add-ons */}
        <div className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6">
          <p className="text-[13px] font-extrabold uppercase tracking-wider text-[#111827]">Optional add-ons</p>
          <p className="mt-1 text-[12px] font-semibold text-[#6B7280]">
            Add either one, both, or neither at checkout.
          </p>
          <ul className="mt-4 space-y-4">
            {ADD_ONS.map((addOn) => (
              <li key={addOn.name} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#DC2626]">
                  <addOn.icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-[14px] font-extrabold text-[#111827]">{addOn.name}</span>
                    <span className="inline-flex items-center text-[13px] font-black text-[#DC2626]">
                      <Plus className="h-3 w-3 stroke-[3]" />
                      {inr(addOn.price)} per party
                    </span>
                  </span>
                  <span className="mt-0.5 block text-[13px] font-medium leading-snug text-[#4B5563]">{addOn.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-4 text-center text-[12.5px] font-semibold leading-relaxed text-[#6B7280]">
        No commission on the money you recover. For comparison, a single advocate-drafted notice from other online
        services typically costs ₹1,499 to ₹5,000 (prices seen online, December 2026).
      </p>

      <div className="mt-5 flex flex-col items-stretch gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <p className="text-[13px] font-semibold leading-snug text-[#111827]">
            24-hour dispatch promise: if your first notice is not sent within 24 hours of payment and complete case
            details, you get a full refund.
          </p>
        </div>
        {onStart && (
          <button
            type="button"
            data-cta="plan_options"
            onClick={onStart}
            className="shrink-0 rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-black text-white transition-colors hover:bg-[#B91C1C]"
          >
            Start Recovery
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6">
        <SampleNoticePreview />
        <a
          href={buildWhatsAppQuestionUrl()}
          target="_blank"
          rel="noopener noreferrer nofollow"
          onClick={() => trackClarityEvent("plan_whatsapp_question_click")}
          className="inline-flex items-center gap-2 text-[13px] font-bold text-[#128C7E] underline"
        >
          <MessageCircle className="h-4 w-4" />
          Have a question? Ask our team on WhatsApp
        </a>
      </div>
    </div>
  );
}
