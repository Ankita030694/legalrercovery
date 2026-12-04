import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedRecoveryGuides from "@/components/RelatedRecoveryGuides";
import { SITE_URL, formatAltText } from "@/lib/site";
import { VERIFIED_STATE_LIST, formatINR } from "@/data/court-fees";
import MoneySuitCourtFeeWizardClient from "./MoneySuitCourtFeeWizardClient";
import MoneySuitCourtFeeTOC from "./MoneySuitCourtFeeTOC";
import MoneySuitCourtFeeCTA from "./MoneySuitCourtFeeCTA";

// TODO(reviewer): src/data/reviewers.ts is absent in this repository. Reviewer box omitted per §6 rule.

const PAGE_PATH = "/tools/money-suit-court-fee-calculator";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

const EXACT_H1 = "Court Fee Calculator for Money Recovery Suits";
const META_TITLE = "Money Recovery Suit Court Fee Calculator (State-Wise)";
const META_DESCRIPTION =
  "Estimate state-wise ad-valorem court fees for civil & Order 37 money recovery suits in India, and compare upfront suit costs with a ₹999 legal notice.";

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  keywords: [
    "money recovery suit court fees",
    "how to calculate court fees in recovery suit",
    "recovery suit court fees",
    "money suit court fees",
    "summary suit court fees",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: PAGE_URL,
    siteName: "LegalRecovery.in",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/blog_money_recovery.png`,
        width: 1200,
        height: 630,
        alt: formatAltText(META_TITLE),
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESCRIPTION,
    site: "@legalrecoveryin",
    creator: "@legalrecoveryin",
    images: [`${SITE_URL}/blog_money_recovery.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const FAQ_ITEMS = [
  {
    question: "How are ad-valorem court fees calculated in a money recovery suit in India?",
    answer:
      "Under Section 7(i) of the Court-Fees Act, 1870 (and corresponding State Court-Fees Acts) read with Order VII Rule 1(i) CPC, a money recovery plaint is valued at the exact sum claimed—principal plus any pre-suit interest up to the date of filing. You then apply Schedule I, Article 1 of the state where the civil court sits (for example, ~₹48.80 per ₹5,000 above ₹50,000 in Delhi, flat 3% in Tamil Nadu, or ~7.5% above ₹10,000 in Uttar Pradesh).",
  },
  {
    question: "Are Order XXXVII summary suit court fees lower than an ordinary civil suit?",
    answer:
      "No. An Order XXXVII CPC summary suit attracts the exact same ad-valorem Schedule I, Article 1 court fee as an ordinary civil money suit. The financial advantage of Order XXXVII lies in speed and lower counsel appearances: if the defendant fails to enter appearance within 10 days or fails to establish a triable defence for leave to defend, you obtain a decree without a multi-year trial.",
  },
  {
    question: "How is this calculator different from the Commercial Court Specified-Value calculator?",
    answer:
      "This calculator is designed for individuals and SMEs filing ordinary civil money recovery suits (friendly loans, unpaid deposits, personal or small-ticket debts) and Order XXXVII summary suits across verified state schedules. Commercial disputes valued at ₹3,00,000 or more fall under the Commercial Courts Act, 2015, which requires Section 12(1)(a) Specified Value calculation and mandatory Section 12A Pre-Institution Mediation.",
  },
  {
    question: "Can I get my money suit court fee refunded if the debtor settles?",
    answer:
      "Yes. Under Section 21 of the Legal Services Authorities Act, 1987 and Section 16 of the Court-Fees Act, 1870 (plus state equivalents such as Section 66 in Karnataka and Section 69-A in Tamil Nadu), if a pending money suit is settled through a Lok Adalat or Section 89 CPC mediation, the court issues a refund certificate for 100% of the court fee paid. Settling at the Legal Notice or Pre-Litigation Lok Adalat stage avoids paying court fees altogether.",
  },
  {
    question: "Do I have to pay court fee on future (pendente lite) interest?",
    answer:
      "No. Upfront ad-valorem court fee is payable only on the principal and pre-suit interest accrued up to the date of filing the plaint. Future interest from the filing date until decree and realization (Section 34 CPC) is awarded at the court's discretion and does not inflate your initial filing stamp duty.",
  },
  {
    question: "What if I cannot afford the upfront court fee for a civil recovery suit?",
    answer:
      "First, serve an advocate-drafted Legal Notice (₹999) or apply for a Pre-Litigation Lok Adalat sitting (zero court fee), since many solvent debtors pay upon receiving formal notice. Second, if you qualify as an indigent person lacking sufficient means to pay the prescribed fee, you may seek permission to sue as an indigent person under Order XXXIII CPC, subject to court inquiry.",
  },
];

export default function MoneySuitCourtFeeCalculatorPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Tools",
        item: `${SITE_URL}/tools`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: EXACT_H1,
        item: PAGE_URL,
      },
    ],
  };

  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: EXACT_H1,
    headline: EXACT_H1,
    url: PAGE_URL,
    description: META_DESCRIPTION,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    inLanguage: "en-IN",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
    },
    author: {
      "@type": "Person",
      name: "Anuj Anand Malik",
      jobTitle: "Advocate & Founder, AMA Legal Solutions",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-[#DC2626] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Dark Gradient Hero */}
      <section className="w-full bg-gradient-to-b from-[#111827] via-[#1F2937] to-[#111827] text-white pt-32 pb-12 sm:pt-36 sm:pb-16 md:pt-40 px-4 sm:px-6 md:px-12 border-b border-slate-800 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full">
          <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider text-red-400 bg-red-950/60 border border-red-800/60 mb-4 sm:mb-5">
            <span>State Court-Fees Acts (Schedule I Art. 1)</span>
            <span>•</span>
            <span>CPC Order VII &amp; Order XXXVII</span>
            <span>•</span>
            <span>Lok Adalat s.21 Refund</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-white leading-tight mb-4 sm:mb-6 break-words">
            {EXACT_H1}
          </h1>

          {/* Executive Statutory Summary Box (40-60 words + Parent Hub Link) */}
          <div className="bg-slate-800/90 border-l-4 border-[#DC2626] p-4 sm:p-5 rounded-r-xl shadow-lg mb-6 sm:mb-8 text-slate-100 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
            <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-red-400 font-bold mb-1.5">
              Statutory Summary
            </span>
            Every civil or Order XXXVII money recovery plaint in India requires upfront{" "}
            <strong>ad-valorem court fees</strong> valued on Principal plus pre-suit interest under{" "}
            <strong>CPC Order VII</strong> and your state&apos;s Court-Fees Act. Use this wizard—part
            of our{" "}
            <Link href="/tools" className="text-red-300 underline hover:text-white font-semibold">
              Free Legal Recovery Tools Hub
            </Link>
            —to estimate verified state fees and compare them against a ₹999 legal notice.
          </div>

          {/* 4-Card Key Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div>
              <span className="text-[10px] sm:text-xs text-slate-400 block mb-0.5">
                Verified State Schedules
              </span>
              <span className="text-slate-100 font-extrabold text-sm sm:text-base">
                DL, MH, KA, UP, HR, TN
              </span>
            </div>
            <div>
              <span className="text-[10px] sm:text-xs text-slate-400 block mb-0.5">
                Lok Adalat / s.16 Refund
              </span>
              <span className="text-emerald-400 font-extrabold text-sm sm:text-base">
                100% Refund (s.21 LSA)
              </span>
            </div>
            <div>
              <span className="text-[10px] sm:text-xs text-slate-400 block mb-0.5">
                Suits Covered Here
              </span>
              <span className="text-amber-400 font-extrabold text-sm sm:text-base">
                Civil &amp; Order 37 CPC
              </span>
            </div>
            <div>
              <span className="text-[10px] sm:text-xs text-slate-400 block mb-0.5">
                Zero-Stamp Pre-Suit Option
              </span>
              <span className="text-red-400 font-extrabold text-sm sm:text-base">
                ₹999 Legal Notice First
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              { label: "Tools", href: "/tools" },
              { label: "Money Suit Court Fee Calculator", href: PAGE_PATH },
            ]}
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start w-full min-w-0">
          {/* Left Sticky Sidebar TOC */}
          <MoneySuitCourtFeeTOC />

          {/* Main Content Column */}
          <div className="flex-1 w-full min-w-0 space-y-10 sm:space-y-12">
            {/* Section 1: 3-Step Interactive Wizard */}
            <section id="court-fee-wizard" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                  1
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Step-by-Step Money Suit Court Fee Wizard
                </h2>
              </div>
              <MoneySuitCourtFeeWizardClient />
            </section>

            {/* Section 2: Ordinary Civil vs Order 37 vs Commercial Court */}
            <section
              id="ordinary-vs-order-37-vs-commercial"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                  2
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Civil Money Suit vs Order 37 vs Commercial Court Fees
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Individuals and small businesses frequently confuse which forum governs an unpaid
                personal loan, withheld security deposit, or unpaid SME bill. Use this wizard when
                planning an{" "}
                <Link
                  href="/civil-suit-for-recovery-of-money-india"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  ordinary civil suit for recovery of money
                </Link>{" "}
                or a fast-track{" "}
                <Link
                  href="/law/order-37-summary-suit-money-recovery"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  Order XXXVII CPC summary suit
                </Link>
                . Both procedures pay the exact same state ad-valorem stamp duty on the plaint—the
                difference is procedural speed, not court fees.
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Two sibling forums operate under separate statutory rules: if your claim is a
                commercial business dispute worth <strong>₹3,00,000 or more</strong>, the Commercial
                Courts Act, 2015 applies—use our{" "}
                <Link
                  href="/tools/commercial-court-specified-value-fee-interest-calculator"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  Commercial Court Specified-Value &amp; Interest Calculator
                </Link>{" "}
                instead. If you are a retail buyer claiming a refund against a builder, airline, or
                service provider for deficiency of service, check nominal fixed consumer slabs in
                our{" "}
                <Link
                  href="/tools/consumer-commission-fee-jurisdiction-calculator"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  Consumer Commission Fee &amp; Jurisdiction Calculator
                </Link>
                .
              </p>
            </section>

            {/* Section 3: Verified 6-State Ad-Valorem Schedules */}
            <section
              id="verified-state-schedules"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                  3
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Verified 6-State Ad-Valorem Fee Schedules &amp; Sources
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Because court fees fall under Entry 3 of the State List in the Seventh Schedule of
                the Constitution, filing the identical ₹5,00,000 money recovery suit costs{" "}
                <strong>~₹7,224 in Delhi</strong> compared to{" "}
                <strong>~₹37,575 in Uttar Pradesh</strong>—more than five times higher. Below are
                the six state schedules verified directly from statutory tables (other states prompt
                local court verification rather than guessing slabs).
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="py-3 px-3.5 font-bold">State</th>
                      <th className="py-3 px-3.5 font-bold">Statute &amp; Schedule</th>
                      <th className="py-3 px-3.5 font-bold">Fee on ₹1 Lakh</th>
                      <th className="py-3 px-3.5 font-bold">Fee on ₹5 Lakh</th>
                      <th className="py-3 px-3.5 font-bold">Cap / Rate Structure</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {VERIFIED_STATE_LIST.map((st) => {
                      const fee1L = st.calculateFee(100000).fee;
                      const fee5L = st.calculateFee(500000).fee;
                      return (
                        <tr key={st.code}>
                          <td className="py-3 px-3.5 font-bold text-slate-900">{st.name}</td>
                          <td className="py-3 px-3.5 text-slate-600">
                            <span className="block font-medium text-slate-800">
                              {st.statuteName}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {st.scheduleRef} • As of {st.asOf}
                            </span>
                          </td>
                          <td className="py-3 px-3.5 font-bold text-slate-900">
                            {formatINR(fee1L)}
                          </td>
                          <td className="py-3 px-3.5 font-bold text-[#DC2626]">
                            {formatINR(fee5L)}
                          </td>
                          <td className="py-3 px-3.5 text-xs text-slate-700">{st.capSummary}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500">
                Disclaimer: Estimates reflect ad-valorem plaint fee under Schedule I, Article 1 of
                each listed State Act. Summons process fees, vakalatnama welfare stamps, and
                district rounding rules should be verified with filing counsel before buying e-court
                fee stamps.
              </p>
            </section>

            {/* Section 4: CPC Order VII Plaint Valuation Rules */}
            <section
              id="plaint-valuation-cpc-order-7"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                  4
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Plaint Valuation Rules Under CPC Order VII &amp; Section 7(i)
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Under <strong>Order VII Rule 1(i) CPC</strong>, every plaint must contain a specific
                statement of the value of the subject-matter for both pecuniary jurisdiction and
                court fees. For money suits governed by <strong>Section 7(i) of the Court-Fees Act</strong>,
                valuation equals the exact total money claimed on the date of presentation: unpaid
                principal plus quantified pre-suit interest or contractual late charges.
              </p>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs sm:text-sm text-amber-950 space-y-1.5">
                <p>
                  <strong>Deficit Stamp &amp; Limitation Warning:</strong> Under Order VII Rule 11(b)–(c)
                  CPC, an insufficiently stamped plaint can be rejected if the deficit is not cured
                  within the time fixed by the court. Before purchasing court-fee stamps, verify
                  that your 3-year window under the Limitation Act, 1963 has not expired using our{" "}
                  <Link
                    href="/tools/limitation-period-calculator"
                    className="text-[#DC2626] font-bold underline"
                  >
                    Limitation Period Calculator
                  </Link>
                  .
                </p>
              </div>
            </section>

            {/* Section 5: Section 21 Lok Adalat & Section 16 Fee Refund + SVG Diagram */}
            <section
              id="lok-adalat-court-fee-refund"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                  5
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  100% Court-Fee Refund Under Section 21 Lok Adalat &amp; s.16
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Many creditors hesitate to file suit because they assume court fees are permanently
                lost even if the debtor later compromises. In reality,{" "}
                <strong>Section 21(1) of the Legal Services Authorities Act, 1987</strong> and{" "}
                <strong>Section 16 of the Court-Fees Act, 1870</strong> guarantee a{" "}
                <strong>100% refund of court fees</strong> whenever a pending money suit is settled
                in a{" "}
                <Link
                  href="/law/lok-adalat-pre-litigation-money-recovery"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  Lok Adalat or court-referred Section 89 CPC mediation
                </Link>
                —and if you invoke a Pre-Litigation Lok Adalat before suing, the filing fee is ₹0.
              </p>

              {/* Desktop SVG Escalation & Cost Pathway */}
              <div className="hidden md:block overflow-x-auto">
                <svg
                  width="760"
                  height="175"
                  viewBox="0 0 760 175"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Cost-smart money recovery escalation pathway from ₹999 legal notice to Lok Adalat and Civil Suit"
                >
                  <rect x="8" y="24" width="168" height="122" rx="12" fill="#0F172A" />
                  <text x="92" y="54" textAnchor="middle" fill="#F87171" fontSize="11" fontWeight="700">
                    STAGE 1 • ₹999
                  </text>
                  <text x="92" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                    Legal Notice First
                  </text>
                  <text x="92" y="100" textAnchor="middle" fill="#CBD5E1" fontSize="11">
                    Email + WA + RPAD
                  </text>
                  <text x="92" y="120" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="700">
                    ₹0 Court Stamp Fee
                  </text>

                  <path d="M176 85 H204" stroke="#DC2626" strokeWidth="2.5" />
                  <polygon points="204,80 214,85 204,90" fill="#DC2626" />

                  <rect x="214" y="24" width="168" height="122" rx="12" fill="#1E293B" />
                  <text x="298" y="54" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="700">
                    STAGE 2 • ₹0 FEE
                  </text>
                  <text x="298" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                    Pre-Suit Lok Adalat
                  </text>
                  <text x="298" y="100" textAnchor="middle" fill="#CBD5E1" fontSize="11">
                    DLSA Award = Decree
                  </text>
                  <text x="298" y="120" textAnchor="middle" fill="#94A3B8" fontSize="10">
                    Non-appealable (s.21)
                  </text>

                  <path d="M382 85 H410" stroke="#DC2626" strokeWidth="2.5" />
                  <polygon points="410,80 420,85 410,90" fill="#DC2626" />

                  <rect x="420" y="24" width="168" height="122" rx="12" fill="#991B1B" />
                  <text x="504" y="54" textAnchor="middle" fill="#FEE2E2" fontSize="11" fontWeight="700">
                    STAGE 3 • AD-VALOREM
                  </text>
                  <text x="504" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                    Civil / Order 37 Suit
                  </text>
                  <text x="504" y="100" textAnchor="middle" fill="#FECACA" fontSize="11">
                    Pay State Schedule I
                  </text>
                  <text x="504" y="120" textAnchor="middle" fill="#FEE2E2" fontSize="10">
                    Executable Decree
                  </text>

                  <path d="M588 85 H616" stroke="#DC2626" strokeWidth="2.5" />
                  <polygon points="616,80 626,85 616,90" fill="#DC2626" />

                  <rect x="626" y="24" width="126" height="122" rx="12" fill="#064E3B" />
                  <text x="689" y="54" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="700">
                    SETTLEMENT
                  </text>
                  <text x="689" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                    100% Refund
                  </text>
                  <text x="689" y="100" textAnchor="middle" fill="#D1FAE5" fontSize="11">
                    s.21 LSA / s.16 CFA
                  </text>
                  <text x="689" y="120" textAnchor="middle" fill="#A7F3D0" fontSize="10">
                    Court Certificate
                  </text>
                </svg>
              </div>

              {/* Mobile Stacked Cards */}
              <div className="grid grid-cols-1 gap-2.5 md:hidden">
                {[
                  {
                    title: "Stage 1: Legal Notice First (₹999)",
                    desc: "Zero court stamp fee; puts debtor on formal 15-day notice via Email, WhatsApp & Speed Post RPAD.",
                  },
                  {
                    title: "Stage 2: Pre-Litigation Lok Adalat (₹0 Fee)",
                    desc: "Free DLSA settlement sitting yielding an executable civil court decree under s.21 LSA Act.",
                  },
                  {
                    title: "Stage 3: Civil / Order XXXVII Money Suit",
                    desc: "Pay verified state Schedule I Article 1 ad-valorem fee based on Principal + pre-suit interest.",
                  },
                  {
                    title: "Stage 4: 100% Fee Refund on Settlement",
                    desc: "If settled in court mediation (s.89 CPC) or Lok Adalat, claim a 100% court-fee refund certificate.",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                  >
                    <span className="font-extrabold text-slate-900 block mb-0.5">{card.title}</span>
                    <span className="text-slate-600">{card.desc}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: Why Sending a ₹999 Legal Notice First Saves Upfront Fees */}
            <section
              id="notice-first-cost-savings"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                  6
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Legal Notice (₹999) vs Civil Suit: Upfront Cost Comparison
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Before locking up ₹6,000–₹75,000+ in state ad-valorem court stamps plus advocate
                drafting fees, smart claimants{" "}
                <Link
                  href="/send-legal-notice-online-india"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  send a legal notice online
                </Link>{" "}
                first. A formal advocate demand notice costs a flat ₹999 (see our complete{" "}
                <Link
                  href="/legal-notice-charges"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  legal notice charges breakdown
                </Link>
                ), creates documentary proof of demand for Section 34 interest, and forces the
                debtor to either pay up or reveal any counter-allegations in writing—which you can
                benchmark against our{" "}
                <Link
                  href="/templates/legal-notice-reply-format"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  legal notice reply format guide
                </Link>
                —before you spend a single rupee on civil court stamps.
              </p>
            </section>

            {/* Dual-Track CTA */}
            <MoneySuitCourtFeeCTA />

            {/* Section 7: FAQs */}
            <section
              id="frequently-asked-questions"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                  7
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Frequently Asked Questions on Money Suit Court Fees
                </h2>
              </div>
              <div className="space-y-3">
                {FAQ_ITEMS.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-xl border border-slate-200 bg-slate-50/70 p-4 open:bg-white open:shadow-sm transition-all"
                  >
                    <summary className="cursor-pointer font-bold text-sm sm:text-base text-slate-900 list-none flex items-center justify-between gap-4">
                      <span>{faq.question}</span>
                      <span className="text-[#DC2626] font-black text-lg shrink-0 group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {/* Section 8: Official Statutory Sources */}
            <section
              id="official-statutory-sources"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                  8
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Official Statutory Sources &amp; Court-Fee Acts
                </h2>
              </div>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
                <li>
                  <a
                    href="https://www.indiacode.nic.in/handle/123456789/2338"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    The Court-Fees Act, 1870 (Section 7(i), Section 16 &amp; Schedule I Article 1) —
                    India Code
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.indiacode.nic.in/handle/123456789/2191"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    The Code of Civil Procedure, 1908 (Order VII Valuation, Order XXXVII Summary
                    Suits &amp; Section 89) — India Code
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.indiacode.nic.in/handle/123456789/19023"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    The Legal Services Authorities Act, 1987 (Section 21 Lok Adalat Court-Fee
                    Refund) — India Code
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.indiacode.nic.in/handle/123456789/16058"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    Maharashtra Court-fees Act, 1959 (Schedule I, Article 1 — ₹3,00,000 Max Cap) —
                    India Code
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.indiacode.nic.in/handle/123456789/7705"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    Karnataka Court-Fees and Suits Valuation Act, 1958 (Schedule I, Article 1) —
                    India Code
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.indiacode.nic.in/handle/123456789/13191"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    Tamil Nadu Court-Fees and Suits Valuation Act, 1955 (Amended by TN Act 6 of
                    2017 — Flat 3%) — India Code
                  </a>
                </li>
                <li>
                  <a
                    href="https://highcourtchd.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    Court-Fees (Haryana Amendment) Act, 2009 (Act 16 of 2009) — Punjab &amp; Haryana
                    High Court
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <RelatedRecoveryGuides />
    </div>
  );
}
