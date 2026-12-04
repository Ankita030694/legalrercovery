"use client";

import React, { useState } from "react";

interface StakeholderLens {
  id: string;
  tabLabel: string;
  roleTitle: string;
  primaryMetric: string;
  strategicProblem: string;
  dedicatedSolution: string;
  statutoryLevers: string[];
  boardDeliverable: string;
}

const STAKEHOLDER_LENSES: StakeholderLens[] = [
  {
    id: "board-md",
    tabLabel: "Board & MD",
    roleTitle: "Board of Directors & Managing Director",
    primaryMetric: "GNPA / NNPA Compression & Investor P/B Valuation",
    strategicProblem:
      "Fragmented local panels and voice-only collection agencies leave delinquent loans trapped in aging buckets across quarters. Analysts penalize elevated Net NPA ratios and erratic credit-cost surprises with discounted price-to-book (P/B) valuation multiples and higher wholesale borrowing spreads.",
    dedicatedSolution:
      "A single institutional legal recovery partner establishes uniform pan-India escalation velocity—intervening at SMA-2 (Day 61–90) before RBI day-end NPA stamping locks the account, and compressing post-NPA realization cycles through synchronized statutory tracks.",
    statutoryLevers: [
      "RBI Prudential Framework & IRACP Daily Day-End NPA Norms",
      "SARFAESI Act, 2002 (ss.13(2), 13(3A), 13(4), 14)",
      "Legal Services Authorities Act, 1987 (ss.19–21 National Lok Adalat)",
    ],
    boardDeliverable:
      "Quarterly Board Stressed-Asset Pack tracking vintage cure velocity, provision write-back pipeline, and statutory limitation zero-expiry assurance.",
  },
  {
    id: "cro",
    tabLabel: "Chief Risk Officer",
    roleTitle: "Chief Risk Officer (CRO) & Credit Risk Committee",
    primaryMetric: "CET1 / CRAR Preservation & Loss Given Default (LGD)",
    strategicProblem:
      "Every quarter an account drifts from Sub-Standard into Doubtful-2/3 or Loss forces steeper IRACP provisioning (up to 100% on unsecured exposure) and elevates Loss Given Default (LGD) parameters. Unmonitored Limitation Act clocks (Article 19 / 3-year bar) silently convert recoverable principal into permanent write-offs.",
    dedicatedSolution:
      "Automated risk-bucket triage routes secured high-value accounts immediately into defect-free SARFAESI/DRT filings while sweeping sub-₹20 Lakh retail and MSME delinquencies into parallel Section 25 PSS Act, Section 138 NI Act, and pre-litigation Lok Adalat dockets before limitation risk builds.",
    statutoryLevers: [
      "Limitation Act, 1963 (Art. 19, ss.18 & 19 debt acknowledgment resets)",
      "Recovery of Debts and Bankruptcy (RDB) Act, 1993 (s.19 ≥ ₹20 Lakh)",
      "Payment and Settlement Systems Act, 2007 (s.25 e-NACH / AutoPay)",
    ],
    boardDeliverable:
      "Bucket-wise LGD compression analytics, real-time limitation expiry radar, and collateral perfection audits (CERSAI s.26D & BSA s.63 readiness).",
  },
  {
    id: "cfo",
    tabLabel: "Chief Financial Officer",
    roleTitle: "Chief Financial Officer (CFO) & Treasury Head",
    primaryMetric: "Provision Write-Backs, RoA Lift & Cost-to-Recover ROI",
    strategicProblem:
      "Decentralized advocate retainers (₹15,000–₹35,000+ per bespoke notice) and high agency commissions (15%–35% of realizations) make recovering sub-₹20 Lakh retail, credit-card, and Mudra NPAs economically inverted—forcing premature technical write-offs that depress Return on Assets (RoA).",
    dedicatedSolution:
      "Standardized bulk legal notice infrastructure replaces variable agency commissions and opaque hourly litigation billing with predictable institutional per-case economics, unlocking positive net-present-value recovery even across ₹25,000–₹15 Lakh retail cohorts.",
    statutoryLevers: [
      "Legal Services Authorities Act s.21 (zero court fee; court-fee refund on settlement)",
      "CPC Order XXXVII Summary Suits & Order XXI Decree Execution",
      "Income-Tax & RBI Technical Write-Off / Compromise Settlement Governance",
    ],
    boardDeliverable:
      "Transparent cost-per-rupee-recovered ledger, provision release forecast by quarter, and predictable annual legal OpEx budgeting.",
  },
  {
    id: "cco-gc",
    tabLabel: "CCO & General Counsel",
    roleTitle: "Chief Compliance Officer (CCO) & General Counsel",
    primaryMetric: "Zero RBI Supervisory Restrictions & Evidentiary Integrity",
    strategicProblem:
      "Unregulated telecallers and third-party field agencies routinely breach RBI Fair Practices Code calling windows (8 AM–7 PM), IIBF DRA certification mandates, and Supreme Court anti-coercion rulings—exposing bank boards to RBI monetary penalties, supervisory business embargoes, and vicarious criminal FIRs.",
    dedicatedSolution:
      "Shifting delinquent escalation from aggressive voice/field outreach to advocate-drafted statutory notices dispatched over verified Email, Business WhatsApp, and Speed Post RPAD—each backed by cryptographic BSA 2023 Section 63 certificates—insulates the bank completely under RBI outsourcing directions.",
    statutoryLevers: [
      "RBI Fair Practices Code & Outsourcing of Financial Services Directions",
      "Bharatiya Sakshya Adhiniyam (BSA), 2023 (s.63 Part A & Part B)",
      "Supreme Court Mandates (ICICI Bank v. Prakash Kaur; Citicorp Maruti Finance)",
    ],
    boardDeliverable:
      "100% immutable communication audit log, zero-harassment compliance attestation, and defect-free SARFAESI s.13(3A) / s.14 checklists.",
  },
];

export default function DedicatedPartnerBoardTabs() {
  const [activeTab, setActiveTab] = useState<string>(STAKEHOLDER_LENSES[0].id);
  const current =
    STAKEHOLDER_LENSES.find((item) => item.id === activeTab) || STAKEHOLDER_LENSES[0];

  return (
    <div className="w-full">
      <div
        role="tablist"
        aria-label="Executive perspectives on dedicated legal recovery partners"
        className="flex flex-wrap gap-2 mb-5"
      >
        {STAKEHOLDER_LENSES.map((item) => {
          const isSelected = item.id === activeTab;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${item.id}`}
              id={`tab-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                isSelected
                  ? "bg-[#DC2626] text-white border-[#DC2626] shadow-sm"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
        className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#DC2626] block">
              Executive Decision Lens
            </span>
            <h3 className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
              {current.roleTitle}
            </h3>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-900 text-white self-start sm:self-center">
            KPI: {current.primaryMetric}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-50/70 border border-red-200 rounded-xl p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626] mb-1.5">
              Risk of Fragmented Agencies &amp; Panels
            </p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {current.strategicProblem}
            </p>
          </div>

          <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 mb-1.5">
              Dedicated Legal Recovery Partner Advantage
            </p>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              {current.dedicatedSolution}
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Statutory &amp; Regulatory Instruments Activated
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {current.statutoryLevers.map((lever, idx) => (
              <li
                key={idx}
                className="text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2"
              >
                {lever}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-900 text-slate-100 rounded-xl p-4 text-xs sm:text-sm leading-relaxed">
          <strong className="text-amber-400 font-bold">Boardroom Governance Output: </strong>
          {current.boardDeliverable}
        </div>
      </div>
    </div>
  );
}
