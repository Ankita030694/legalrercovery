"use client";

import React, { useState } from "react";

type MythCategory = "all" | "mandatory" | "timelines-cost" | "exemptions" | "settlement-msme";

interface MythFactItem {
  id: string;
  number: string;
  category: Exclude<MythCategory, "all">;
  categoryLabel: string;
  myth: string;
  factHeadline: string;
  factBody: string;
  statuteHook: string;
  smeTakeaway: string;
}

const MYTH_FACT_ITEMS: MythFactItem[] = [
  {
    id: "myth-optional",
    number: "01",
    category: "mandatory",
    categoryLabel: "Mandatory Gate",
    myth: "“Section 12A mediation is optional — the court will simply refer us to mediation after I file my commercial suit.”",
    factHeadline: "Mandatory pre-condition; skipping it triggers automatic plaint rejection.",
    factBody:
      "In Patil Automation Pvt. Ltd. v. Rakheja Engineers Pvt. Ltd. (2022), the Supreme Court ruled that Section 12A of the Commercial Courts Act, 2015 is strictly mandatory for any commercial suit filed after 20 August 2022 that does not genuinely contemplate urgent interim relief. A Commercial Court can reject your plaint suo motu under Order VII Rule 11 CPC even if the defendant has not appeared yet.",
    statuteHook: "Commercial Courts Act, 2015 s.12A(1) & Patil Automation (SC, 2022)",
    smeTakeaway:
      "Never pay heavy ad-valorem court fees on a ₹3 Lakh+ commercial money suit before securing either a DLSA Non-Starter Report or an advocate-vetted urgent interim relief plea.",
  },
  {
    id: "myth-principal-only",
    number: "02",
    category: "mandatory",
    categoryLabel: "Mandatory Gate",
    myth: "“My unpaid invoice is ₹2.65 Lakh — below ₹3 Lakh — so Section 12A does not apply to me.”",
    factHeadline: "Specified Value includes principal PLUS pre-suit interest up to filing.",
    factBody:
      "Under Section 12(1)(a) of the Commercial Courts Act, 2015, the ₹3,00,000 Specified Value for a money recovery suit is calculated on the total amount claimed on the date of filing — principal invoice value plus accrued contractual or statutory interest. If your ₹2.65 Lakh invoice carries ₹47,700 in overdue interest, your Specified Value becomes ₹3,12,700 and Section 12A kicks in automatically.",
    statuteHook: "Commercial Courts Act, 2015 s.2(1)(i) & s.12(1)(a)",
    smeTakeaway:
      "Always verify principal + interest together before choosing between Ordinary Civil Court (sub-₹3L) and Commercial Court (₹3L+).",
  },
  {
    id: "myth-fake-injunction",
    number: "03",
    category: "exemptions",
    categoryLabel: "Skipping 12A",
    myth: "“I can bypass Section 12A easily by adding a routine bank-freeze or injunction prayer to my recovery plaint.”",
    factHeadline: "Sham or camouflaged urgent relief prayers fail under Yamini Manohar.",
    factBody:
      "In Yamini Manohar v. T.K.D. Keerthi (SC, 2023), the Supreme Court held that plaintiffs cannot defeat Section 12A by drafting an artificial urgent interim application. While you do not need to prove at the threshold that interim relief will ultimately be granted, the plaint, supporting documents, and contemporaneous conduct must genuinely show urgency — such as documented evidence that the debtor is stripping factory assets or closing accounts under Order XXXVIII Rule 5 CPC.",
    statuteHook: "Yamini Manohar v. T.K.D. Keerthi (SC, 2023) & CPC Order XXXVIII Rule 5",
    smeTakeaway:
      "Only skip Section 12A if you possess concrete, dated proof of asset disposal or irreparable harm; otherwise DLSA mediation is far safer and faster than fighting a rejection appeal.",
  },
  {
    id: "myth-stuck-5-months",
    number: "04",
    category: "timelines-cost",
    categoryLabel: "Timelines & Cost",
    myth: "“If my client refuses to pick up DLSA notices, my claim stays frozen for 3 to 5 months.”",
    factHeadline: "A non-responsive debtor triggers a Non-Starter Report in roughly 20–30 days.",
    factBody:
      "Under Rule 3 of the Commercial Courts (Pre-Institution Mediation and Settlement) Rules, 2018 (PIMS Rules), the District Legal Services Authority (DLSA) issues Form-2 notice giving the debtor 10 days to appear, followed by one final 10-day notice if they fail to show up or refuse mediation. Once the debtor skips both notices or declines participation, DLSA closes the file and issues a Form-3 Non-Starter Report immediately — you do not wait 3 months, and the time spent at DLSA is excluded from your 3-year limitation clock.",
    statuteHook: "PIMS Rules 2018 Rule 3(2)–(6), Form-3 & Section 12A(3) Proviso",
    smeTakeaway:
      "Even if your client ghosts DLSA, you pay zero mediator fees (only the ₹1,000 filing fee), pause your limitation clock, and unlock your Commercial Court filing gate quickly.",
  },
  {
    id: "myth-expensive",
    number: "05",
    category: "timelines-cost",
    categoryLabel: "Timelines & Cost",
    myth: "“Section 12A mediation costs as much as hiring a litigation lawyer for a full court trial.”",
    factHeadline: "Filing Form-1 costs just ₹1,000; mediator fees apply only if both sides join.",
    factBody:
      "To initiate pre-institution mediation before DLSA/SLSA under the PIMS Rules 2018, the applicant pays a flat ₹1,000 non-refundable filing fee with Form-1. If the debtor never shows up and a Non-Starter Report is issued, you owe no further mediation fee. Only if the opposite party agrees to mediate do both parties split the statutory Schedule II mediator fee (starting at ₹15,000 total — ₹7,500 per side — for claims between ₹3 Lakh and ₹10 Lakh), which is a fraction of ad-valorem court fees and multi-year litigation retainers.",
    statuteHook: "PIMS Rules 2018 Rule 3(1) & Schedule II Mediator Fee Slab",
    smeTakeaway:
      "At ₹1,000 upfront (or ₹7,500 per side if settled for a ₹3L–₹10L claim), Section 12A is dramatically cheaper than ad-valorem court fees.",
  },
  {
    id: "myth-paper-promise",
    number: "06",
    category: "settlement-msme",
    categoryLabel: "Settlements & MSME",
    myth: "“A mediated settlement at DLSA is just an informal MOU — if the debtor defaults again, I start from zero.”",
    factHeadline: "A signed Section 12A settlement has the legal force of an Arbitral Award.",
    factBody:
      "Under Section 12A(5) of the Commercial Courts Act, 2015, a Form-4 settlement signed by both parties and the mediator has the exact same legal status and effect as an Arbitral Award on agreed terms under Section 30(4) of the Arbitration and Conciliation Act, 1996. Similarly, settlements executed through institutional or online mediation under Section 27 of the Mediation Act, 2023 are enforceable directly like a civil court judgment/decree. If the debtor skips an instalment, you go straight to Order XXI execution to attach bank accounts — no fresh recovery suit needed.",
    statuteHook: "Commercial Courts Act s.12A(5), Arbitration Act s.30(4) & Mediation Act 2023 s.27",
    smeTakeaway:
      "Always record instalment schedules inside a formal Section 12A Form-4 settlement or Mediation Act 2023 MSA instead of casual WhatsApp or email promises.",
  },
  {
    id: "myth-msme-blocked",
    number: "07",
    category: "settlement-msme",
    categoryLabel: "Settlements & MSME",
    myth: "“I hold a Micro/Small Udyam certificate — I still have to finish DLSA Section 12A before filing MSME Samadhaan.”",
    factHeadline: "MSME Samadhaan / MSEFC has its own statutory conciliation — no Section 12A needed.",
    factBody:
      "Section 12A applies strictly before instituting a commercial suit in a Commercial Court. If you are a Udyam-registered Micro or Small enterprise filing a delayed-payment reference before the Micro and Small Enterprises Facilitation Council (MSEFC) or the MSME ODR Portal under Section 18 of the MSMED Act, 2006, MSEFC conducts its own mandatory statutory conciliation before arbitration — you do not file DLSA Form-1 first. (Note: Medium enterprises and pure traders are excluded from MSEFC Section 18 and must use the Commercial Court + Section 12A track for ₹3L+ claims.)",
    statuteHook: "MSMED Act, 2006 s.18 & Commercial Courts Act s.12A(1)",
    smeTakeaway:
      "Micro/Small Udyam units can choose MSEFC/MSME ODR (with 3x RBI Bank Rate compound interest) directly; non-MSME freelancers, agencies, traders, and Medium units follow Section 12A.",
  },
];

