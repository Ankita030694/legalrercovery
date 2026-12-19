"use client";

import React from "react";
import Link from "next/link";
import { DEFAULT_FUNNEL_SETTINGS } from "@/lib/funnel-config";

interface DealerChargesNoticeCTAProps {
  variant?: "primary" | "inline";
  className?: string;
}

export default function DealerChargesNoticeCTA({
  variant = "primary",
  className = "",
}: DealerChargesNoticeCTAProps) {
  const basePrice = DEFAULT_FUNNEL_SETTINGS.basePricePerOpposition;

  if (variant === "inline") {
    return (
      <div
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-xl bg-slate-900 text-white border border-slate-800 ${className}`}
      >
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-red-400 mb-1">
            Dealer Refusing to Drop Illegal Charges?
          </p>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            Serve an advocate-drafted notice to both the dealership principal and OEM customer care for ₹{basePrice}.
          </p>
        </div>
        <Link
          href="/user/new-recovery"
          className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors text-center"
        >
          Send a legal notice to the dealer &amp; OEM &rarr;
        </Link>
      </div>
    );
  }

  return (
    <div
      id="heading-cta-block"
      className={`scroll-mt-28 w-full max-w-full overflow-hidden ${className}`}
    >
      <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white rounded-2xl p-6 sm:p-8 md:p-10 border border-slate-800 shadow-2xl">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-red-950/70 text-red-400 border border-red-800/60 mb-4">
          Advocate-Drafted Notice &bull; Dealer + OEM Copy &bull; Email + WhatsApp + Speed Post RPAD
        </span>

        <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-white mb-3">
          Force Removal or Refund of Illegal Dealership Charges
        </h2>

        <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-3xl mb-6">
          Dealerships rarely push back once a formal advocate notice citing Consumer Protection Act, 2019 Sections 2(41), 2(46), and 2(47) plus IRDAI free-choice norms is copied directly to the manufacturer&apos;s regional grievance head. Dispatch a verified legal notice for ₹{basePrice} with digital delivery proof by Email and WhatsApp (Speed Post is an optional add-on).
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <Link
            href="/user/new-recovery"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-all shadow-lg shadow-red-950/40 text-sm sm:text-base text-center"
          >
            Send a legal notice to the dealer &amp; OEM (&rupee;{basePrice}) &rarr;
          </Link>

          <Link
            href="/legal-notice-charges"
            className="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3.5 rounded-xl font-semibold text-slate-200 bg-white/10 hover:bg-white/15 border border-white/15 transition-colors text-xs sm:text-sm text-center"
          >
            See Legal Notice Charges &amp; What&apos;s Included
          </Link>
        </div>

        <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-300">
          <span>&check; Drafted by Enrolled Advocates</span>
          <span>&check; Addressed to Dealer Principal &amp; OEM</span>
          <span>&check; Ready for e-Jagriti Consumer Court Filing</span>
        </div>
      </div>
    </div>
  );
}
