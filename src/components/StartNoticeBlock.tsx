"use client";

import React from "react";
import { Check, Clock } from "lucide-react";
import { RecoveryForm } from "@/components/RecoveryForm";
import { BASE_PRICE, PLAN_POINTS } from "@/components/PlanOptions";
import type { RecoveryType } from "@/lib/recoveryTypes";

const NEXT_24_HOURS = [
  {
    title: "Now",
    detail: "Fill in the form and confirm your mobile and email with a one-time code.",
  },
  {
    title: "Next few minutes",
    detail: "Pay securely, then add who owes you, how much and why.",
  },
  {
    title: "Within 24 hours",
    detail: "Our team checks the facts and sends your first notice by email and WhatsApp.",
  },
];

/**
 * The price, a short sign-up form and what happens next, for the top of a page that already gets
 * search visitors. Goes directly under the page heading. Leads from it are recorded as "inline"
 * with the page path (see lib/signupEntry), so each page can be compared.
 *
 * TimedPopupModal looks for `data-inline-recovery-form`: it hides its bar while this form is on
 * screen and never opens the popup over someone who has started filling it in.
 */
export default function StartNoticeBlock({
  heading,
  recoveryType,
}: {
  heading: string;
  /** Preselects "What do you wish to recover?"; the visitor can still change it. */
  recoveryType?: RecoveryType;
}) {
  return (
    <section
      aria-label="Start your notice"
      className="border-b border-slate-200 bg-slate-50 px-4 py-8 text-left sm:py-12"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:grid-rows-[auto_1fr]">
        <div className="lg:col-start-1 lg:row-start-1">
          <h2 className="text-2xl font-black leading-tight tracking-tight text-[#111827] sm:text-3xl">{heading}</h2>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
            <span className="text-4xl font-black tracking-tight text-[#111827]">₹{BASE_PRICE}</span>
            <span className="text-sm font-bold text-slate-600">
              per opposing party, no commission on what you recover
            </span>
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {PLAN_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-2 text-sm font-medium leading-snug text-slate-700">
                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 stroke-[3] text-[#10B981]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* The form scrolls itself into view between steps; keep it clear of the fixed menu bar. */}
        <div
          data-inline-recovery-form
          className="self-start rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 [&_.scroll-mt-4]:scroll-mt-28"
        >
          <RecoveryForm variant="quick" defaultRecoveryType={recoveryType} />
        </div>

        <div className="lg:col-start-1 lg:row-start-2">
          <h3 className="text-base font-black text-[#111827]">What happens in the next 24 hours</h3>
          <ol className="mt-3 space-y-3 border-l-2 border-red-100 pl-4">
            {NEXT_24_HOURS.map((step) => (
              <li key={step.title}>
                <p className="text-sm font-extrabold text-[#DC2626]">{step.title}</p>
                <p className="text-sm font-medium leading-relaxed text-slate-700">{step.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex items-start gap-2 text-sm font-semibold leading-relaxed text-[#111827]">
            <Clock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
            <span>
              If your first notice is not sent within 24 hours of payment and complete case details, you get a full
              refund.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
