"use client";

import React, { useState } from "react";

interface ScenarioItem {
  id: string;
  shortLabel: string;
  badge: string;
  dealerClaim: string;
  statutoryTruth: string;
  actionScript: string;
  recommendedRoute: string;
  typicalSaving: string;
}

const DEALER_SCENARIOS: ScenarioItem[] = [
  {
    id: "accessories",
    shortLabel: "Forced Accessories",
    badge: "Tie-In Condition · CPA s.2(41) & s.2(47)",
    dealerClaim:
      "\"This variant has a 4-month waiting list. Allotment is only possible if you buy our ₹35,000 essential accessories kit, ceramic coating, and extended warranty bundle.\"",
    statutoryTruth:
      "Conditioning the sale or timely allotment of a car, motorcycle, or EV on purchasing unwanted accessories is a textbook tie-in arrangement. It qualifies as a restrictive trade practice under Section 2(41) and an unfair trade practice under Section 2(47) of the Consumer Protection Act, 2019. Authorized dealerships cannot jump queues or withhold booked allotments to force accessory margins.",
    actionScript:
      "\"I have booked [Model/Variant] under Booking ID [XXX] solely on ex-showroom plus statutory RTO/TCS terms. Please confirm by email whether you are refusing delivery unless I purchase optional accessories worth ₹[Amount]. If so, I will escalate this proforma invoice to [OEM] Regional Customer Care and initiate legal action for restrictive trade practice.\"",
    recommendedRoute: "Refuse in writing + CC OEM Area Sales Manager; escalate to Advocate Notice if allotment is withheld.",
    typicalSaving: "₹12,000 – ₹75,000",
  },
  {
    id: "insurance",
    shortLabel: "In-House Insurance",
    badge: "Free Choice of Insurer · IRDAI MISP Rules",
    dealerClaim:
      "\"If you take outside insurance instead of our showroom policy, your cashless claims will be rejected and your manufacturer warranty could be affected.\"",
    statutoryTruth:
      "Both statements are false. Under IRDAI Motor Insurance Service Provider (MISP) Guidelines and Policyholder Protection norms, a buyer has absolute freedom to buy motor insurance from any IRDAI-licensed insurer or online portal. Manufacturer warranty is governed by the OEM service schedule, never by the insurer, and cashless tie-ups depend on the insurer's network garage agreement—not who sold the policy.",
    actionScript:
      "\"Under IRDAI norms, motor insurance is my free choice. I am sharing a comprehensive/zero-dep quote from [IRDAI Insurer] for ₹[Lower Amount] against your quote of ₹[Dealer Amount]. Please match the exact quote with identical IDV and add-ons, or release the chassis/engine number so I can issue my own policy prior to Vahan registration.\"",
    recommendedRoute: "Demand chassis/engine details in writing + cite IRDAI Bima Bharosa complaint if the dealer blocks outside cover.",
    typicalSaving: "₹10,000 – ₹45,000",
  },
  {
    id: "handling",
    shortLabel: "Handling / Logistics Fee",
    badge: "Ex-Showroom Cap · State Transport Circulars",
    dealerClaim:
      "\"Every showroom charges ₹12,500 as handling, yard logistics, PDI, and RTO documentation charges—it is printed in our system and cannot be removed.\"",
    statutoryTruth:
      "An OEM's ex-showroom price already accounts for transport to the dealership, stockyard storage, and pre-delivery inspection (PDI). Multiple State Transport Departments and High Courts—most notably in Delhi—have barred dealers from charging arbitrary handling, logistics, or incidental fees over ex-showroom price and actual statutory RTO receipts. Check your state transport department's circular and cross-verify exact statutory road tax on Parivahan.",
    actionScript:
      "\"Please issue a revised proforma invoice removing the ₹[Amount] handling/logistics/incidental fee and breaking down the RTO head into actual government road tax, registration fee, and HSRP charges payable against official Parivahan receipts. Any excess above ex-showroom price and statutory government receipts is unauthorized.\"",
    recommendedRoute: "Written removal request + Transport Dept. / RTO grievance + Advocate Legal Notice to Dealer & OEM.",
    typicalSaving: "₹5,000 – ₹25,000",
  },
  {
    id: "paid-refund",
    shortLabel: "Already Paid (Refund)",
    badge: "Post-Delivery Clawback · CPA s.35 & s.39",
    dealerClaim:
      "\"You signed the delivery docket and paid the full on-road invoice. No refund of accessories, handling fee, or extra insurance charge is possible after billing.\"",
    statutoryTruth:
      "A coerced payment made to secure delivery of an already-booked vehicle does not legalize an illegal charge. If you have WhatsApp chats, emails, or call records showing you objected before billing—or an itemized invoice showing unauthorized 'handling/logistics' charges or RTO over-collection compared to your Parivahan tax receipt—you can demand a full refund plus interest under CPA 2019.",
    actionScript:
      "\"My final tax invoice includes ₹[Amount] collected as unauthorized handling/RTO excess [and/or unconsented accessories], despite my written objection dated [Date]. Please refund ₹[Amount] to my bank account within 7 days, failing which my advocate will serve a formal legal notice to both the dealership and [OEM] before filing a District Consumer Commission claim.\"",
    recommendedRoute: "Advocate Legal Notice to Dealer + OEM (15-day cure window) -> District Commission via e-Jagriti.",
    typicalSaving: "100% Excess + Interest + Costs",
  },
];

export default function DealerChargesScenarioTabs() {
  const [activeId, setActiveId] = useState<string>(DEALER_SCENARIOS[0].id);
  const active = DEALER_SCENARIOS.find((s) => s.id === activeId) || DEALER_SCENARIOS[0];

  return (
    <div className="w-full">
      {/* Tab Selector Strip */}
      <div
        role="tablist"
        aria-label="Dealership overcharging scenarios"
        className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6"
      >
        {DEALER_SCENARIOS.map((item) => {
          const isSelected = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(item.id)}
              className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all text-left sm:text-center border cursor-pointer ${
                isSelected
                  ? "bg-[#DC2626] text-white border-[#DC2626] shadow-sm"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Active Scenario Panel */}
      <div
        role="tabpanel"
        className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-900 text-white">
            {active.badge}
          </span>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Typical Buyer Recovery / Saving: {active.typicalSaving}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-red-50/80 border border-red-200 rounded-xl p-4">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#DC2626] mb-1.5">
              What the Sales Executive Claims
            </p>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed italic">
              {active.dealerClaim}
            </p>
          </div>

          <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-4">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 mb-1.5">
              Actual Legal Position in India
            </p>
            <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
              {active.statutoryTruth}
            </p>
          </div>
        </div>

        <div className="bg-white border-l-4 border-[#DC2626] rounded-r-xl p-4 shadow-xs border-y border-r border-slate-200">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
            Exact Written Line to Send by Email / WhatsApp
          </p>
          <p className="text-xs sm:text-sm text-slate-900 font-medium leading-relaxed">
            {active.actionScript}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-xs text-slate-600">
          <p>
            <strong className="text-slate-900">Best Escalation Track:</strong> {active.recommendedRoute}
          </p>
        </div>
      </div>
    </div>
  );
}
