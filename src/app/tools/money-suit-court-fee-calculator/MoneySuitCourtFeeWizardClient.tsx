"use client";

import React, { useId, useMemo, useState } from "react";
import Link from "next/link";
import { PaymentModal } from "@/components/PaymentModal";
import { DEFAULT_FUNNEL_SETTINGS } from "@/lib/funnel-config";
import {
  OTHER_INDIAN_STATES,
  VERIFIED_COURT_FEE_SCHEDULES,
  VERIFIED_STATE_LIST,
  formatINR,
  type MoneySuitType,
  type StateSelectionCode,
  type VerifiedStateCode,
} from "@/data/court-fees";

type WizardStep = 1 | 2 | 3;

const PRINCIPAL_PRESETS = [
  { label: "₹50,000", value: 50000 },
  { label: "₹1,50,000", value: 150000 },
  { label: "₹2,50,000", value: 250000 },
  { label: "₹5,00,000", value: 500000 },
  { label: "₹12,00,000", value: 1200000 },
];

export default function MoneySuitCourtFeeWizardClient() {
  const [step, setStep] = useState<WizardStep>(1);

  // Step 1: State + Suit Type
  const [stateSelection, setStateSelection] = useState<StateSelectionCode>("delhi");
  const [otherStateName, setOtherStateName] = useState<string>(OTHER_INDIAN_STATES[0].name);
  const [suitType, setSuitType] = useState<MoneySuitType>("ordinary-civil");

  // Step 2: Principal + Pre-Suit Interest
  const [principal, setPrincipal] = useState<number>(250000);
  const [includeInterest, setIncludeInterest] = useState<boolean>(true);
  const [interestMode, setInterestMode] = useState<"rate" | "direct">("rate");
  const [annualRatePct, setAnnualRatePct] = useState<number>(12);
  const [overdueMonths, setOverdueMonths] = useState<number>(12);
  const [directInterest, setDirectInterest] = useState<number>(30000);

  // UI helpers
  const [copied, setCopied] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const baseNoticePrice = DEFAULT_FUNNEL_SETTINGS.basePricePerOpposition;

  const principalId = useId();
  const rateId = useId();
  const monthsId = useId();
  const directInterestId = useId();
  const otherStateId = useId();

  const calculation = useMemo(() => {
    const cleanPrincipal = Math.max(0, principal);
    let interestClaimed = 0;

    if (includeInterest && cleanPrincipal > 0) {
      if (interestMode === "rate") {
        const rate = Math.max(0, annualRatePct) / 100;
        const months = Math.max(0, overdueMonths);
        interestClaimed = Math.round(cleanPrincipal * rate * (months / 12));
      } else {
        interestClaimed = Math.max(0, Math.round(directInterest));
      }
    }

    const totalValuation = cleanPrincipal + interestClaimed;
    const isVerified = stateSelection !== "other";
    const schedule = isVerified
      ? VERIFIED_COURT_FEE_SCHEDULES[stateSelection as VerifiedStateCode]
      : null;

    const feeOutcome = schedule ? schedule.calculateFee(totalValuation) : null;
    const estimatedFee = feeOutcome ? feeOutcome.fee : null;
    const effectivePct =
      estimatedFee !== null && totalValuation > 0 ? (estimatedFee / totalValuation) * 100 : 0;

    const feeMultipleOverNotice =
      estimatedFee !== null && baseNoticePrice > 0 ? estimatedFee / baseNoticePrice : null;

    const allStateComparisons = VERIFIED_STATE_LIST.map((st) => {
      const res = st.calculateFee(totalValuation);
      return {
        code: st.code,
        name: st.name,
        majorCities: st.majorCities,
        fee: res.fee,
        effectivePct: totalValuation > 0 ? (res.fee / totalValuation) * 100 : 0,
        capSummary: st.capSummary,
        isCapped: st.isCapped,
      };
    });

    const isCommercialThresholdAlert = totalValuation >= 300000;

    return {
      cleanPrincipal,
      interestClaimed,
      totalValuation,
      isVerified,
      schedule,
      feeOutcome,
      estimatedFee,
      effectivePct,
      feeMultipleOverNotice,
      allStateComparisons,
      isCommercialThresholdAlert,
    };
  }, [
    principal,
    includeInterest,
    interestMode,
    annualRatePct,
    overdueMonths,
    directInterest,
    stateSelection,
    baseNoticePrice,
  ]);

  const handleCopySummary = async () => {
    const suitLabel =
      suitType === "order-37-summary"
        ? "Order XXXVII CPC Summary Suit"
        : "Ordinary Civil Money Recovery Suit (CPC Order VII)";

    const stateLine = calculation.schedule
      ? `Filing State: ${calculation.schedule.name} (${calculation.schedule.statuteName})`
      : `Filing State: ${otherStateName} (Schedule not yet verified — confirm at local Civil Court counter)`;

    const feeLine =
      calculation.estimatedFee !== null && calculation.feeOutcome
        ? `Estimated Ad-Valorem Court Fee: ${formatINR(calculation.estimatedFee)} (${calculation.effectivePct.toFixed(2)}% | Slab: ${calculation.feeOutcome.slabApplied})`
        : `Estimated Ad-Valorem Court Fee: Verify with local Civil Court / State e-Court Fee portal`;

    const summary = [
      `MONEY RECOVERY SUIT COURT FEE ESTIMATE (LegalRecovery.in)`,
      `Suit Type: ${suitLabel}`,
      stateLine,
      `Principal Claimed: ${formatINR(calculation.cleanPrincipal)}`,
      `Pre-Suit Interest Included: ${formatINR(calculation.interestClaimed)}`,
      `Total Plaint Valuation (CPC Order VII): ${formatINR(calculation.totalValuation)}`,
      feeLine,
      `Notice-First Benchmark: Legal Notice via LegalRecovery.in = ${formatINR(baseNoticePrice)} (zero court fee upfront)`,
      `Lok Adalat / s.89 CPC Settlement Refund: Up to 100% court-fee refund under s.21 LSA Act & s.16 CFA`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const stepsMeta: { num: WizardStep; title: string; subtitle: string }[] = [
    { num: 1, title: "State & Suit Type", subtitle: "Jurisdiction + Civil / Order 37" },
    { num: 2, title: "Claim Valuation", subtitle: "Principal + Pre-Suit Interest" },
    { num: 3, title: "Fee & Notice Comparison", subtitle: "Ad-Valorem Stamp vs ₹999 Notice" },
  ];

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
        {/* Wizard Header & Stepper */}
        <div className="bg-slate-900 text-white px-5 py-4 sm:px-6 border-b border-slate-800 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-red-400 block">
                3-Step Ad-Valorem Court Fee Estimator • Verified State Schedules Only
              </span>
              <p className="text-sm sm:text-base font-bold text-white">
                Ordinary Civil Money Suit &amp; Order XXXVII Summary Suit Calculator
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-700/60 self-start sm:self-center">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              6 Verified State Acts (As of Dec 2026)
            </span>
          </div>

          {/* Clickable Step Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {stepsMeta.map((item) => {
              const isActive = step === item.num;
              const isCompleted = step > item.num;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setStep(item.num)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#DC2626] border-[#DC2626] text-white shadow-sm"
                      : isCompleted
                      ? "bg-slate-800 border-emerald-600/60 text-slate-100 hover:bg-slate-700"
                      : "bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 ${
                      isActive
                        ? "bg-white text-[#DC2626]"
                        : isCompleted
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-slate-700 text-slate-200"
                    }`}
                  >
                    {isCompleted ? "✓" : item.num}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold leading-tight truncate">
                      Step {item.num}: {item.title}
                    </span>
                    <span
                      className={`block text-[10px] truncate ${
                        isActive ? "text-red-100" : "text-slate-400"
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Context Summary Strip */}
        <div className="bg-slate-50 border-b border-slate-200 px-5 py-3 sm:px-6 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600">
            <span>
              <strong className="text-slate-900">State:</strong>{" "}
              {calculation.schedule ? calculation.schedule.name : `${otherStateName} (Unverified)`}
            </span>
            <span>
              <strong className="text-slate-900">Suit:</strong>{" "}
              {suitType === "order-37-summary" ? "Order 37 Summary" : "Ordinary Civil Money Suit"}
            </span>
            <span>
              <strong className="text-slate-900">Plaint Value:</strong>{" "}
              {formatINR(calculation.totalValuation)}
            </span>
          </div>
          {calculation.estimatedFee !== null ? (
            <span className="font-extrabold text-[#DC2626]">
              Est. Fee: {formatINR(calculation.estimatedFee)} ({calculation.effectivePct.toFixed(2)}%)
            </span>
          ) : (
            <span className="font-bold text-amber-700">Verify Schedule at Local Court</span>
          )}
        </div>

        {/* Wizard Body */}
        <div className="p-5 sm:p-6 md:p-8 space-y-6">
          {/* STEP 1: STATE + SUIT TYPE */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-3">
                  1A. Select Filing State (Where Civil Court Has Territorial Jurisdiction)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {VERIFIED_STATE_LIST.map((st) => {
                    const selected = stateSelection === st.code;
                    return (
                      <button
                        key={st.code}
                        type="button"
                        onClick={() => setStateSelection(st.code)}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          selected
                            ? "border-[#DC2626] bg-red-50/70 ring-2 ring-red-100"
                            : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-extrabold text-sm text-slate-900">{st.name}</span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              st.isCapped
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-slate-100 text-slate-700"
                            }`}
                          >
                            {st.isCapped ? "Capped ₹3L" : "Verified"}
                          </span>
                        </div>
                        <span className="block text-[11px] text-slate-500 mb-1">
                          {st.majorCities}
                        </span>
                        <span className="block text-[11px] font-semibold text-slate-700">
                          {st.capSummary}
                        </span>
                      </button>
                    );
                  })}

                  {/* Other State / UT option */}
                  <button
                    type="button"
                    onClick={() => setStateSelection("other")}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer sm:col-span-2 lg:col-span-3 ${
                      stateSelection === "other"
                        ? "border-amber-500 bg-amber-50 ring-2 ring-amber-100"
                        : "border-dashed border-slate-300 bg-slate-50/70 hover:border-slate-400"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-extrabold text-sm text-slate-900 block">
                          Other Indian State / Union Territory (Verify With Court)
                        </span>
                        <span className="text-[11px] text-slate-600">
                          Gujarat, West Bengal, Rajasthan, Telangana, Andhra Pradesh, Kerala, MP,
                          Punjab, Bihar &amp; others — we never guess unverified state slabs.
                        </span>
                      </div>
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                        Court Counter Verification
                      </span>
                    </div>
                  </button>
                </div>

                {stateSelection === "other" && (
                  <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
                    <label
                      htmlFor={otherStateId}
                      className="block text-xs font-bold text-amber-950"
                    >
                      Choose your state/UT for a tailored court-registry verification checklist:
                    </label>
                    <select
                      id={otherStateId}
                      value={otherStateName}
                      onChange={(e) => setOtherStateName(e.target.value)}
                      className="w-full sm:max-w-md rounded-xl border border-amber-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-900 focus:border-[#DC2626] focus:outline-none"
                    >
                      {OTHER_INDIAN_STATES.map((opt) => (
                        <option key={opt.name} value={opt.name}>
                          {opt.name} — {opt.statuteHint}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-800 mb-3">
                  1B. Select Money Suit Procedure
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <button
                    type="button"
                    onClick={() => setSuitType("ordinary-civil")}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      suitType === "ordinary-civil"
                        ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    <span className="block font-extrabold text-sm mb-1">
                      Ordinary Civil Money Recovery Suit (CPC Order VII)
                    </span>
                    <span
                      className={`block text-xs leading-relaxed ${
                        suitType === "ordinary-civil" ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      Friendly loans, informal advances, security deposits, unpaid contractor/salary
                      claims, or disputed balances requiring full oral &amp; documentary trial.
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSuitType("order-37-summary")}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      suitType === "order-37-summary"
                        ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                    }`}
                  >
                    <span className="block font-extrabold text-sm mb-1">
                      Order XXXVII CPC Summary Suit (Fast-Track)
                    </span>
                    <span
                      className={`block text-xs leading-relaxed ${
                        suitType === "order-37-summary" ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      Written loan agreement, promissory note, cheque/hundi, or acknowledged invoice.
                      Same ad-valorem court fee, but defendant must seek leave to defend in 10 days.
                    </span>
                  </button>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl font-bold text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white transition-colors shadow-sm cursor-pointer"
                >
                  Next: Enter Claim Valuation →
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: PRINCIPAL + INTEREST CLAIMED */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor={principalId}
                    className="text-xs font-extrabold uppercase tracking-wider text-slate-800"
                  >
                    2A. Unpaid Principal Amount (₹)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {PRINCIPAL_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => setPrincipal(preset.value)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          principal === preset.value
                            ? "bg-[#DC2626] border-[#DC2626] text-white"
                            : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  id={principalId}
                  type="number"
                  min={0}
                  step={5000}
                  value={principal}
                  onChange={(e) => setPrincipal(Number(e.target.value) || 0)}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base font-bold text-slate-900 focus:border-[#DC2626] focus:outline-none focus:ring-2 focus:ring-red-100"
                />
              </div>

              {/* Pre-Suit Interest Toggle & Inputs */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                      2B. Pre-Suit Interest Claimed Up to Filing Date
                    </p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      Under Section 7(i) of the Court-Fees Act &amp; CPC Order VII, any pre-suit
                      interest claimed in the plaint is added to Principal when computing court fees.
                    </p>
                  </div>
                  <div className="inline-flex rounded-xl border border-slate-300 bg-white p-1 shrink-0 self-start">
                    <button
                      type="button"
                      onClick={() => setIncludeInterest(true)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                        includeInterest ? "bg-slate-900 text-white" : "text-slate-600"
                      }`}
                    >
                      Include Interest
                    </button>
                    <button
                      type="button"
                      onClick={() => setIncludeInterest(false)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                        !includeInterest ? "bg-slate-900 text-white" : "text-slate-600"
                      }`}
                    >
                      Principal Only
                    </button>
                  </div>
                </div>

                {includeInterest && (
                  <div className="space-y-4 pt-2 border-t border-slate-200">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setInterestMode("rate")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                          interestMode === "rate"
                            ? "bg-white border-slate-900 text-slate-900 shadow-xs"
                            : "bg-slate-100 border-slate-200 text-slate-600"
                        }`}
                      >
                        Calculate by Interest Rate &amp; Months
                      </button>
                      <button
                        type="button"
                        onClick={() => setInterestMode("direct")}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                          interestMode === "direct"
                            ? "bg-white border-slate-900 text-slate-900 shadow-xs"
                            : "bg-slate-100 border-slate-200 text-slate-600"
                        }`}
                      >
                        Enter Exact Interest Amount (₹)
                      </button>
                    </div>

                    {interestMode === "rate" ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label
                            htmlFor={rateId}
                            className="block text-xs font-bold text-slate-700 mb-1.5"
                          >
                            Agreed / Reasonable Interest Rate (% p.a.)
                          </label>
                          <input
                            id={rateId}
                            type="number"
                            min={0}
                            max={36}
                            step={1}
                            value={annualRatePct}
                            onChange={(e) => setAnnualRatePct(Number(e.target.value) || 0)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#DC2626] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={monthsId}
                            className="block text-xs font-bold text-slate-700 mb-1.5"
                          >
                            Overdue Duration (Months up to Filing)
                          </label>
                          <input
                            id={monthsId}
                            type="number"
                            min={0}
                            max={36}
                            step={1}
                            value={overdueMonths}
                            onChange={(e) => setOverdueMonths(Number(e.target.value) || 0)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#DC2626] focus:outline-none"
                          />
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label
                          htmlFor={directInterestId}
                          className="block text-xs font-bold text-slate-700 mb-1.5"
                        >
                          Total Pre-Suit Interest Claimed in Plaint (₹)
                        </label>
                        <input
                          id={directInterestId}
                          type="number"
                          min={0}
                          step={1000}
                          value={directInterest}
                          onChange={(e) => setDirectInterest(Number(e.target.value) || 0)}
                          className="w-full sm:max-w-sm rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-[#DC2626] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Plaint Valuation Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] font-semibold uppercase text-slate-500 block">
                    Principal Amount
                  </span>
                  <span className="text-lg font-extrabold text-slate-900">
                    {formatINR(calculation.cleanPrincipal)}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] font-semibold uppercase text-slate-500 block">
                    Pre-Suit Interest Added
                  </span>
                  <span className="text-lg font-extrabold text-emerald-700">
                    + {formatINR(calculation.interestClaimed)}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-slate-900 text-white">
                  <span className="text-[11px] font-semibold uppercase text-slate-400 block">
                    Total Plaint Valuation
                  </span>
                  <span className="text-lg font-black text-white">
                    {formatINR(calculation.totalValuation)}
                  </span>
                </div>
              </div>

              {calculation.isCommercialThresholdAlert && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950">
                  <strong>Commercial Dispute ≥ ₹3,00,000?</strong> If this claim arises from a
                  commercial trade/B2B contract (Section 2(1)(c) Commercial Courts Act, 2015),
                  mandatory Section 12A mediation applies. Use our dedicated{" "}
                  <Link
                    href="/tools/commercial-court-specified-value-fee-interest-calculator"
                    className="text-[#DC2626] font-bold underline"
                  >
                    Commercial Court Specified-Value &amp; Interest Calculator
                  </Link>{" "}
                  for Section 12(1)(a) &amp; ROI analysis.
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3 rounded-xl font-bold text-sm bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors cursor-pointer"
                >
                  ← Back to State &amp; Suit Type
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-xl font-bold text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white transition-colors shadow-sm cursor-pointer"
                >
                  Calculate Court Fee &amp; Compare Notice Cost →
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: ESTIMATED COURT FEE + NOTICE-FIRST COMPARISON CARD */}
          {step === 3 && (
            <div className="space-y-6">
              {calculation.schedule && calculation.feeOutcome && calculation.estimatedFee !== null ? (
                <>
                  {/* Verified State Result Banner */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2 bg-slate-900 text-white rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-red-400">
                          {calculation.schedule.name} •{" "}
                          {suitType === "order-37-summary"
                            ? "Order XXXVII Summary Suit"
                            : "Ordinary Civil Money Suit"}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                          Verified as of {calculation.schedule.asOf}
                        </span>
                      </div>

                      <div>
                        <span className="text-xs text-slate-400 block">
                          Estimated Ad-Valorem Court Fee on {formatINR(calculation.totalValuation)}
                        </span>
                        <div className="flex flex-wrap items-baseline gap-3 mt-1">
                          <span className="text-3xl sm:text-4xl font-black text-white">
                            {formatINR(calculation.estimatedFee)}
                          </span>
                          <span className="text-sm font-bold text-amber-400">
                            ({calculation.effectivePct.toFixed(2)}% of suit value)
                          </span>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-800 space-y-1 text-xs text-slate-300">
                        <p>
                          <strong className="text-white">Slab Applied:</strong>{" "}
                          {calculation.feeOutcome.slabApplied}
                        </p>
                        <p>
                          <strong className="text-white">Governing Act:</strong>{" "}
                          {calculation.schedule.statuteName} ({calculation.schedule.scheduleRef})
                        </p>
                        <p>
                          <strong className="text-white">Official Source:</strong>{" "}
                          <a
                            href={calculation.schedule.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer nofollow"
                            className="text-red-300 underline hover:text-white"
                          >
                            {calculation.schedule.sourceName}
                          </a>
                        </p>
                      </div>
                    </div>

                    {/* Notice-First Cost Comparison Card */}
                    <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-700 text-white mb-2">
                          Smart Pre-Suit Comparison
                        </span>
                        <p className="text-sm font-extrabold text-emerald-950">
                          Try a ₹{baseNoticePrice} Legal Notice Before Paying{" "}
                          {formatINR(calculation.estimatedFee)} in Court Fees
                        </p>
                        <p className="text-xs text-emerald-900 mt-2 leading-relaxed">
                          {calculation.feeMultipleOverNotice && calculation.feeMultipleOverNotice >= 1.5 ? (
                            <>
                              Your state court fee alone is{" "}
                              <strong>{calculation.feeMultipleOverNotice.toFixed(1)}×</strong> the
                              cost of an advocate-drafted Legal Notice (excluding advocate drafting,
                              process fee, and months of hearings).
                            </>
                          ) : (
                            <>
                              Even on smaller claims, a formal legal notice adds advocate drafting,
                              proof of demand, and multi-channel delivery (Email + WhatsApp + RPAD)
                              with zero court-stamp lock-in.
                            </>
                          )}
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Link
                          href="/user/new-recovery"
                          className="block w-full text-center py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white transition-colors shadow-sm"
                        >
                          Send a Legal Notice First (₹{baseNoticePrice}) →
                        </Link>
                        <Link
                          href="/legal-notice-charges"
                          className="block w-full text-center py-2 px-4 rounded-xl font-bold text-xs bg-white hover:bg-emerald-100/70 text-emerald-900 border border-emerald-300 transition-colors"
                        >
                          Compare Full Notice vs Suit Costs
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Lower-slab or Suit-Type Notice */}
                  {calculation.feeOutcome.isApproximateLowerSlab &&
                    calculation.schedule.lowerBoundNote && (
                      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
                        <strong>Lower-Bracket Verification Note:</strong>{" "}
                        {calculation.schedule.lowerBoundNote}
                      </div>
                    )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                      <span className="font-extrabold uppercase tracking-wider text-slate-800 block">
                        Suit Procedure Note
                      </span>
                      <p className="text-slate-700 leading-relaxed">
                        {calculation.schedule.summarySuitNote}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1">
                      <span className="font-extrabold uppercase tracking-wider text-emerald-900 block">
                        Court-Fee Refund Eligibility (Lok Adalat / s.89 CPC)
                      </span>
                      <p className="text-emerald-950 leading-relaxed">
                        {calculation.schedule.refundProvision}
                      </p>
                    </div>
                  </div>
                </>
              ) : (
                /* UNVERIFIED STATE: VERIFY WITH COURT MESSAGE (NEVER GUESS A SLAB) */
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 rounded-2xl bg-amber-50 border-2 border-amber-300 p-5 sm:p-6 space-y-3">
                    <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-700 text-white">
                      Verify With Local Civil Court — Schedule Not Guessed
                    </span>
                    <p className="text-lg font-black text-amber-950">
                      {otherStateName}: Confirm Exact Ad-Valorem Stamp at the Filing Counter
                    </p>
                    <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                      Ad-valorem court-fee schedules are a State subject under Entry 3 of the State
                      List, and local amendments frequently alter slab ceilings and rounding rules.
                      Because we only compute fees for state schedules verified directly from
                      primary statutory sources, we do <strong>not</strong> guess a slab for{" "}
                      <strong>{otherStateName}</strong>.
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs text-amber-950">
                      <li>
                        Confirm Schedule I Article 1 fee for plaint valuation of{" "}
                        <strong>{formatINR(calculation.totalValuation)}</strong> on the official{" "}
                        <a
                          href="https://www.shcilestamp.com/"
                          target="_blank"
                          rel="noopener noreferrer nofollow"
                          className="text-[#DC2626] font-bold underline"
                        >
                          SHCIL e-Court Fee portal
                        </a>{" "}
                        or District Court filing counter.
                      </li>
                      <li>
                        Check whether your State Court-Fees Act imposes a statutory maximum cap or
                        exempts specific classes of plaintiffs (such as women or senior citizens in
                        select states).
                      </li>
                      <li>
                        Verify that your claim is within the 3-year window using our{" "}
                        <Link
                          href="/tools/limitation-period-calculator"
                          className="text-[#DC2626] font-bold underline"
                        >
                          Limitation Period Calculator
                        </Link>{" "}
                        before purchasing e-court stamps.
                      </li>
                    </ul>
                  </div>

                  {/* Notice-First Comparison Card still shown for Other States */}
                  <div className="bg-slate-900 text-white rounded-2xl p-5 flex flex-col justify-between space-y-4">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[#DC2626] text-white mb-2">
                        Zero Court Fee Step 1
                      </span>
                      <p className="text-base font-extrabold text-white">
                        Send a Pan-India Legal Notice First (₹{baseNoticePrice})
                      </p>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                        Unlike civil court fees, an advocate-drafted Legal Notice has one flat fee
                        across all Indian states—and often triggers settlement before you ever need
                        state court stamps.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <Link
                        href="/user/new-recovery"
                        className="block w-full text-center py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white transition-colors"
                      >
                        Send Legal Notice (₹{baseNoticePrice}) →
                      </Link>
                      <Link
                        href="/legal-notice-charges"
                        className="block w-full text-center py-2 px-4 rounded-xl font-bold text-xs bg-white/10 hover:bg-white/15 text-slate-100 border border-white/15 transition-colors"
                      >
                        Compare Notice Costs
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* 6-State Instant Benchmark Table for Entered Plaint Valuation */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-800">
                    Compare All 6 Verified States for Plaint Value:{" "}
                    {formatINR(calculation.totalValuation)}
                  </p>
                  <span className="text-[11px] text-slate-500">
                    Click any row to switch active state
                  </span>
                </div>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-900 text-white">
                        <th className="py-2.5 px-3.5 font-bold">Verified State</th>
                        <th className="py-2.5 px-3.5 font-bold">Est. Court Fee</th>
                        <th className="py-2.5 px-3.5 font-bold">Effective %</th>
                        <th className="py-2.5 px-3.5 font-bold">vs ₹{baseNoticePrice} Notice</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {calculation.allStateComparisons.map((row) => {
                        const isActive = stateSelection === row.code;
                        const multiple = baseNoticePrice > 0 ? row.fee / baseNoticePrice : 0;
                        return (
                          <tr
                            key={row.code}
                            onClick={() => setStateSelection(row.code)}
                            className={`cursor-pointer transition-colors ${
                              isActive ? "bg-red-50/80 font-semibold" : "bg-white hover:bg-slate-50"
                            }`}
                          >
                            <td className="py-2.5 px-3.5">
                              <span className="font-bold text-slate-900">
                                {row.name}
                                {isActive && (
                                  <span className="ml-1.5 px-1.5 py-0.5 text-[10px] rounded bg-[#DC2626] text-white">
                                    Active
                                  </span>
                                )}
                              </span>
                              <span className="block text-[11px] text-slate-500">
                                {row.majorCities}
                              </span>
                            </td>
                            <td className="py-2.5 px-3.5 font-extrabold text-slate-900">
                              {formatINR(row.fee)}
                            </td>
                            <td className="py-2.5 px-3.5 text-slate-700">
                              {row.effectivePct.toFixed(2)}%
                            </td>
                            <td className="py-2.5 px-3.5 text-slate-700">
                              {multiple >= 1 ? `${multiple.toFixed(1)}× notice cost` : "Under ₹999"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Step 3 Action Bar */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-slate-200">
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-colors cursor-pointer"
                  >
                    ← Edit Claim Amount
                  </button>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-slate-900 hover:bg-slate-800 text-white transition-colors cursor-pointer"
                  >
                    {copied ? "✓ Copied Calculation Summary!" : "Copy Fee Estimate"}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-[#DC2626] hover:bg-[#B91C1C] text-white transition-colors shadow-sm cursor-pointer"
                >
                  Start Pre-Suit Legal Notice — ₹{baseNoticePrice}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <PaymentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
