import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedRecoveryGuides from "@/components/RelatedRecoveryGuides";
import { SITE_URL, formatAltText } from "@/lib/site";
import DedicatedPartnerTableOfContents from "./DedicatedPartnerTableOfContents";
import DedicatedPartnerBoardTabs from "./DedicatedPartnerBoardTabs";
import DedicatedPartnerCTA from "./DedicatedPartnerCTA";

export const revalidate = 86400;

const PAGE_PATH = "/why-banks-need-dedicated-legal-recovery-partners-unpaid-loans";
const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;
const PAGE_H1 = "Why Banks Need Dedicated Legal Recovery Partners for Unpaid Loans";
const META_TITLE = "Why Banks Need Dedicated Legal Recovery Partners";
const META_DESCRIPTION =
  "Why leading banks and NBFCs in India appoint dedicated legal recovery partners instead of fragmented agencies. Strategic NPA reduction and ROI.";
const OG_IMAGE_URL = `${SITE_URL}/blog_money_recovery.png`;

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  keywords: [
    "why banks need dedicated legal recovery partners",
    "legal recovery partner for banks india",
    "dedicated loan recovery law firm for banks",
    "outsourced legal recovery vs collection agency",
    "npa reduction legal partner",
    "bank legal recovery partner roi",
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: CANONICAL_URL,
    type: "article",
    siteName: "LegalRecovery.in",
    locale: "en_IN",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: formatAltText(PAGE_H1),
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: META_TITLE,
    description: META_DESCRIPTION,
    site: "@legalrecoveryin",
    creator: "@legalrecoveryin",
    images: [OG_IMAGE_URL],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const PRIMARY_SOURCES = [
  {
    title:
      "Reserve Bank of India — Master Circular on Prudential Norms on Income Recognition, Asset Classification and Provisioning (IRACP)",
    url: "https://www.rbi.org.in/Scripts/BS_ViewMasCirculardetails.aspx",
  },
  {
    title:
      "Reserve Bank of India — Guidelines on Managing Risks and Code of Conduct in Outsourcing of Financial Services by Banks & Recovery Agents",
    url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12374",
  },
  {
    title:
      "Reserve Bank of India — Master Direction on Fair Practices Code and Penal Charges in Loan Accounts",
    url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx",
  },
  {
    title:
      "The Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest (SARFAESI) Act, 2002",
    url: "https://www.indiacode.nic.in/handle/123456789/2006",
  },
  {
    title: "The Recovery of Debts and Bankruptcy (RDB) Act, 1993 (Debt Recovery Tribunals)",
    url: "https://www.indiacode.nic.in/handle/123456789/1990",
  },
  {
    title: "The Negotiable Instruments Act, 1881 (Sections 138, 141 & 143A)",
    url: "https://www.indiacode.nic.in/handle/123456789/2189",
  },
  {
    title: "The Payment and Settlement Systems (PSS) Act, 2007 (Section 25 — Electronic Mandate Dishonour)",
    url: "https://www.indiacode.nic.in/handle/123456789/2056",
  },
  {
    title: "The Legal Services Authorities Act, 1987 (Sections 19–21 — National Lok Adalat Awards)",
    url: "https://nalsa.gov.in/acts-rules/legal-services-authorities-act-1987",
  },
  {
    title: "The Bharatiya Sakshya Adhiniyam (BSA), 2023 (Section 63 — Admissibility of Electronic Records)",
    url: "https://www.indiacode.nic.in/handle/123456789/21735",
  },
];

const SUPREME_COURT_PRECEDENTS = [
  {
    caseName: "ICICI Bank Ltd. v. Prakash Kaur & Ors.",
    citation: "(2007) 2 SCC 711 — Supreme Court of India",
    ruleFocus: "Absolute Prohibition on Coercive Field Recovery Agents",
    holding:
      "The Supreme Court condemned strong-arm recovery agents hired to repossess assets or intimidate defaulting borrowers, holding that Indian banks must recover unpaid loans strictly through due legal process.",
    boardImplication:
      "Fragmented commission-driven field agencies transfer vicarious criminal FIR and consumer-damages risk onto bank officers. Replacing coercive outreach with formal advocate-issued notices eliminates this structural exposure.",
  },
  {
    caseName: "Citicorp Maruti Finance Ltd. v. S. Vijayalaxmi",
    citation: "(2012) 1 SCC 1 — Supreme Court of India (3-Judge Bench)",
    ruleFocus: "Binding Force of RBI Fair Practices Code & Lawful Due Process",
    holding:
      "A three-judge Bench reaffirmed that even when loan contracts authorize repossession upon default, recovery must strictly follow statutory notice protocols, RBI Fair Practices rules, and peaceful legal procedure.",
    boardImplication:
      "Vendor indemnity clauses do not insulate Bank Boards from rogue agency conduct. Audit-proof statutory notice logs and formal judicial execution are mandatory governance controls.",
  },
  {
    caseName: "Mardia Chemicals Ltd. v. Union of India",
    citation: "(2004) 4 SCC 311 — Supreme Court of India",
    ruleFocus: "Validation of Non-Judicial SARFAESI Enforcement & s.13(3A) Compliance",
    holding:
      "Upheld SARFAESI non-judicial security enforcement while mandating reasoned consideration of borrower objections—subsequently codified in Section 13(3A) with a mandatory 15-day response timeline.",
    boardImplication:
      "SARFAESI compresses realization timelines dramatically, but decentralized branch drafting defects—missing itemized breakups or missed 15-day s.13(3A) replies—trigger DRT stays that stall recovery.",
  },
  {
    caseName: "Pandurang Ganpati Chaugule v. Vishwasrao Patil Murgud Sahakari Bank Ltd.",
    citation: "(2020) 9 SCC 215 — Supreme Court of India (5-Judge Bench)",
    ruleFocus: "SARFAESI Applicability Across Cooperative & Multi-State Banks",
    holding:
      "A five-judge Constitution Bench confirmed that state and multi-state cooperative banks qualify as 'banks' under SARFAESI Section 2(1)(c), entitling them to rapid non-judicial collateral enforcement.",
    boardImplication:
      "Urban Cooperative Banks, DCCBs, and Small Finance Banks can replace multi-year Registrar delays by appointing a dedicated legal partner fluent in both SARFAESI and cooperative arbitration.",
  },
];

const BOARD_FAQS = [
  {
    question: "Why do Indian banks need a dedicated legal recovery partner instead of multiple local collection agencies?",
    answer:
      "Fragmented agencies rely on voice telecalling and field visits with zero statutory enforceability, heighten RBI Fair Practices compliance risk, and leave limitation clocks unmonitored. A dedicated legal recovery partner unifies all delinquent tiers under one SLA—executing advocate-drafted notices with BSA s.63 proof, National Lok Adalat s.21 decrees, PSS s.25 / NI s.138 complaints, and SARFAESI or DRT filings.",
  },
  {
    question: "How does a dedicated legal recovery partner improve a bank's Gross NPA, Net NPA, and CRAR ratios?",
    answer:
      "Early SMA-2 (Day 61–90) statutory cure notices prevent accounts from crossing the 90-day NPA cliff where partial payments can no longer upgrade classification. Post-NPA, faster realization prevents Sub-Standard loans (15%–25% provisioning) from aging into Doubtful-2/3 or Loss (40%–100%), preserving Net Profit, CET1 capital, and lending headroom.",
  },
  {
    question: "How is outsourced legal recovery different from a traditional debt collection agency?",
    answer:
      "Collection agencies use informal persuasion and charge 15%–35% contingency commissions without standing under the Advocates Act, 1961 to issue legal notices or litigate. An outsourced legal recovery partner combines enrolled advocates with batch dispatch automation—invoking binding statutory remedies at predictable flat-rate institutional pricing.",
  },
  {
    question: "Can a bank rely on pure debt-collection SaaS software without an advocate-backed recovery partner?",
    answer:
      "Pure software can automate reminders, but under the Advocates Act, 1961 only enrolled advocates can issue formal statutory notices, reply to Section 13(3A) SARFAESI objections, or appear before DRT, Magistrates, and Lok Adalats. Buying standalone SaaS still forces banks to manage fragmented regional lawyers separately.",
  },
  {
    question: "How does appointing a dedicated partner protect bank boards under RBI outsourcing directions?",
    answer:
      "RBI outsourcing directions hold the Board and senior management accountable for third-party recovery conduct, including 8 AM–7 PM calling windows, IIBF DRA rules, and zero harassment. Shifting delinquent pressure to audit-logged advocate notices via verified Email, Business WhatsApp, and Speed Post RPAD provides an immutable trail for RBI inspections.",
  },
  {
    question: "What happens to retail and MSME loans below the ₹20 Lakh Debt Recovery Tribunal (DRT) floor?",
    answer:
      "Because Section 1(4) of the RDB Act sets a ₹20 Lakh DRT floor, sub-₹20 Lakh personal loans, credit cards, vehicle deficits, and Mudra NPAs cannot enter DRT. A dedicated legal partner closes this gap through bulk tri-channel notices, Section 25 PSS Act / Section 138 NI Act complaints, zero-fee National Lok Adalat s.21 decrees, Order XXXVII summary suits, and neutral ODR.",
  },
  {
    question: "How can a bank's Chief Risk Officer or Legal Head pilot a dedicated legal partner before full onboarding?",
    answer:
      "Banks do not need multi-year SaaS lock-ins to test execution quality. CROs and Legal Heads can launch a live ₹999 single-case pilot via LegalRecovery.in to audit drafting rigor, RBI penal-charge compliance, and BSA s.63 delivery proof (Speed Post RPAD is an optional add-on)—then scale to 10–10,000+ monthly accounts via a dedicated Representee CSV desk.",
  },
];

// TODO(reviewer): src/data/reviewers.ts is absent in this repository
const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: PAGE_H1,
  description: META_DESCRIPTION,
  image: [OG_IMAGE_URL],
  datePublished: "2026-12-04T11:30:00+05:30",
  dateModified: "2026-12-04T11:30:00+05:30",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": CANONICAL_URL,
  },
  author: {
    "@type": "Person",
    name: "Anuj Anand Malik",
    jobTitle: "Advocate & Founder, AMA Legal Solutions",
    url: `${SITE_URL}/authors/anuj-anand-malik`,
  },
  publisher: {
    "@type": "Organization",
    name: "LegalRecovery.in",
    url: `${SITE_URL}/#organization`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/lrlogo.svg`,
    },
  },
  inLanguage: "en-IN",
  audience: {
    "@type": "BusinessAudience",
    audienceType: "Bank Boards of Directors, Managing Directors, Chief Risk Officers, CFOs & General Counsel",
  },
  keywords: [
    "why banks need dedicated legal recovery partners",
    "legal recovery partner for banks india",
    "dedicated loan recovery law firm for banks",
    "outsourced legal recovery vs collection agency",
    "npa reduction legal partner",
    "bank legal recovery partner roi",
  ],
  citation: PRIMARY_SOURCES.map((source) => source.url),
};

const BREADCRUMB_SCHEMA = {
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
      name: "Bulk Recovery Cases",
      item: `${SITE_URL}/bulk-recovery-cases-all-in-one-affordable-solutions`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Why Banks Need Dedicated Legal Recovery Partners",
      item: CANONICAL_URL,
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: BOARD_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function WhyBanksNeedDedicatedLegalRecoveryPartnersPage() {
  const breadcrumbItems = [
    {
      label: "Bulk Recovery Cases",
      href: "/bulk-recovery-cases-all-in-one-affordable-solutions",
    },
    {
      label: "Why Banks Need Dedicated Legal Recovery Partners",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />

      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-[#DC2626] selection:text-white">
        {/* Dark Gradient Hero */}
        <section className="w-full bg-gradient-to-b from-[#111827] via-[#1F2937] to-[#111827] text-white pt-32 pb-12 sm:pt-36 sm:pb-16 md:pt-40 px-4 sm:px-6 md:px-12 border-b border-slate-800 overflow-hidden">
          <div className="max-w-5xl mx-auto w-full">
            <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider text-red-400 bg-red-950/60 border border-red-800/60 mb-4 sm:mb-5">
              <span>Boardroom &amp; CRO Thought Leadership</span>
              <span className="text-red-500">•</span>
              <span>Balance-Sheet NPA Strategy</span>
              <span className="text-red-500">•</span>
              <span>RBI Fair Practices Aligned</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-white leading-tight mb-4 sm:mb-6 break-words">
              {PAGE_H1}
            </h1>

            {/* 40–60 Word Executive Statutory Summary Box with Parent Hub Link */}
            <div
              id="executive-answer"
              aria-label="Executive Creditor Answer"
              className="bg-slate-800/90 border-l-4 border-[#DC2626] p-4 sm:p-5 rounded-r-xl shadow-lg mb-6 sm:mb-8 text-slate-100 text-xs sm:text-sm md:text-base leading-relaxed font-medium"
            >
              <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-red-400 font-bold mb-1.5">
                Executive Boardroom Answer
              </span>
              Banks and NBFCs appoint a dedicated legal recovery partner—anchored in{" "}
              <Link
                href="/bulk-recovery-cases-all-in-one-affordable-solutions"
                className="text-red-300 underline decoration-red-400/70 hover:text-white font-semibold"
              >
                centralized bulk legal recovery infrastructure
              </Link>
              —to compress Gross and Net NPA ratios, protect CET1 capital adequacy under RBI IRACP provisioning slabs, and replace high-risk telecalling agencies with audit-proof SARFAESI, DRT, Section 25 PSS Act, Section 138 NI Act, and National Lok Adalat enforcement across pan-India portfolios.
            </div>

            {/* 4 Verified Statutory & Institutional Metrics Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-black text-slate-100">
                  15% → 100%
                </p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-1">
                  RBI IRACP Provision Escalation (Sub-Standard to Loss)
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-black text-emerald-400">
                  ₹1L / ₹20L
                </p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-1">
                  SARFAESI Bank Floor &amp; DRT Pecuniary Threshold
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-black text-amber-400">
                  BSA s.63
                </p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-1">
                  Tri-Channel Email, WhatsApp &amp; Speed Post RPAD Proof
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-black text-red-400">
                  ₹999 → CSV
                </p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-1">
                  Single-Case Pilot Scaling to 10,000+ Batch Desk
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Container */}
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <Breadcrumbs items={breadcrumbItems} />
            <div className="text-[11px] sm:text-xs text-slate-500 flex flex-wrap items-center gap-2">
              <span>
                Authored by{" "}
                <strong className="text-slate-800">Anuj Anand Malik</strong> (Advocate &amp; Founder, AMA Legal Solutions)
              </span>
              <span className="hidden sm:inline">•</span>
              <span>Updated December 4, 2026</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start w-full min-w-0">
            {/* Left Sticky Sidebar TOC */}
            <DedicatedPartnerTableOfContents />

            {/* Main Content Column */}
            <article className="flex-1 w-full min-w-0 space-y-10 sm:space-y-12">
              {/* Section 1 */}
              <section
                id="boardroom-imperative"
                aria-labelledby="boardroom-imperative-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h2
                    id="boardroom-imperative-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    Why Unpaid Loan Portfolios Are Now a Boardroom Capital Risk
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  For decades, loan recovery inside scheduled commercial banks, small finance banks, cooperative banks, and upper-layer NBFCs was treated as a decentralized branch chore—fragmented across local telecalling agencies and ad-hoc regional advocates tracking cases on disconnected spreadsheets. Under Reserve Bank of India prudential supervision and modern equity-market scrutiny, that legacy model directly erodes shareholder value.
                </p>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Understanding <strong>why banks need dedicated legal recovery partners</strong> starts at the Board and Managing Director level. Under RBI&apos;s daily day-end NPA stamping norms and IRACP directions, every unpaid loan crossing Day 90 halts interest accrual, triggers mandatory provisioning out of operating profit, and cannot upgrade to Standard until 100% of overdue principal and interest is cleared.
                </p>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  While operational playbooks detail{" "}
                  <Link
                    href="/legal-recovery-partners-banks-managing-defaulted-loan-portfolios"
                    className="text-[#DC2626] font-semibold underline hover:text-[#B91C1C]"
                  >
                    defaulted loan portfolio segmentation
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/industries/banks-loan-recovery"
                    className="text-[#DC2626] font-semibold underline hover:text-[#B91C1C]"
                  >
                    pre-litigation bank NPA workflows
                  </Link>
                  , this strategic brief examines the Board-level economic, capital-adequacy, and regulatory governance case for appointing a dedicated institutional legal recovery partner.
                </p>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs sm:text-sm text-amber-950 leading-relaxed">
                  <strong className="font-extrabold text-amber-800 block mb-1">
                    Boardroom Distinction
                  </strong>
                  Fragmented recovery agencies chase quick telecalling commissions on easy accounts and abandon contested or sub-₹20 Lakh defaults. A dedicated legal recovery partner optimizes for <strong>balance-sheet realization, limitation protection, and zero RBI conduct exposure</strong> across every aging bucket.
                </div>
              </section>

              {/* Section 2 */}
              <section
                id="gnpa-crar-mechanics"
                aria-labelledby="gnpa-crar-mechanics-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h2
                    id="gnpa-crar-mechanics-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    Gross NPA, Net NPA &amp; Capital Adequacy: The Balance-Sheet Math
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Unresolved defaults impose four compounding financial penalties on bank balance sheets that worsen nonlinearly whenever informal agencies delay statutory legal escalation:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-100 text-[#DC2626]">
                      Pillar 1 • Earnings Drag
                    </span>
                    <h3 className="text-base font-black text-slate-900">
                      Gross &amp; Net NPA Ratio Compression
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Crossing 90 DPD forces reversal of unrealized accrued interest, cutting Net Interest Income (NII) immediately. Without SMA-2 (Day 61–90) statutory cure notices, every slippage inflates Gross NPA and increases quarterly credit-cost provisions.
                    </p>
                  </div>

                  <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-900 text-white">
                      Pillar 2 • Capital Adequacy (CRAR / CET1)
                    </span>
                    <h3 className="text-base font-black text-slate-900">
                      Risk-Weighted Asset &amp; Tier-1 Capital Lockup
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Under RBI Basel III rules, past-due loans carry elevated risk weights—up to 150% when specific provisions remain below 20%—while provisioning charges erode retained CET1 earnings. Recovering cash frees regulatory capital for multiples of fresh performing advances.
                    </p>
                  </div>

                  <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      Pillar 3 • Time-Barred Write-Offs
                    </span>
                    <h3 className="text-base font-black text-slate-900">
                      Limitation Leakage on Sub-₹20L Retail Books
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Because Debt Recovery Tribunals exclude loans under ₹20 Lakh under RDB Act s.1(4), retail personal, card, vehicle-deficit, and Mudra NPAs often sit unlitigated until the 3-year Limitation Act bar (Article 19) extinguishes recovery rights permanently.
                    </p>
                  </div>

                  <div className="p-4 sm:p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      Pillar 4 • Investor Valuation
                    </span>
                    <h3 className="text-base font-black text-slate-900">
                      Provision Write-Backs &amp; P/B Multiple Re-Rating
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Cash recoveries from provided or technically written-off pools flow directly back to P&amp;L as provision write-backs—lifting RoA and RoE, tightening wholesale borrowing spreads, and supporting superior Price-to-Book (P/B) investor valuation multiples.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 3: Balance-Sheet Value Creation Architecture SVG + Mobile Cards */}
              <section
                id="value-creation-architecture"
                aria-labelledby="value-creation-architecture-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    3
                  </span>
                  <h2
                    id="value-creation-architecture-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    How a Dedicated Legal Partner Drives Value Creation
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Appointing a <strong>dedicated loan recovery law firm for banks</strong> paired with automated batch dispatch transforms recovery into a measurable capital-release chain:
                </p>

                {/* Mobile Stacked Architecture Cards */}
                <div className="md:hidden space-y-3">
                  <div className="p-4 rounded-xl bg-slate-900 text-white border border-slate-700">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-red-400 block">
                      Stage 1 • Early Intervention (Day 61–90 SMA-2)
                    </span>
                    <p className="text-sm font-bold mt-0.5">Advocate Cure Notices &amp; Ledger Triage</p>
                    <p className="text-xs text-slate-300 mt-1">
                      Automated CSV intake dispatches tri-channel Email + WhatsApp + Speed Post RPAD notices before Day-90 NPA stamping.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-amber-50 text-amber-950 border border-amber-200">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 block">
                      Stage 2 • Statutory Multi-Track Routing
                    </span>
                    <p className="text-sm font-bold mt-0.5">Zero-Defect Forum Allocation</p>
                    <p className="text-xs text-amber-900 mt-1">
                      SARFAESI s.13(2)/14 &amp; DRT (≥ ₹20L) paired with PSS s.25, NI s.138, National Lok Adalat s.21 &amp; Order 37 CPC for sub-₹20L books.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-red-50 text-red-950 border border-red-200">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#DC2626] block">
                      Stage 3 • Compliance &amp; Evidentiary Lock
                    </span>
                    <p className="text-sm font-bold mt-0.5">BSA s.63 Proof + Zero RBI Exposure</p>
                    <p className="text-xs text-red-900 mt-1">
                      Cryptographic delivery logs, Bankers&apos; Books certificates, and zero-coercion protocols insulate the Board during RBI inspections.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50 text-emerald-950 border border-emerald-200">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 block">
                      Stage 4 • Balance-Sheet Realization
                    </span>
                    <p className="text-sm font-bold mt-0.5">Provision Write-Back, CRAR Lift &amp; P/B Re-Rating</p>
                    <p className="text-xs text-emerald-900 mt-1">
                      Faster cash resolution compresses Net NPA, releases Tier-1 CET1 capital, and compounds RoA/RoE.
                    </p>
                  </div>
                </div>

                {/* Desktop Vector Architecture Diagram */}
                <div className="hidden md:block w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 overflow-x-auto">
                  <svg
                    width="840"
                    height="270"
                    viewBox="0 0 840 270"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Board-level value creation transmission chain from dedicated legal recovery to capital adequacy and investor valuation"
                  >
                    <defs>
                      <linearGradient id="darkCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#111827" />
                        <stop offset="100%" stopColor="#1F2937" />
                      </linearGradient>
                      <linearGradient id="crimsonCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#DC2626" />
                        <stop offset="100%" stopColor="#991B1B" />
                      </linearGradient>
                      <linearGradient id="emeraldCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#059669" />
                        <stop offset="100%" stopColor="#065F46" />
                      </linearGradient>
                    </defs>

                    <rect x="16" y="10" width="808" height="32" rx="8" fill="#0F172A" />
                    <text x="420" y="30" fill="#F8FAFC" fontSize="11" fontWeight="bold" textAnchor="middle">
                      DEDICATED LEGAL RECOVERY PARTNER → BALANCE-SHEET &amp; CAPITAL ADEQUACY TRANSMISSION CHAIN
                    </text>

                    <rect x="16" y="62" width="182" height="122" rx="12" fill="url(#darkCardGrad)" />
                    <text x="107" y="86" fill="#F87171" fontSize="10" fontWeight="bold" textAnchor="middle">
                      STAGE 1 • SMA-2 INTERVENTION
                    </text>
                    <text x="107" y="108" fill="#FFFFFF" fontSize="12" fontWeight="bold" textAnchor="middle">
                      Day 61–90 Cure Wave
                    </text>
                    <text x="107" y="128" fill="#CBD5E1" fontSize="10" textAnchor="middle">
                      CSV Portfolio Intake
                    </text>
                    <text x="107" y="144" fill="#CBD5E1" fontSize="10" textAnchor="middle">
                      Email + WhatsApp + RPAD
                    </text>
                    <text x="107" y="160" fill="#94A3B8" fontSize="9.5" textAnchor="middle">
                      Stops Day-90 NPA Stamping
                    </text>

                    <path d="M 198 123 L 224 123" stroke="#DC2626" strokeWidth="2.5" />
                    <polygon points="224,117 234,123 224,129" fill="#DC2626" />

                    <rect x="234" y="62" width="182" height="122" rx="12" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
                    <text x="325" y="86" fill="#B45309" fontSize="10" fontWeight="bold" textAnchor="middle">
                      STAGE 2 • STATUTORY ROUTING
                    </text>
                    <text x="325" y="108" fill="#0F172A" fontSize="12" fontWeight="bold" textAnchor="middle">
                      Multi-Forum Execution
                    </text>
                    <text x="325" y="128" fill="#334155" fontSize="10" textAnchor="middle">
                      SARFAESI s.13/14 &amp; DRT ≥₹20L
                    </text>
                    <text x="325" y="144" fill="#334155" fontSize="10" textAnchor="middle">
                      PSS s.25, NI s.138 &amp; O.37 CPC
                    </text>
                    <text x="325" y="160" fill="#78350F" fontSize="9.5" textAnchor="middle">
                      Lok Adalat s.21 Civil Decrees
                    </text>

                    <path d="M 416 123 L 442 123" stroke="#DC2626" strokeWidth="2.5" />
                    <polygon points="442,117 452,123 442,129" fill="#DC2626" />

                    <rect x="452" y="62" width="174" height="122" rx="12" fill="url(#crimsonCardGrad)" />
                    <text x="539" y="86" fill="#FEE2E2" fontSize="10" fontWeight="bold" textAnchor="middle">
                      STAGE 3 • GOVERNANCE SHIELD
                    </text>
                    <text x="539" y="108" fill="#FFFFFF" fontSize="12" fontWeight="bold" textAnchor="middle">
                      RBI &amp; Audit Proof
                    </text>
                    <text x="539" y="128" fill="#FEE2E2" fontSize="10" textAnchor="middle">
                      BSA 2023 s.63 Hash Logs
                    </text>
                    <text x="539" y="144" fill="#FEE2E2" fontSize="10" textAnchor="middle">
                      Zero Coercive Agent Risk
                    </text>
                    <text x="539" y="160" fill="#FECACA" fontSize="9.5" textAnchor="middle">
                      Limitation Clock Protection
                    </text>

                    <path d="M 626 123 L 652 123" stroke="#059669" strokeWidth="2.5" />
                    <polygon points="652,117 662,123 652,129" fill="#059669" />

                    <rect x="662" y="62" width="162" height="122" rx="12" fill="url(#emeraldCardGrad)" />
                    <text x="743" y="86" fill="#D1FAE5" fontSize="10" fontWeight="bold" textAnchor="middle">
                      STAGE 4 • BOARD OUTCOME
                    </text>
                    <text x="743" y="108" fill="#FFFFFF" fontSize="12" fontWeight="bold" textAnchor="middle">
                      Capital &amp; Valuation
                    </text>
                    <text x="743" y="128" fill="#ECFDF5" fontSize="10" textAnchor="middle">
                      Lower GNPA / NNPA Ratio
                    </text>
                    <text x="743" y="144" fill="#ECFDF5" fontSize="10" textAnchor="middle">
                      CET1 / CRAR Release
                    </text>
                    <text x="743" y="160" fill="#A7F3D0" fontSize="9.5" textAnchor="middle">
                      RoA Lift &amp; P/B Re-Rating
                    </text>

                    <rect x="16" y="204" width="808" height="50" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
                    <text x="420" y="225" fill="#0F172A" fontSize="11" fontWeight="bold" textAnchor="middle">
                      Single Institutional SLA • Centralized Representee Portal • Unified Board Audit Trail
                    </text>
                    <text x="420" y="242" fill="#475569" fontSize="10" textAnchor="middle">
                      Replaces fragmented regional call centers &amp; uncoordinated advocate retainers with one verifiable legal recovery desk.
                    </text>
                  </svg>
                </div>
              </section>

              {/* Section 4: Board Comparison Matrix */}
              <section
                id="fragmented-vs-dedicated-matrix"
                aria-labelledby="fragmented-vs-dedicated-matrix-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    4
                  </span>
                  <h2
                    id="fragmented-vs-dedicated-matrix-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    Dedicated Legal Recovery Partner vs. Fragmented Agencies
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Comparing <strong>outsourced legal recovery vs collection agency</strong> models, local advocate panels, and pure SaaS suites reveals why Board Risk Committees increasingly consolidate onto a single advocate-backed institutional partner:
                </p>

                <div className="w-full overflow-x-auto rounded-xl border border-slate-200 shadow-xs">
                  <table className="w-full min-w-[700px] text-left border-collapse text-xs sm:text-sm">
                    <caption className="sr-only">
                      Board-level comparison of Dedicated Legal Recovery Partner versus Fragmented Collection Agencies, Local Advocate Panels, and Pure Collection SaaS
                    </caption>
                    <thead className="bg-slate-900 text-white">
                      <tr>
                        <th scope="col" className="py-3.5 px-4 font-bold">
                          Board Evaluation Dimension
                        </th>
                        <th scope="col" className="py-3.5 px-4 font-bold bg-[#DC2626]">
                          Dedicated Legal Recovery Partner
                        </th>
                        <th scope="col" className="py-3.5 px-4 font-bold">
                          Fragmented Collection Agencies
                        </th>
                        <th scope="col" className="py-3.5 px-4 font-bold">
                          Ad-Hoc Regional Advocate Panels
                        </th>
                        <th scope="col" className="py-3.5 px-4 font-bold">
                          Pure Collection SaaS Software
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                      <tr className="hover:bg-slate-50">
                        <th scope="row" className="py-3.5 px-4 font-bold text-slate-900">
                          Statutory Authority &amp; Enforceability
                        </th>
                        <td className="py-3.5 px-4 bg-red-50/40 font-semibold text-slate-900">
                          Enrolled advocates (Advocates Act 1961): SARFAESI, DRT, PSS s.25, NI s.138, Lok Adalat &amp; Order 37
                        </td>
                        <td className="py-3.5 px-4">
                          Zero judicial authority; informal calls &amp; letters inadmissible as statutory notices
                        </td>
                        <td className="py-3.5 px-4">
                          Valid per case, but inconsistent templates and high procedural defect risk across districts
                        </td>
                        <td className="py-3.5 px-4">
                          Software only—cannot issue legal notices or appear in court without separate law panels
                        </td>
                      </tr>
                      <tr className="bg-slate-50/60 hover:bg-slate-50">
                        <th scope="row" className="py-3.5 px-4 font-bold text-slate-900">
                          RBI Fair Practices &amp; Supervisory Risk
                        </th>
                        <td className="py-3.5 px-4 bg-red-50/40 font-semibold text-emerald-800">
                          Audit-safe written legal communication; zero rogue calling or third-party harassment risk
                        </td>
                        <td className="py-3.5 px-4 text-[#DC2626] font-semibold">
                          Severe exposure: off-hours calls, coercive field visits, DRA lapses &amp; RBI sanctions
                        </td>
                        <td className="py-3.5 px-4">
                          Moderate risk: inconsistent RBI Penal Charges compliance &amp; s.13(3A) deadline slips
                        </td>
                        <td className="py-3.5 px-4">
                          Depends entirely on external telecallers and disconnected regional advocates
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <th scope="row" className="py-3.5 px-4 font-bold text-slate-900">
                          Unit Economics &amp; Cost-to-Recover ROI
                        </th>
                        <td className="py-3.5 px-4 bg-red-50/40 font-semibold text-slate-900">
                          Flat-rate bulk institutional pricing; economical even on ₹25K–₹19L retail &amp; MSME loans
                        </td>
                        <td className="py-3.5 px-4">
                          15%–35% contingency commissions erode net recovery yield on every settled rupee
                        </td>
                        <td className="py-3.5 px-4">
                          ₹15,000–₹35,000+ per bespoke notice makes sub-₹20L retail recovery uneconomical
                        </td>
                        <td className="py-3.5 px-4">
                          Heavy annual SaaS lock-ins plus separate external advocate retainers on top
                        </td>
                      </tr>
                      <tr className="bg-slate-50/60 hover:bg-slate-50">
                        <th scope="row" className="py-3.5 px-4 font-bold text-slate-900">
                          Evidentiary Integrity (BSA 2023 s.63)
                        </th>
                        <td className="py-3.5 px-4 bg-red-50/40 font-semibold text-slate-900">
                          Simultaneous Email + WhatsApp + Speed Post RPAD manifests with SHA-256 / BSA s.63 certificates
                        </td>
                        <td className="py-3.5 px-4">
                          Unstructured call dispositions unusable in DRT, Commercial Court, or Magistrate trials
                        </td>
                        <td className="py-3.5 px-4">
                          Paper postal slips frequently misplaced at branches, weakening deemed-service proof
                        </td>
                        <td className="py-3.5 px-4">
                          Digital logs rarely include advocate-verified Part A &amp; Part B BSA s.63 certificates
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <th scope="row" className="py-3.5 px-4 font-bold text-slate-900">
                          Board MIS &amp; Limitation Governance
                        </th>
                        <td className="py-3.5 px-4 bg-red-50/40 font-semibold text-slate-900">
                          Centralized multi-branch Representee desk tracking SMA-2 cures, replies &amp; 3-year clocks
                        </td>
                        <td className="py-3.5 px-4">
                          Fragmented vendor spreadsheets; zero legal limitation or litigation escalation visibility
                        </td>
                        <td className="py-3.5 px-4">
                          Opaque manual updates across regional counsel; missed 30-day s.138/s.25 deadlines
                        </td>
                        <td className="py-3.5 px-4">
                          Tracks soft digital touches, but visibility breaks once physical litigation starts
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  For granular OpEx comparisons against traditional law-firm panels, review{" "}
                  <Link
                    href="/how-banks-reduce-recovery-costs-through-legal-outsourcing"
                    className="text-[#DC2626] font-semibold underline hover:text-[#B91C1C]"
                  >
                    how banks reduce recovery costs through legal outsourcing
                  </Link>{" "}
                  and our{" "}
                  <Link
                    href="/legal-notice-charges"
                    className="text-[#DC2626] font-semibold underline hover:text-[#B91C1C]"
                  >
                    transparent legal notice fee structure
                  </Link>
                  .
                </p>
              </section>

              {/* Section 5: Interactive C-Suite Governance Tabs */}
              <section
                id="c-suite-perspectives"
                aria-labelledby="c-suite-perspectives-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    5
                  </span>
                  <h2
                    id="c-suite-perspectives-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    Executive Governance Matrix: Board, CRO, CFO &amp; General Counsel
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Appointing an institutional <strong>NPA reduction legal partner</strong> solves distinct strategic bottlenecks across the executive committee. Select a leadership role below to inspect the balance-sheet risks, statutory levers, and Board deliverables:
                </p>

                <DedicatedPartnerBoardTabs />
              </section>

              {/* Section 6: Illustrative IRACP Provisioning & Capital Sensitivity Model */}
              <section
                id="iracp-sensitivity-model"
                aria-labelledby="iracp-sensitivity-model-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    6
                  </span>
                  <h2
                    id="iracp-sensitivity-model-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    Illustrative IRACP Provisioning &amp; CET1 Sensitivity Model
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  To assess <strong>bank legal recovery partner ROI</strong> rigorously without relying on unverified industry averages, Chief Risk Officers evaluate the statutory provisioning schedule prescribed under RBI IRACP norms on a hypothetical <strong>₹100 Crore delinquent loan cohort</strong> (illustrative statutory accounting mechanics):
                </p>

                <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-7 shadow-lg space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-700">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 bg-amber-950/60 border border-amber-800/70 px-3 py-1 rounded-full">
                      Illustrative RBI IRACP Provisioning Schedule (Hypothetical ₹100 Cr Pool)
                    </span>
                    <span className="text-xs text-slate-400">
                      Based strictly on statutory RBI minimum provisioning floors
                    </span>
                  </div>

                  <div className="w-full overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-xs sm:text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-slate-700 text-slate-300">
                          <th scope="col" className="py-2.5 pr-4 font-bold">
                            IRACP Asset Classification Stage
                          </th>
                          <th scope="col" className="py-2.5 px-4 font-bold">
                            Secured Exposure Minimum
                          </th>
                          <th scope="col" className="py-2.5 px-4 font-bold">
                            Unsecured Exposure Minimum
                          </th>
                          <th scope="col" className="py-2.5 pl-4 font-bold text-amber-300">
                            Illustrative P&amp;L Provision Charge (₹100 Cr)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-slate-200">
                        <tr>
                          <th scope="row" className="py-3 pr-4 font-semibold text-emerald-400">
                            SMA-2 Cured Pre-Day 90 (Standard)
                          </th>
                          <td className="py-3 px-4">Standard Norm (0.25%–1.00%)</td>
                          <td className="py-3 px-4">Standard Norm (0.25%–1.00%)</td>
                          <td className="py-3 pl-4 font-bold text-emerald-400">
                            ₹0.25 Cr – ₹1.00 Cr (Zero NPA Hit)
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3 pr-4 font-semibold text-white">
                            Sub-Standard NPA (≤ 12 Months)
                          </th>
                          <td className="py-3 px-4">15% of total outstanding</td>
                          <td className="py-3 px-4">25% (unsecured ab-initio)</td>
                          <td className="py-3 pl-4 font-bold text-amber-300">
                            ₹15.0 Cr (Secured) / ₹25.0 Cr (Unsecured)
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3 pr-4 font-semibold text-white">
                            Doubtful-1 (1–2 Years as NPA)
                          </th>
                          <td className="py-3 px-4">25% on secured portion</td>
                          <td className="py-3 px-4">100% on unsecured portion</td>
                          <td className="py-3 pl-4 font-bold text-amber-400">
                            ₹25.0 Cr (Secured) / ₹100.0 Cr (Unsecured)
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3 pr-4 font-semibold text-white">
                            Doubtful-2 (2–4 Years as NPA)
                          </th>
                          <td className="py-3 px-4">40% on secured portion</td>
                          <td className="py-3 px-4">100% on unsecured portion</td>
                          <td className="py-3 pl-4 font-bold text-red-400">
                            ₹40.0 Cr (Secured) / ₹100.0 Cr (Unsecured)
                          </td>
                        </tr>
                        <tr>
                          <th scope="row" className="py-3 pr-4 font-semibold text-red-400">
                            Doubtful-3 (&gt; 4 Years) / Loss Asset
                          </th>
                          <td className="py-3 px-4">100% of total outstanding</td>
                          <td className="py-3 px-4">100% (or full write-off)</td>
                          <td className="py-3 pl-4 font-bold text-red-400">
                            ₹100.0 Cr Full Capital Absorption
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div className="bg-emerald-950/60 border border-emerald-700/60 rounded-xl p-4 text-xs sm:text-sm text-emerald-100 leading-relaxed">
                      <strong className="text-emerald-400 block mb-1">
                        Why Early Statutory Speed Multiplies ROI
                      </strong>
                      On an unsecured ₹100 Cr cohort, failing to resolve accounts before Month 12 jumps minimum RBI provisioning from ₹25 Cr (Sub-Standard) to ₹100 Cr (Doubtful-1)—an incremental <strong>₹75 Cr hit to pre-tax profit and CET1 capital</strong>. Preventing slippage at Day 61–90 or closing cases in Year 1 via batch advocate notices, Section 25 PSS Act leverage, and Lok Adalat decrees vastly outweighs flat-rate legal outsourcing costs.
                    </div>
                    <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-4 text-xs sm:text-sm text-slate-200 leading-relaxed">
                      <strong className="text-amber-300 block mb-1">
                        Capital Adequacy Multiplier (Illustrative CRAR Mechanics)
                      </strong>
                      At a baseline 11.5% regulatory CRAR requirement (including Capital Conservation Buffer), every ₹11.5 Cr of CET1 capital preserved or written back through faster legal recovery supports up to <strong>₹100 Cr of incremental risk-weighted lending capacity</strong>.
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 7: Statutory Framework & RBI Compliance Shield */}
              <section
                id="statutory-enforcement-engine"
                aria-labelledby="statutory-enforcement-engine-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    7
                  </span>
                  <h2
                    id="statutory-enforcement-engine-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    Indian Statutory Framework &amp; RBI Compliance Shield for Banks
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  A dedicated{" "}
                  <Link
                    href="/send-a-legal-notice/for-banks-to-recover-their-unpaid-dues"
                    className="text-[#DC2626] font-semibold underline hover:text-[#B91C1C]"
                  >
                    legal recovery partner for banks in India
                  </Link>{" "}
                  orchestrates six core statutory rails synchronously under RBI regulatory guardrails:
                </p>

                <div className="w-full overflow-x-auto rounded-xl border border-slate-200 shadow-xs">
                  <table className="w-full min-w-[640px] text-left border-collapse text-xs sm:text-sm">
                    <caption className="sr-only">
                      Statutory legal recovery levers available to Indian banks and NBFCs
                    </caption>
                    <thead className="bg-slate-900 text-white">
                      <tr>
                        <th scope="col" className="py-3.5 px-4 font-bold">
                          Statute / Regulatory Directive
                        </th>
                        <th scope="col" className="py-3.5 px-4 font-bold">
                          Eligibility &amp; Threshold
                        </th>
                        <th scope="col" className="py-3.5 px-4 font-bold">
                          Mandatory Statutory Timeline
                        </th>
                        <th scope="col" className="py-3.5 px-4 font-bold">
                          Strategic Balance-Sheet Impact
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                      <tr className="hover:bg-slate-50">
                        <th scope="row" className="py-3 px-4 font-bold text-slate-900">
                          SARFAESI Act, 2002 (ss.13(2), 13(3A), 13(4), 14)
                        </th>
                        <td className="py-3 px-4">
                          Banks/HFCs: Secured NPA ≥ ₹1L (&gt;20% due); Notified NBFCs (≥₹100 Cr AUM): ≥ ₹20L
                        </td>
                        <td className="py-3 px-4">
                          60-day s.13(2) demand; 15-day reasoned s.13(3A) reply; 30–60d DM order (s.14)
                        </td>
                        <td className="py-3 px-4">
                          Non-judicial collateral possession &amp; e-auction without multi-year civil suits
                        </td>
                      </tr>
                      <tr className="bg-slate-50/60 hover:bg-slate-50">
                        <th scope="row" className="py-3 px-4 font-bold text-slate-900">
                          RDB Act, 1993 — Debt Recovery Tribunal (DRT s.19)
                        </th>
                        <td className="py-3 px-4">
                          Banks &amp; Financial Institutions: Debt ≥ ₹20 Lakh
                        </td>
                        <td className="py-3 px-4">
                          Pre-OA Loan Recall Notice + e-DRT filing with Bankers&apos; Books Evidence certificate
                        </td>
                        <td className="py-3 px-4">
                          Recovery Certificate &amp; attachment of personal/unmortgaged assets for shortfall
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <th scope="row" className="py-3 px-4 font-bold text-slate-900">
                          NI Act, 1881 (s.138/141/143A) &amp; PSS Act, 2007 (s.25)
                        </th>
                        <td className="py-3 px-4">
                          Dishonoured PDCs, cheques, e-NACH, ECS &amp; UPI AutoPay mandates (any ticket)
                        </td>
                        <td className="py-3 px-4">
                          30 days from return memo to serve notice; 15-day cure window; 30 days to file
                        </td>
                        <td className="py-3 px-4">
                          Criminal deterrence (up to 2 yrs / 2x fine) + up to 20% interim compensation
                        </td>
                      </tr>
                      <tr className="bg-slate-50/60 hover:bg-slate-50">
                        <th scope="row" className="py-3 px-4 font-bold text-slate-900">
                          Legal Services Authorities Act, 1987 (ss.19–21)
                        </th>
                        <td className="py-3 px-4">
                          Pre-litigation retail, agri, Mudra &amp; sub-₹20L NPA bulk dockets
                        </td>
                        <td className="py-3 px-4">
                          Quarterly National Lok Adalat cycles preceded by T-30 OTS priming notices
                        </td>
                        <td className="py-3 px-4">
                          Zero court fee; s.21 Award carries final, unappealable civil court decree force
                        </td>
                      </tr>
                      <tr className="hover:bg-slate-50">
                        <th scope="row" className="py-3 px-4 font-bold text-slate-900">
                          RBI Fair Practices Code &amp; Outsourcing Directions
                        </th>
                        <td className="py-3 px-4">
                          Mandatory across all Scheduled Banks, SFBs, Co-op Banks, HFCs &amp; NBFCs
                        </td>
                        <td className="py-3 px-4">
                          8 AM–7 PM contact rule, IIBF DRA checks, uncompounded penal charges disclosure
                        </td>
                        <td className="py-3 px-4">
                          Shields the bank from RBI monetary fines &amp; supervisory lending embargoes
                        </td>
                      </tr>
                      <tr className="bg-slate-50/60 hover:bg-slate-50">
                        <th scope="row" className="py-3 px-4 font-bold text-slate-900">
                          BSA 2023 s.63 &amp; CPC Order XXXVII
                        </th>
                        <td className="py-3 px-4">
                          Electronic delivery logs + sub-₹20L liquidated written loan contracts
                        </td>
                        <td className="py-3 px-4">
                          Part-A/Part-B SHA-256 hash certificates; 10-day leave-to-defend summons window
                        </td>
                        <td className="py-3 px-4">
                          Eliminates borrower non-service excuses and accelerates summary money decrees
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Link
                    href="/tools/sarfaesi-drt-bank-recovery-forum-calculator"
                    className="group p-4 rounded-xl border border-slate-200 bg-slate-50 hover:border-[#DC2626] transition-colors block"
                  >
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#DC2626] block mb-1">
                      Interactive T1 Bank Calculator
                    </span>
                    <p className="text-sm font-black text-slate-900 group-hover:text-[#DC2626] transition-colors">
                      SARFAESI, DRT Rule 7 Fee &amp; Recovery Forum Selector →
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Check ₹1L / ₹20L statutory thresholds, agricultural s.31(i) bars, and exact DRT filing fees.
                    </p>
                  </Link>

                  <Link
                    href="/templates/bank-loan-recall-cum-guarantee-invocation-notice"
                    className="group p-4 rounded-xl border border-slate-200 bg-slate-50 hover:border-[#DC2626] transition-colors block"
                  >
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 block mb-1">
                      Advocate-Vetted P1 Notice Template
                    </span>
                    <p className="text-sm font-black text-slate-900 group-hover:text-[#DC2626] transition-colors">
                      RBI Penal-Charge Compliant Loan Recall &amp; Guarantee Notice →
                    </p>
                    <p className="text-xs text-slate-600 mt-1">
                      Separates uncompounded Penal Charges and invokes Contract Act s.128 guarantees cleanly.
                    </p>
                  </Link>
                </div>
              </section>

              {/* Section 8: Supreme Court Precedents */}
              <section
                id="judicial-mandates"
                aria-labelledby="judicial-mandates-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    8
                  </span>
                  <h2
                    id="judicial-mandates-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    Supreme Court Mandates on Lawful Institutional Debt Recovery
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Every Bank Board and Risk Management Committee should anchor its third-party recovery policy in four binding Supreme Court rulings that prohibit coercive collection while validating disciplined statutory enforcement:
                </p>

                <div className="space-y-4">
                  {SUPREME_COURT_PRECEDENTS.map((item, idx) => (
                    <div
                      key={idx}
                      className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 pl-6"
                    >
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-[#DC2626]" />
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3 className="text-sm sm:text-base font-black text-slate-900">
                          {item.caseName}
                        </h3>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-red-100 text-[#DC2626]">
                          {item.citation}
                        </span>
                      </div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">
                        {item.ruleFocus}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-2">
                        <strong className="text-slate-900">Holding: </strong>
                        {item.holding}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-800 bg-white border border-slate-200 rounded-lg p-3 leading-relaxed">
                        <strong className="text-[#DC2626]">Board Governance Implication: </strong>
                        {item.boardImplication}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 9: 8-Point Board Due-Diligence & SLA Governance Checklist */}
              <section
                id="board-diligence-checklist"
                aria-labelledby="board-diligence-checklist-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    9
                  </span>
                  <h2
                    id="board-diligence-checklist-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    8-Point Board Due-Diligence &amp; SLA Governance Checklist
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Before approving an institutional empanelment or Master Services Agreement (MSA) with a dedicated legal recovery partner, Audit Committees and CROs should verify eight non-negotiable operational controls:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {[
                    {
                      num: "01",
                      title: "Enrolled Advocate Standing (Advocates Act, 1961)",
                      body: "Notices, pleadings, and s.13(3A) replies must be signed by enrolled advocates—never unlicensed call centers or standalone SaaS templates.",
                    },
                    {
                      num: "02",
                      title: "Tri-Channel Dispatch + BSA 2023 s.63 Hash Proof",
                      body: "Simultaneous Verified Email, Business WhatsApp, and Speed Post RPAD manifests paired with Part-A/Part-B electronic certificates.",
                    },
                    {
                      num: "03",
                      title: "RBI Penal-Charges Circular Compliance",
                      body: "Loan recall notices must itemize principal, contractual interest, and uncompounded Penal Charges separately to prevent DRT challenges.",
                    },
                    {
                      num: "04",
                      title: "Automated Limitation & 30-Day Bounce Clocks",
                      body: "System-enforced tracking of 30-day NI Act s.138 / PSS Act s.25 windows and 3-year Limitation Act Article 19 cutoffs.",
                    },
                    {
                      num: "05",
                      title: "Sub-₹20 Lakh Litigation Blind-Spot Coverage",
                      body: "End-to-end execution across National Lok Adalat bulk dockets, Order XXXVII summary suits, and post-CORE neutral ODR.",
                    },
                    {
                      num: "06",
                      title: "Multi-Entity Representee & Zonal Segregation",
                      body: "Segregated branch/zone workspaces, authorized signatory mapping, and role-based audit trails ready for RBI inspection.",
                    },
                    {
                      num: "07",
                      title: "Centralized Inbound Debtor Reply Triage",
                      body: "Structured tracking of borrower replies, OTS offers, part-payment proofs, and dispute flags within mandatory statutory windows.",
                    },
                    {
                      num: "08",
                      title: "Zero-Lock-In Pilot & Transparent Unit Pricing",
                      body: "Validate live notice quality and turnaround on a pilot account before committing capital to multi-year enterprise retainers.",
                    },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start gap-3"
                    >
                      <span className="w-7 h-7 rounded-lg bg-[#404447] text-white text-xs font-black flex items-center justify-center shrink-0 mt-0.5">
                        {item.num}
                      </span>
                      <div>
                        <h3 className="text-xs sm:text-sm font-black text-slate-900 mb-1">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.body}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Review how our{" "}
                  <Link
                    href="/bulk-recovery-notice-send-through-email-whatsapp-speedpost-solution"
                    className="text-[#DC2626] font-semibold underline hover:text-[#B91C1C]"
                  >
                    tri-channel Email, WhatsApp &amp; Speed Post RPAD dispatch architecture
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/outsourced-legal-teams-banking-debt-recovery"
                    className="text-[#DC2626] font-semibold underline hover:text-[#B91C1C]"
                  >
                    outsourced legal teams for banking debt recovery
                  </Link>{" "}
                  operationalize every item on this checklist rapidly.
                </p>
              </section>

              {/* Section 10: Dual-Track B2B Conversion CTA */}
              <section
                id="institutional-onboarding"
                aria-labelledby="institutional-onboarding-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    10
                  </span>
                  <h2
                    id="institutional-onboarding-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    Pilot 1 Live Case (₹999) or Activate Bulk Institutional Desk
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Appoint Legal Recovery as your dedicated institutional partner to resolve delinquent portfolios at scale. Start with a single-case ₹999 live test today or activate bulk CSV dispatch across 10 to 10,000+ monthly accounts:
                </p>

                <DedicatedPartnerCTA />
              </section>

              {/* Section 11: Executive FAQs */}
              <section
                id="boardroom-faqs"
                aria-labelledby="boardroom-faqs-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    11
                  </span>
                  <h2
                    id="boardroom-faqs-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    Executive FAQs: Appointing a Dedicated Legal Recovery Partner
                  </h2>
                </div>

                <div className="space-y-3">
                  {BOARD_FAQS.map((faq, idx) => (
                    <details
                      key={idx}
                      className="group rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 open:bg-white open:shadow-sm transition-all"
                    >
                      <summary className="font-bold text-slate-900 text-sm sm:text-base cursor-pointer flex items-start justify-between gap-3 list-none select-none">
                        <span>{faq.question}</span>
                        <span className="text-[#DC2626] font-black text-base shrink-0 group-open:rotate-180 transition-transform">
                          ↓
                        </span>
                      </summary>
                      <p className="mt-3 pt-3 border-t border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>

              {/* Section 12: Primary Statutory Sources & Internal Cluster Navigation */}
              <section
                id="primary-authorities"
                aria-labelledby="primary-authorities-title"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#404447] text-white text-xs font-black flex items-center justify-center shrink-0">
                    12
                  </span>
                  <h2
                    id="primary-authorities-title"
                    className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight"
                  >
                    Primary Statutes, RBI Directions &amp; Official Portals
                  </h2>
                </div>

                <ol className="list-decimal list-inside space-y-2 text-xs sm:text-sm text-slate-700">
                  {PRIMARY_SOURCES.map((source, idx) => (
                    <li key={idx} className="leading-relaxed break-words">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-blue-700 hover:text-blue-900 underline font-medium"
                      >
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ol>

                <div className="pt-5 border-t border-slate-200 space-y-3">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Related Institutional Banking &amp; Bulk Recovery Playbooks
                  </p>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
                    <Link
                      href="/bulk-recovery-cases-all-in-one-affordable-solutions"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
                    >
                      Bulk Recovery Cases Hub →
                    </Link>
                    <Link
                      href="/industries/banks-loan-recovery"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
                    >
                      Banks Loan Recovery Pillar (IND-01) →
                    </Link>
                    <Link
                      href="/end-to-end-legal-recovery-solutions-banks-nbfcs"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
                    >
                      End-to-End Bank &amp; NBFC Recovery Rail →
                    </Link>
                    <Link
                      href="/legal-recovery-partners-banks-managing-defaulted-loan-portfolios"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
                    >
                      Managing Defaulted Loan Portfolios →
                    </Link>
                    <Link
                      href="/third-party-legal-recovery-services-financial-institutions"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
                    >
                      Third-Party Legal Recovery Services →
                    </Link>
                    <Link
                      href="/how-banks-reduce-recovery-costs-through-legal-outsourcing"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
                    >
                      Reducing Bank Recovery Costs →
                    </Link>
                    <Link
                      href="/outsourced-legal-teams-banking-debt-recovery"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
                    >
                      Outsourced Banking Legal Teams →
                    </Link>
                    <Link
                      href="/bulk-debt-recovery-services-for-banks-india"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
                    >
                      Bulk Debt Recovery Services for Banks →
                    </Link>
                    <Link
                      href="/send-a-legal-notice/for-banks-to-recover-their-unpaid-dues"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
                    >
                      Bank Dues Legal Notice Guide →
                    </Link>
                    <Link
                      href="/services/vendor-and-invoice-recoveries"
                      className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg hover:border-[#DC2626] hover:text-[#DC2626] transition-colors"
                    >
                      Commercial &amp; Vendor Recoveries →
                    </Link>
                  </div>
                </div>
              </section>
            </article>
          </div>
        </main>

        {/* Global Contextual Recovery Guides Footer */}
        <RelatedRecoveryGuides />
      </div>
    </>
  );
}
