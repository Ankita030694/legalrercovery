"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PaymentModal } from "@/components/PaymentModal";
import { DEFAULT_FUNNEL_SETTINGS } from "@/lib/funnel-config";

interface PreInstitutionMediationCTAProps {
  className?: string;
}

export default function PreInstitutionMediationCTA({
  className = "",
}: PreInstitutionMediationCTAProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const basePrice = DEFAULT_FUNNEL_SETTINGS.basePricePerOpposition;

  return (
    <>
      <div className={`w-full max-w-full ${className}`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Track 1: Primary Self-Serve Single Case CTA */}
          <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white rounded-2xl p-6 sm:p-7 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-red-950/70 text-red-400 border border-red-800/60 mb-3">
                Track 1 &bull; Single Invoice / Freelancer / SME
              </span>
              <h3 className="text-lg sm:text-xl font-black tracking-tight text-white mb-2.5">
                Send a Legal Notice Before Section 12A Mediation
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                Test 1 live overdue commercial invoice now (&rupee;{basePrice} &middot; Advocate Drafted &middot; Email + WhatsApp, Speed Post optional). Most commercial clients clear dues within 7&ndash;15 days of receiving an advocate notice &mdash; saving you DLSA visits and court fees.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-200 mb-6">
                <li>&check; Itemizes principal + interest to confirm the &rupee;3 Lakh Specified Value</li>
                <li>&check; Locks in BSA 2023 s.63 delivery proof for DLSA Form-1 &amp; Order XXXVII</li>
                <li>&check; Drafted &amp; dispatched by AMA Legal Solutions enrolled advocates</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/user/new-recovery"
                className="flex-1 inline-flex items-center justify-center px-5 py-3 rounded-xl font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors text-xs sm:text-sm shadow-lg shadow-red-900/30 text-center"
              >
                Send a Legal Notice Before Mediation &rarr;
              </Link>
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center justify-center px-4 py-3 rounded-xl font-bold text-slate-100 bg-white/10 hover:bg-white/15 border border-white/15 transition-colors text-xs sm:text-sm cursor-pointer text-center"
              >
                Quick Pay &rupee;{basePrice}
              </button>
            </div>
          </div>

          {/* Track 2: Enterprise / Institutional Batch Desk CTA */}
          <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200 mb-3">
                Track 2 &bull; Growing SME &amp; Institutional AR Desk
              </span>
              <h3 className="text-lg sm:text-xl font-black tracking-tight text-slate-900 mb-2.5">
                Have 10 to 10,000+ Overdue Commercial Invoices?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                Upload your overdue B2B debtor ledger via CSV and activate a Dedicated Institutional Desk. Dispatch simultaneous Email, WhatsApp, and Speed Post RPAD notices before triaging stubborn &rupee;3L+ accounts into Section 12A mediation or Order XXXVII summary suits.
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 mb-6">
                <li>&check; Multi-invoice ledger attachment with automated 4-step escalation</li>
                <li>&check; Inbound debtor reply triage separating genuine disputes from delays</li>
                <li>&check; Dedicated Representee portal with pan-India advocate representation</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/bulk-recovery-cases-all-in-one-affordable-solutions"
                className="flex-1 inline-flex items-center justify-center px-5 py-3 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors text-xs sm:text-sm text-center"
              >
                Explore Bulk Recovery Desk &rarr;
              </Link>
              <Link
                href="/user/representees"
                className="inline-flex items-center justify-center px-4 py-3 rounded-xl font-bold text-[#DC2626] bg-red-50 hover:bg-red-100 border border-red-200 transition-colors text-xs sm:text-sm text-center"
              >
                Upload CSV / Representees
              </Link>
            </div>
          </div>
        </div>
      </div>

      <PaymentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