const FILTER_TABS: { id: MythCategory; label: string; count: number }[] = [
  { id: "all", label: "All 7 Myths", count: 7 },
  { id: "mandatory", label: "Mandatory Gate", count: 2 },
  { id: "exemptions", label: "Skipping 12A", count: 1 },
  { id: "timelines-cost", label: "Timelines & Cost", count: 2 },
  { id: "settlement-msme", label: "Settlements & MSME", count: 2 },
];

export default function PreInstitutionMediationMythFactTabs() {
  const [selectedCategory, setSelectedCategory] = useState<MythCategory>("all");

  const visibleItems =
    selectedCategory === "all"
      ? MYTH_FACT_ITEMS
      : MYTH_FACT_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-5">
      {/* Filter Pill Bar */}
      <div
        role="tablist"
        aria-label="Filter Section 12A myths by category"
        className="flex flex-wrap gap-2"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(tab.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                isActive
                  ? "bg-[#DC2626] text-white border-[#DC2626] shadow-sm"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                  isActive ? "bg-white/20 text-white" : "bg-slate-200/80 text-slate-600"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Myth vs Fact Cards Grid */}
      <div className="space-y-4">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
          >
            {/* Top Myth Strip */}
            <div className="bg-red-50/80 border-b border-red-100 px-4 sm:px-5 py-3.5 flex items-start gap-3">
              <span className="shrink-0 inline-flex items-center justify-center px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-[#DC2626] text-white mt-0.5">
                MYTH {item.number}
              </span>
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  {item.myth}
                </p>
              </div>
            </div>

            {/* Bottom Fact Body */}
            <div className="p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  VERIFIED FACT
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-emerald-900">
                  {item.factHeadline}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {item.factBody}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-200/80">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                    Statutory / Judicial Authority
                  </span>
                  <p className="text-xs font-semibold text-slate-800">{item.statuteHook}</p>
                </div>
                <div className="bg-amber-50/70 rounded-xl p-3 border border-amber-200/80">
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-800 mb-1">
                    Practical SME &amp; Freelancer Action
                  </span>
                  <p className="text-xs font-medium text-amber-950">{item.smeTakeaway}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
