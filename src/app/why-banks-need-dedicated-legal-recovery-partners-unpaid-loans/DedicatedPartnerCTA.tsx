"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PaymentModal } from "@/components/PaymentModal";
import { DEFAULT_FUNNEL_SETTINGS } from "@/lib/funnel-config";

export default function DedicatedPartnerCTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const singleNoticePrice = DEFAULT_FUNNEL_SETTINGS.basePricePerOpposition;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
        {/* Track 1: Self-Serve Single Case Test (Dark Card / Crimson Accent) */}
        <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white rounded-2xl p-6 sm:p-7 border border-slate-800 shadow-xl flex flex-col justify-between">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-extrabold uppercase tracking-wider bg-red-950/70 text-red-400 border border-red-800/70 mb-3">
              Track 1 • Zero-Lock-In Pilot Test
            </span>
            <h3 className="text-lg sm:text-xl font-black text-white leading-snug mb-2">
              Test 1 Live Overdue Loan Account Now (₹{singleNoticePrice})
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
              Evaluate drafting precision, RBI penal-charge compliance, and
              tri-channel service (Verified Email + WATI WhatsApp + India Post
              Speed Post RPAD with BSA s.63 audit proof) on a live SMA-2 or NPA
              account before signing any annual mandate.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-300 mb-6">
              <li className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>
                  Advocate-drafted loan recall / s.25 PSS / s.138 NI notice
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>
                  Simultaneous Email, WhatsApp &amp; Speed Post RPAD tracking
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>
                  Transparent ₹{singleNoticePrice} single-case verification
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <Link
              href="/user/new-recovery"
              className="flex-1 inline-flex items-center justify-center px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors shadow-lg shadow-red-950/40 text-center"
            >
              Launch ₹{singleNoticePrice} Pilot Case →
            </Link>
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center px-4 py-3 rounded-xl font-bold text-xs sm:text-sm text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors cursor-pointer text-center"
            >
              Quick Checkout
            </button>
          </div>
        </div>

        {/* Track 2: Enterprise / Institutional Batch Desk */}
        <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-7 border-2 border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-extrabold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 mb-3">
              Track 2 • Dedicated Institutional Desk (10–10,000+ Cases)
            </span>
            <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-snug mb-2">
              Appoint Legal Recovery as Your Dedicated Institutional Partner
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
              Resolve delinquent retail, credit card, MSME, and secured loan
              portfolios at scale. Upload 10 to 10,000+ delinquent accounts via
              CSV, activate multi-branch Representee desks, and unify
              pre-litigation notices, Lok Adalats, DRT, and SARFAESI under one
              board-auditable SLA.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700 mb-6">
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>
                  Multi-zone Bank / NBFC Representee dashboards &amp; signatory
                  controls
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>
                  4-step statutory escalation rail + centralized debtor reply
                  triage
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>
                  Zero SaaS lock-in; AMA Legal Solutions panel advocate backing
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <Link
              href="/bulk-recovery-cases-all-in-one-affordable-solutions"
              className="flex-1 inline-flex items-center justify-center px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-slate-900 hover:bg-slate-800 transition-colors text-center"
            >
              Explore Bulk Recovery Hub →
            </Link>
            <Link
              href="/user/representees"
              className="inline-flex items-center justify-center px-4 py-3 rounded-xl font-bold text-xs sm:text-sm text-[#DC2626] bg-red-50 hover:bg-red-100 border border-red-200 transition-colors text-center"
            >
              Activate Representee Desk
            </Link>
          </div>
        </div>
      </div>

      <PaymentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
