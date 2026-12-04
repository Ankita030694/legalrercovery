"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PaymentModal } from "@/components/PaymentModal";
import { DEFAULT_FUNNEL_SETTINGS } from "@/lib/funnel-config";

interface GstUnpaidInvoiceCTAProps {
  variant?: "primary" | "inline";
  className?: string;
}

export default function GstUnpaidInvoiceCTA({
  variant = "primary",
  className = "",
}: GstUnpaidInvoiceCTAProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const basePrice = DEFAULT_FUNNEL_SETTINGS.basePricePerOpposition;

  return (
    <>
      <div id={variant === "primary" ? "dual-track-cta" : undefined} className={`w-full max-w-full overflow-hidden ${className}`}>
        {variant === "primary" ? (
          <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-6 sm:p-8 md:p-10 shadow-2xl border border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/70 border border-red-800/70 text-red-300 text-[11px] font-bold uppercase tracking-wider">
                Seller-Side GST &amp; Invoice Recovery Desk
              </span>
              <span className="text-xs font-semibold text-emerald-400">
                CGST s.16(2) 180-Day ITC Trigger &bull; MSMED s.15–16 Interest
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white mb-3">
              Already Paid Output GST Out of Pocket? Demand Both Your Principal and Tax Legally
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed mb-6 max-w-3xl">
              Since India has no bad-debt GST refund, waiting only drains working capital. Issue an Advocate-Signed Demand Notice explicitly itemizing base invoice dues, deposited GST, CGST Section 16(2) 180-day ITC reversal exposure for the buyer, and MSMED Section 16 / commercial interest.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {/* Track 1: Primary Self-Serve Single Case Test */}
              <div className="rounded-xl bg-white/5 border border-white/15 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-red-400">
                      Track 01 &bull; Self-Serve Single Case Test
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-red-600/20 border border-red-500/40 text-xs font-bold text-white">
                      ₹{basePrice} / Notice
                    </span>
                  </div>
                  <p className="text-base font-bold text-white mb-2">
                    Test 1 Live Overdue Case Now (₹{basePrice} &middot; Advocate Drafted)
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    Advocate-drafted demand notice including the full GST component, 180-day buyer ITC reversal notice (CGST s.16(2) &amp; Rule 37), and MSMED s.16 / Order XXXVII escalation — served via Email + WhatsApp + Speed Post RPAD.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Link
                    href="/user/new-recovery"
                    className="flex-1 min-w-[180px] px-4 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs sm:text-sm font-bold shadow-md transition-colors text-center"
                  >
                    Send a demand notice including the GST amount &rarr;
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-center"
                  >
                    Instant ₹{basePrice} Checkout
                  </button>
                </div>
              </div>

              {/* Track 2: Enterprise / Institutional Batch Desk */}
              <div className="rounded-xl bg-white/5 border border-emerald-500/30 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-400">
                      Track 02 &bull; Enterprise &amp; CA Batch Desk
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-600/20 border border-emerald-500/40 text-xs font-bold text-emerald-300">
                      10 &ndash; 10,000+ Defaulters
                    </span>
                  </div>
                  <p className="text-base font-bold text-white mb-2">
                    Have 10 to 10,000+ Unpaid GST Invoices? Upload CSV Batch
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    Built for MSME manufacturers, agencies, distributors, and CA/accounting firms managing aging AR ledgers. Activate our Dedicated Institutional Desk for bulk multi-invoice RPAD + WhatsApp + Email notices with BSA s.63 proof.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Link
                    href="/bulk-recovery-cases-all-in-one-affordable-solutions"
                    className="flex-1 min-w-[160px] px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-md transition-colors text-center"
                  >
                    Upload CSV / Bulk Desk &rarr;
                  </Link>
                  <Link
                    href="/user/representees"
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 text-xs sm:text-sm font-semibold transition-colors text-center"
                  >
                    Institutional Portal
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400 gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                Email + WhatsApp + Speed Post RPAD Dispatch
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                BSA 2023 s.63 Admissible Delivery &amp; Ledger Pack
              </span>
              <span>Transparent ₹{basePrice} Starting Fee</span>
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-slate-900 text-white p-5 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-white mb-1">
                Deposited 18% Output GST on a Client Invoice That Never Cleared?
              </p>
              <p className="text-xs text-slate-300">
                Include both the principal and deposited GST in a statutory legal demand notice invoking CGST s.16(2) &amp; MSMED s.16.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/user/new-recovery"
                className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold transition-colors text-center"
              >
                Send Demand Notice (₹{basePrice}) &rarr;
              </Link>
              <Link
                href="/bulk-recovery-cases-all-in-one-affordable-solutions"
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition-colors text-center"
              >
                Bulk CSV Desk
              </Link>
            </div>
          </div>
        )}
      </div>

      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceName="GST-Inclusive Unpaid Invoice Legal Demand Notice"
        amount={basePrice}
      />
    </>
  );
}
