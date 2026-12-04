"use client";

import React, { useState } from "react";

interface SellerScenario {
  id: string;
  tabLabel: string;
  badge: string;
  badgeTone: string;
  title: string;
  situation: string;
  gstReality: string;
  recoveryPlaybook: string;
  steps: string[];
  outcome: string;
}

const SELLER_SCENARIOS: SellerScenario[] = [
  {
    id: "past-180-days-itc-trap",
    tabLabel: "Past 180 Days (Buyer ITC Trap)",
    badge: "Highest Leverage • CGST s.16(2)",
    badgeTone: "bg-red-50 border-red-200 text-[#DC2626]",
    title: "Buyer Claimed Your 18% GST Credit in GSTR-3B But Left the Invoice Unpaid Past 180 Days",
    situation:
      "You supplied goods or agency services worth ₹10,00,000 + ₹1,80,000 GST (₹11,80,000 total), filed GSTR-1 and paid the ₹1,80,000 tax via GSTR-3B. The buyer accepted the invoice in GSTR-2B, offset ₹1,80,000 against its own output GST liability, and then stalled payment past 180 days from the invoice date.",
    gstReality:
      "You cannot claim a bad-debt GST refund from the department. However, under the Second Proviso to Section 16(2) of the CGST Act read with Rule 37, the buyer is statutorily bound to reverse that ₹1,80,000 ITC along with 18% p.a. interest under Section 50 because consideration + tax was not paid within 180 days.",
    recoveryPlaybook:
      "Serve an Advocate Demand Notice addressed to the buyer's Managing Director, CFO, and Head of Indirect Tax demanding the full ₹11,80,000 (principal + deposited GST) plus interest within 15 days. Explicitly put them on notice of Rule 37 mandatory ITC reversal, Form 3CD / GSTR-9C statutory audit reporting risk, and CGST s.16(2)(b) estoppel (having claimed ITC, they cannot legally deny receipt of goods or services in court).",
    steps: [
      "Extract GSTR-1 / e-Invoice IRN acknowledgment and GSTR-3B PMT-06 tax-deposit proof showing output GST remitted.",
      "Compute exact 180-day maturity date from the invoice date and quantify buyer's Rule 37 reversal + 18% s.50 interest exposure.",
      "Dispatch Advocate Demand Notice via Email, WhatsApp & Speed Post RPAD demanding Principal + GST + contractual/MSME interest.",
      "Escalate to MSME ODR / Commercial Court Order XXXVII if unpaid past 15 days, annexing BSA s.63 certified GST & ledger records.",
    ],
    outcome:
      "Buyer CFO clears full ₹11.80L invoice to prevent statutory ITC reversal, 18% interest liability, and audit qualification.",
  },
  {
    id: "msme-45-day-overdue",
    tabLabel: "MSME Supplier (>45 Days)",
    badge: "3x RBI Interest + s.43B(h)",
    badgeTone: "bg-emerald-50 border-emerald-200 text-emerald-700",
    title: "Udyam Micro or Small Supplier Paid Output GST While Corporate Buyer Stretched Credit Beyond 45 Days",
    situation:
      "Your Udyam-registered Micro or Small manufacturing or service unit remitted 18% GST by the 20th of the next month while the corporate buyer breached the mandatory 15/45-day cap under MSMED Act Section 15. Your cash flow is hit twice: uncollected principal plus out-of-pocket tax paid to the exchequer.",
    gstReality:
      "Under MSMED Act Section 16, compound interest at 3x the RBI Bank Rate (compounded monthly) accrues on the entire 'amount due' — meaning the gross tax-inclusive invoice total (Principal + GST), not merely the taxable base value. Worse for the buyer, Income Tax Act s.43B(h) disallows the unpaid expense if overdue across March 31.",
    recoveryPlaybook:
      "Combine a 15-day statutory Advocate Legal Notice (including GST + accrued Section 16 compound interest + Section 43B(h) CFO tax-disallowance alert) with immediate MSME ODR / MSEFC Samadhaan filing if the buyer ignores the notice. Remember: under MSMED Act Section 23, the buyer cannot even deduct Section 16 penal interest as a business expense.",
    steps: [
      "Verify active Udyam Registration (Micro or Small — note Medium enterprises & pure traders are excluded from s.18) predating the contract/invoice.",
      "Calculate monthly compound interest at 3x RBI Bank Rate on the gross tax-inclusive bill (Principal + GST).",
      "Send Advocate Demand Notice citing MSMED ss.15–16, Section 43B(h) Form 3CD Clause 22 impact, and CGST s.16(2) 180-day ITC rule.",
      "File on MSME Samadhaan / MSME ODR Portal for conciliation and binding arbitral award (buyer must deposit 75% u/s 19 to appeal).",
    ],
    outcome:
      "Recovers 100% principal + 18% deposited GST + mandatory monthly compound interest without paying court-fee ad-valorem slabs.",
  },
  {
    id: "within-nov-30-credit-note-trap",
    tabLabel: "Before 30 Nov (s.34 Trap)",
    badge: "Audit Trap • CGST s.34",
    badgeTone: "bg-amber-50 border-amber-200 text-amber-800",
    title: "Client Refuses to Pay Before 30 November — Can You Just Issue a GST Credit Note to Recover Output Tax?",
    situation:
      "Your CA or accountant suggests issuing a GST credit note in GSTR-1 before the statutory November 30 deadline (following the financial year of supply) so you can reduce your current month's output tax liability and offset the unpaid invoice's GST.",
    gstReality:
      "DANGER: CGST Act Section 34(1) restricts GST credit notes strictly to four statutory triggers — (a) taxable value/tax charged exceeds payable, (b) goods returned by recipient, (c) goods/services found deficient, or (d) agreed post-supply discount under s.15(3)(b). Pure non-payment / bad debt is NOT a valid Section 34 ground.",
    recoveryPlaybook:
      "Only issue a GST Section 34 credit note if the buyer has actually returned the goods (with documented delivery challan / e-Way return) OR both parties sign a written settlement/deficiency addendum reducing the agreed price before 30 November AND the buyer reverses the matching ITC in GSTR-3B. For pure payment default, keep the invoice live and recover principal + GST legally.",
    steps: [
      "Audit whether supply was actually rendered/accepted or whether genuine return/deficiency occurred before 30 Nov deadline.",
      "Never issue a sham s.34 GST credit note for bad debt — GST audit wings disallow output adjustment and levy s.73/74A demand + penalty.",
      "If settling at a mutually agreed commercial haircut before 30 Nov, document a written price-revision/deficiency settlement and confirm buyer ITC reversal.",
      "If buyer simply refuses to pay for valid supply, retain full GST liability on record and dispatch a formal legal recovery notice.",
    ],
    outcome:
      "Avoids departmental s.73/74A reassessment penalties while preserving full legal standing to sue for 100% gross invoice value.",
  },
  {
    id: "non-msme-or-insolvent-buyer",
    tabLabel: "Non-MSME / Summary Suit",
    badge: "Order XXXVII CPC • Commercial Court",
    badgeTone: "bg-slate-100 border-slate-300 text-slate-800",
    title: "Medium Enterprise, Trading Firm or Non-Udyam Agency Facing Chronic Corporate Default on Tax-Paid Bills",
    situation:
      "You are a Medium Udyam unit, pure wholesale trader, or unregistered agency/freelancer excluded from MSME Samadhaan — and your corporate client owes ₹6,50,000 (including ₹99,152 already deposited GST). You need fast court-backed recovery without getting trapped in a 5-year ordinary civil suit.",
    gstReality:
      "Your tax invoice, e-Invoice IRN, GSTR-1 filing, and buyer's GSTR-2B reflection create a liquidated written commercial debt encompassing both taxable value and statutory GST. Under Income Tax s.36(1)(vii), writing off the debt only yields a ~25%–30% income-tax deduction (you still lose 70%+ cash), making active legal recovery vastly superior.",
    recoveryPlaybook:
      "Issue a 15-day pre-suit Advocate Demand Notice demanding gross invoice value (base + GST) + contractual/commercial interest (18% p.a.). For claims >= ₹3 Lakh, initiate mandatory Section 12A Commercial Court Pre-Institution Mediation (₹1,000 fee; settlements become enforceable awards) followed by an Order XXXVII CPC Summary Suit where the buyer cannot defend without court leave and security deposit.",
    steps: [
      "Audit Limitation Act Art. 14/15 (3 years from delivery or credit-period expiry) and pull any s.18 email/ledger acknowledgments.",
      "Serve Advocate Demand Notice citing Order XXXVII CPC, CGST s.16(2) 180-day ITC reversal, and pre-suit interest clause.",
      "If claim >= ₹3 Lakh, file Form-1 Section 12A Commercial Pre-Institution Mediation (DLSA) — many buyers settle here to avoid court records.",
      "File Order XXXVII Summary Suit (attaching invoice, PO, e-Way/delivery proof & BSA s.63 certificate) to recover principal + GST + interest + costs.",
    ],
    outcome:
      "Fast-track summary decree or mediated settlement award recovering full principal, deposited GST, interest, and legal costs.",
  },
];

