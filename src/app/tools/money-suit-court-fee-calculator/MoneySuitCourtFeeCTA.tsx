"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PaymentModal } from "@/components/PaymentModal";
import { DEFAULT_FUNNEL_SETTINGS } from "@/lib/funnel-config";

interface MoneySuitCourtFeeCTAProps {
  className?: string;
}

export default function MoneySuitCourtFeeCTA({ className = "" }: MoneySuitCourtFeeCTAProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const basePrice = DEFAULT_FUNNEL_SETTINGS.basePricePerOpposition;

  return (
    <>
      <div id="dual-track-cta" className={`w-full scroll-mt-28 ${className}`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Track 1: Send Legal Notice First (₹999) */}
          <div className="bg-gradient-to-br from-[#111827] via-[#1F2937] to-[#111827] text-white rounded-2xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-red-950/80 text-red-400 border border-red-800/70 mb-4">
                Track 1 • Individuals &amp; SMEs (Single Claim)
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-3">
                Send a Legal Notice First — Flat ₹{basePrice}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5">
                Avoid depositing non-trivial ad-valorem court fees immediately. Serve an
                advocate-drafted statutory demand notice giving the debtor a formal 15-day window to
                settle your principal and accrued interest before an Order XXXVII or civil plaint is
                instituted.
              </p>
              <ul className="space-y-2 text-xs text-slate-300 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>Drafted by an enrolled advocate with CPC Order VII / Order 37 warning</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>Dispatched via Email + WhatsApp + India Post Speed Post RPAD</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>Creates admissible pre-suit demand proof if litigation becomes necessary</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="flex-1 inline-flex items-center justify-center px-5 py-3.5 rounded-xl font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors shadow-lg shadow-red-900/30 text-sm cursor-pointer text-center"
              >
                Send Legal Notice Now — ₹{basePrice}
              </button>
              <Link
                href="/user/new-recovery"
                className="inline-flex items-center justify-center px-4 py-3.5 rounded-xl font-semibold text-slate-200 bg-white/10 hover:bg-white/15 border border-white/15 transition-colors text-xs sm:text-sm text-center"
              >
                Start Case Form →
              </Link>
            </div>
          </div>

          {/* Track 2: Compare Costs & SME / Bulk Recovery Desk */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 mb-4">
                Track 2 • Cost Breakdown &amp; Multi-Debtor Desk
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mb-3">
                Compare Full Notice Charges or Upload Multiple Defaulters
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5">
                Review our transparent legal notice pricing before choosing litigation—or if your
                business has 10 to 10,000+ unpaid accounts across multiple states, onboard your
                batch recovery desk via CSV without paying upfront civil court stamps on every
                invoice.
              </p>
              <ul className="space-y-2 text-xs text-slate-600 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-[#DC2626] font-bold">✓</span>
                  <span>Itemised comparison of legal notice fees vs civil suit &amp; advocate costs</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#DC2626] font-bold">✓</span>
                  <span>Bulk CSV notice dispatch for SMEs, distributors &amp; institutional lenders</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-[#DC2626] font-bold">✓</span>
                  <span>Dedicated Pre-Litigation Lok Adalat &amp; settlement triage desk</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/legal-notice-charges"
                className="flex-1 inline-flex items-center justify-center px-5 py-3.5 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors text-sm text-center"
              >
                Compare Legal Notice Costs
              </Link>
              <Link
                href="/bulk-recovery-cases-all-in-one-affordable-solutions"
                className="inline-flex items-center justify-center px-4 py-3.5 rounded-xl font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors text-xs sm:text-sm text-center"
              >
                Bulk CSV Desk →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <PaymentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