export default function GstUnpaidInvoiceScenarioTabs() {
  const [activeId, setActiveId] = useState<string>(SELLER_SCENARIOS[0].id);
  const active = SELLER_SCENARIOS.find((s) => s.id === activeId) || SELLER_SCENARIOS[0];

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-3" role="tablist" aria-label="GST unpaid invoice recovery scenarios">
        {SELLER_SCENARIOS.map((scenario) => {
          const isActive = scenario.id === activeId;
          return (
            <button
              key={scenario.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(scenario.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isActive
                  ? "bg-[#DC2626] text-white shadow-md"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              {scenario.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider border ${active.badgeTone}`}
          >
            {active.badge}
          </span>
          <span className="text-xs font-semibold text-slate-500">
            Seller-Side Statutory Playbook
          </span>
        </div>

        <h3 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight mb-4">
          {active.title}
        </h3>

        <div className="space-y-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed mb-5">
          <div className="bg-white rounded-xl p-4 border border-slate-200">
            <span className="block text-[11px] font-black uppercase tracking-wider text-slate-500 mb-1">
              Commercial Ground Situation
            </span>
            <p>{active.situation}</p>
          </div>

          <div className="bg-amber-50/80 rounded-xl p-4 border border-amber-200">
            <span className="block text-[11px] font-black uppercase tracking-wider text-amber-800 mb-1">
              Statutory GST &amp; Tax Law Position
            </span>
            <p className="text-slate-800">{active.gstReality}</p>
          </div>

          <div className="bg-emerald-50/80 rounded-xl p-4 border border-emerald-200">
            <span className="block text-[11px] font-black uppercase tracking-wider text-emerald-800 mb-1">
              Advocate Recovery Strategy
            </span>
            <p className="text-slate-800">{active.recoveryPlaybook}</p>
          </div>
        </div>

        <div className="mb-5">
          <p className="text-xs font-black uppercase tracking-wider text-slate-900 mb-2.5">
            4-Step Execution Checklist
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {active.steps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-800"
              >
                <span className="w-5 h-5 rounded-full bg-[#DC2626] text-white flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-slate-900 text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="block text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 mb-0.5">
              Expected Recovery Outcome
            </span>
            <p className="text-xs sm:text-sm font-semibold text-slate-100">
              {active.outcome}
            </p>
          </div>
          <a
            href="#dual-track-cta"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold transition-colors shrink-0"
          >
            Send GST Notice &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
