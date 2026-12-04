import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedRecoveryGuides from "@/components/RelatedRecoveryGuides";
import { SITE_URL, formatAltText } from "@/lib/site";
import PreInstitutionMediationTOC from "./PreInstitutionMediationTOC";
import PreInstitutionMediationMythFactTabs from "./PreInstitutionMediationMythFactTabs";
import PreInstitutionMediationCTA from "./PreInstitutionMediationCTA";

export const revalidate = 86400;

const PAGE_URL = "/pre-institution-mediation-section-12a";
const PAGE_H1 = "Mandatory Mediation Before a Commercial Suit: Section 12A Explained";
const META_TITLE = "Section 12A Pre-Institution Mediation (Commercial Suits)";
const META_DESCRIPTION =
  "Commercial disputes need pre-institution mediation under Section 12A before filing. Process, timelines, costs and when it's skipped.";

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}${PAGE_URL}`,
  },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: `${SITE_URL}${PAGE_URL}`,
    type: "article",
    siteName: "LegalRecovery.in",
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/blog_money_recovery.png`,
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
    images: [`${SITE_URL}/blog_money_recovery.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// TODO(reviewer): src/data/reviewers.ts is absent in this repository
const REVIEWER_ATTRIBUTION = {
  name: "Anuj Anand Malik",
  role: "Advocate & Founder, AMA Legal Solutions",
  profileUrl: `${SITE_URL}/authors/anuj-anand-malik`,
};

const PRIMARY_SOURCES = [
  {
    title:
      "The Commercial Courts Act, 2015 (Sections 2(1)(c), 2(1)(i), 12 & 12A) — India Code, Ministry of Law and Justice",
    url: "https://www.indiacode.nic.in/handle/123456789/2156",
  },
  {
    title:
      "Commercial Courts (Pre-Institution Mediation and Settlement) Rules, 2018 (PIMS Rules — Form-1 to Form-4 & Schedule II Fees) — Ministry of Law and Justice",
    url: "https://legalaffairs.gov.in/",
  },
  {
    title:
      "Patil Automation Pvt. Ltd. v. Rakheja Engineers Pvt. Ltd. (2022) 10 SCC 1 — Supreme Court of India (Mandatory Nature of Section 12A)",
    url: "https://www.sci.gov.in/",
  },
  {
    title:
      "Yamini Manohar v. T.K.D. Keerthi (2024) 5 SCC 815 — Supreme Court of India (Urgent Interim Relief Scrutiny Under Section 12A)",
    url: "https://www.sci.gov.in/",
  },
  {
    title:
      "The Mediation Act, 2023 (Sections 27 & 30 — Enforcement of Mediated Settlement Agreements & Online Mediation) — India Code",
    url: "https://www.indiacode.nic.in/handle/123456789/19725",
  },
  {
    title:
      "National Legal Services Authority (NALSA) & District Legal Services Authorities (DLSA) — Pre-Institution Mediation Authorities",
    url: "https://nalsa.gov.in/",
  },
];

const FAQS = [
  {
    question: "Do freelancers and sole proprietors have to follow Section 12A before suing a client?",
    answer:
      "Yes, if your dispute falls within the 22 commercial dispute categories under Section 2(1)(c) of the Commercial Courts Act, 2015 (such as supply of goods, software/IT development, franchising, distribution, or commercial consultancy agreements) AND your total claim (principal plus pre-suit interest) reaches ₹3,00,000 or more. Sole proprietors and freelancers are bound by the same Section 12A rule as private limited companies unless they seek genuine urgent interim relief or file before MSEFC as a Udyam Micro/Small unit.",
  },
  {
    question: "What happens if my client ignores both DLSA mediation notices?",
    answer:
      "Under Rule 3 of the PIMS Rules, 2018, DLSA sends a first Form-2 notice granting 10 days to appear, followed by one final 10-day notice. If your client does not appear or refuses to participate, DLSA treats the mediation as a 'non-starter' and issues a Form-3 Non-Starter Report. You do not wait out the full 3-month window, you pay zero mediator fees beyond the ₹1,000 filing fee, and you can immediately file your Commercial Suit.",
  },
  {
    question: "Should I send an advocate legal notice before filing Form-1 for Section 12A mediation?",
    answer:
      "Yes. Although Section 12A does not legally require a private demand notice before approaching DLSA, sending a formal advocate legal notice first resolves a large share of commercial invoice delays within 7–15 days without scheduling DLSA hearings. Even if the client ignores the notice, it crystallizes your principal-plus-interest calculation, establishes service proof under BSA 2023 Section 63, and shows the Commercial Court you acted in good faith.",
  },
  {
    question: "How much does Section 12A pre-institution mediation actually cost for a ₹5 Lakh claim?",
    answer:
      "You pay ₹1,000 as a non-refundable application fee when filing Form-1 with the DLSA. If the opposite party ignores the notice and a Non-Starter Report is issued, you pay nothing further. Only if the opposite party joins mediation do both parties share the one-time Schedule II mediator fee equally — for claims between ₹3 Lakh and ₹10 Lakh, the total statutory mediator fee is ₹15,000 (₹7,500 per side).",
  },
  {
    question: "Will the 2–3 months spent in DLSA mediation cause my 3-year limitation period to expire?",
    answer:
      "No. The second proviso to Section 12A(3) of the Commercial Courts Act, 2015 expressly excludes the entire period during which the parties remained occupied with pre-institution mediation when computing limitation under the Limitation Act, 1963. Keep your Form-1 filing receipt date and your Form-3 Non-Starter Report date attached to your plaint to prove the excluded days.",
  },
  {
    question: "Can a small business enforce a Section 12A settlement if the client defaults on instalments?",
    answer:
      "Yes. Under Section 12A(5) of the Commercial Courts Act, 2015, a signed Form-4 Mediated Settlement Agreement has the exact legal status of an Arbitral Award on agreed terms under Section 30(4) of the Arbitration and Conciliation Act, 1996. If the client misses an agreed payment date, you skip filing a fresh money suit and move straight to an execution petition under Order XXI CPC for bank or asset attachment.",
  },
];

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: PAGE_H1,
  description: META_DESCRIPTION,
  datePublished: "2026-12-04T11:30:00+05:30",
  dateModified: "2026-12-04T11:30:00+05:30",
  mainEntityOfPage: `${SITE_URL}${PAGE_URL}`,
  author: {
    "@type": "Person",
    name: REVIEWER_ATTRIBUTION.name,
    url: REVIEWER_ATTRIBUTION.profileUrl,
  },
  publisher: {
    "@type": "Organization",
    name: "LegalRecovery.in",
    url: `${SITE_URL}/#organization`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
    },
  },
  inLanguage: "en-IN",
  about: {
    "@type": "Thing",
    name: "Section 12A Pre-Institution Mediation under the Commercial Courts Act, 2015",
  },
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
      name: "B2B Debt Recovery India",
      item: `${SITE_URL}/b2b-debt-recovery-india`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Section 12A Pre-Institution Mediation",
      item: `${SITE_URL}${PAGE_URL}`,
    },
  ],
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function PreInstitutionMediationSection12aPage() {
  const breadcrumbItems = [
    { label: "B2B Debt Recovery", href: "/b2b-debt-recovery-india" },
    { label: "Section 12A Pre-Institution Mediation", href: PAGE_URL },
  ];

  return (
    <>
      {/* Server-Side Rendered JSON-LD Schemas */}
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
              <span>Commercial Courts Act 2015 s.12A</span>
              <span className="text-red-500">&bull;</span>
              <span>SME &amp; Freelancer Myth-vs-Fact Guide</span>
              <span className="text-red-500">&bull;</span>
              <span>PIMS Rules 2018</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-white leading-tight mb-4 sm:mb-6 break-words">
              {PAGE_H1}
            </h1>

            {/* 40-60 Word Statutory Summary Box with Inline Parent Hub Link */}
            <div
              aria-label="Statutory Summary"
              className="bg-slate-800/90 border-l-4 border-[#DC2626] p-4 sm:p-5 rounded-r-xl shadow-lg mb-6 sm:mb-8 text-slate-100 text-xs sm:text-sm md:text-base leading-relaxed font-medium"
            >
              <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-red-400 font-bold mb-1.5">
                Statutory Summary &mdash; Section 12A Commercial Courts Act
              </span>
              <p>
                Before filing any commercial recovery suit valued at &rupee;3 Lakh or more under our{" "}
                <Link
                  href="/b2b-debt-recovery-india"
                  className="text-red-300 underline underline-offset-2 font-bold hover:text-white"
                >
                  B2B debt recovery framework
                </Link>
                , Section 12A requires attempting pre-institution mediation at the District Legal Services Authority (DLSA) for a &rupee;1,000 fee. Under <em>Patil Automation</em> (SC, 2022), skipping it invites automatic suit rejection unless genuine urgent interim relief applies.
              </p>
            </div>

            {/* 4-Card Key Metrics Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-black text-slate-100">
                  &ge; &rupee;3 Lakh
                </p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1">
                  Principal + Interest Trigger (s.12)
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-black text-emerald-400">
                  &rupee;1,000
                </p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1">
                  DLSA Form-1 Authority Filing Fee
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-black text-amber-400">
                  3 + 2 Mos
                </p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1">
                  Max Window (Limitation Paused)
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl md:text-3xl font-black text-red-400">
                  Decree Force
                </p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 sm:mt-1">
                  Award u/s 30(4) Arb. Act on Settlement
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main 2-Column Content Container */}
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <Breadcrumbs items={breadcrumbItems} />
            <p className="text-[11px] font-medium text-slate-500">
              Reviewed by{" "}
              <Link
                href="/authors/anuj-anand-malik"
                className="font-bold text-slate-700 hover:text-[#DC2626] underline underline-offset-2"
              >
                {REVIEWER_ATTRIBUTION.name}
              </Link>{" "}
              &middot; Updated Dec 2026
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start w-full min-w-0">
            {/* Left Sticky Sidebar TOC */}
            <PreInstitutionMediationTOC />

            {/* Right Main Editorial Column */}
            <div className="flex-1 w-full min-w-0 space-y-10 sm:space-y-12">
              {/* Section 1: Plain-English Overview & Audience Routing */}
              <section
                id="heading-plain-english"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white font-bold flex items-center justify-center text-xs shrink-0">
                    1
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                    What Is Section 12A Mediation? Plain-English Rules for Small Claims
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p>
                    If you are a small business owner, agency founder, trader, or independent freelancer trying to recover an unpaid business invoice of <strong>&rupee;3 Lakh or more</strong> in India, you cannot simply walk into a Commercial Court and file a recovery suit on Day 1. Under <strong>Section 12A of the Commercial Courts Act, 2015</strong> (inserted in 2018), the law puts a mandatory &ldquo;try settling first&rdquo; checkpoint in front of the courtroom door.
                  </p>
                  <p>
                    That checkpoint is called <strong>pre-institution mediation</strong>. Before your lawyer files a commercial suit, you submit a simple application (Form-1) to your local <strong>District Legal Services Authority (DLSA)</strong> or State Legal Services Authority (SLSA). A neutral mediator invites your defaulting client to the table to negotiate payment. If both sides agree, the signed settlement carries the full legal teeth of an executable court decree. If your client refuses to show up, DLSA hands you a short certificate called a <strong>Non-Starter Report</strong>, unlocking your right to sue.
                  </p>
                </div>

                {/* Clear Differentiation Banner -> Cross-Link to B2B-293 CFO Guide */}
                <div className="mt-5 bg-slate-900 text-slate-100 rounded-xl p-4 sm:p-5 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                      Looking for Corporate Litigation &amp; CFO Filing SOPs?
                    </span>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      This page busts everyday Section 12A myths in plain language for SMEs and freelancers. If you are an enterprise CFO or litigation counsel preparing Form-1 annexures and Order VII Rule 11 briefs, jump to our full statutory commentary.
                    </p>
                  </div>
                  <Link
                    href="/law/section-12a-commercial-courts-act-pre-institution-mediation-guide"
                    className="shrink-0 inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs font-bold bg-white text-slate-900 hover:bg-red-50 hover:text-[#DC2626] transition-colors"
                  >
                    Read CFO Statutory Guide &rarr;
                  </Link>
                </div>
              </section>

              {/* Section 2: Interactive 7 Myths vs Verified Legal Facts Explorer (G5 Core Artefact) */}
              <section
                id="heading-myths-vs-facts"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white font-bold flex items-center justify-center text-xs shrink-0">
                    2
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                    7 Costly Section 12A Myths vs Verified Legal Facts
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  Small businesses routinely lose lakhs in wasted court fees or stall recovery for months because of outdated courtroom folklore. Filter the seven most expensive Section 12A myths below against the actual bare-act rules and Supreme Court law.
                </p>

                <PreInstitutionMediationMythFactTabs />
              </section>

              {/* Section 3: How the DLSA Mediation Process Works (SVG + Mobile Cards) */}
              <section
                id="heading-dlsa-process"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white font-bold flex items-center justify-center text-xs shrink-0">
                    3
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                    How the DLSA Mediation Process Works: From Legal Notice to Outcome
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                  Under the <strong>Commercial Courts (Pre-Institution Mediation and Settlement) Rules, 2018</strong> (PIMS Rules), pre-litigation mediation follows a predictable five-step track. Notice that sending a sharp advocate notice <em>before</em> filing Form-1 often settles the debt at Step 1 without ever booking a DLSA hearing.
                </p>

                {/* Desktop SVG Journey Diagram */}
                <div className="hidden md:block bg-slate-900 rounded-2xl p-6 border border-slate-800 overflow-x-auto mb-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-red-400 mb-4">
                    Small-Business Commercial Recovery Journey (Section 12A PIMS Rules, 2018)
                  </p>
                  <svg
                    width="820"
                    height="165"
                    viewBox="0 0 820 165"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-full h-auto"
                    role="img"
                    aria-label="5-step SME workflow from pre-mediation legal notice to DLSA Form-1, Form-2 notice, mediation sessions, and enforceable settlement or Order 37 suit"
                  >
                    <defs>
                      <marker
                        id="s12a-arrow"
                        markerWidth="8"
                        markerHeight="8"
                        refX="6"
                        refY="4"
                        orient="auto"
                      >
                        <path d="M0,0 L8,4 L0,8 Z" fill="#DC2626" />
                      </marker>
                    </defs>

                    <rect x="8" y="24" width="142" height="114" rx="12" fill="#1E293B" stroke="#DC2626" strokeWidth="1.5" />
                    <text x="79" y="50" textAnchor="middle" fill="#F87171" fontSize="10" fontWeight="bold">STEP 1 (RECOMMENDED)</text>
                    <text x="79" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">Legal Notice</text>
                    <text x="79" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="10">₹999 · 7–15 Day Cure</text>
                    <text x="79" y="114" textAnchor="middle" fill="#94A3B8" fontSize="9">Email + WA + RPAD</text>

                    <line x1="150" y1="81" x2="173" y2="81" stroke="#DC2626" strokeWidth="2" markerEnd="url(#s12a-arrow)" />

                    <rect x="176" y="24" width="142" height="114" rx="12" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
                    <text x="247" y="50" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="bold">STEP 2</text>
                    <text x="247" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">DLSA Form-1</text>
                    <text x="247" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="10">₹1,000 Filing Fee</text>
                    <text x="247" y="114" textAnchor="middle" fill="#94A3B8" fontSize="9">Limitation Clock Pauses</text>

                    <line x1="318" y1="81" x2="341" y2="81" stroke="#DC2626" strokeWidth="2" markerEnd="url(#s12a-arrow)" />

                    <rect x="344" y="24" width="142" height="114" rx="12" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
                    <text x="415" y="50" textAnchor="middle" fill="#38BDF8" fontSize="10" fontWeight="bold">STEP 3</text>
                    <text x="415" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">Form-2 Notice</text>
                    <text x="415" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="10">10d + 10d Final Call</text>
                    <text x="415" y="114" textAnchor="middle" fill="#94A3B8" fontSize="9">Debtor Opts In or Skips</text>

                    <line x1="486" y1="81" x2="509" y2="81" stroke="#DC2626" strokeWidth="2" markerEnd="url(#s12a-arrow)" />

                    <rect x="512" y="24" width="138" height="114" rx="12" fill="#1E293B" stroke="#334155" strokeWidth="1.5" />
                    <text x="581" y="50" textAnchor="middle" fill="#34D399" fontSize="10" fontWeight="bold">STEP 4</text>
                    <text x="581" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="bold">Sessions (≤3 Mo)</text>
                    <text x="581" y="96" textAnchor="middle" fill="#CBD5E1" fontSize="10">Neutral Mediator</text>
                    <text x="581" y="114" textAnchor="middle" fill="#94A3B8" fontSize="9">+2 Mo Only if Mutual</text>

                    <line x1="650" y1="81" x2="673" y2="81" stroke="#DC2626" strokeWidth="2" markerEnd="url(#s12a-arrow)" />

                    <rect x="676" y="14" width="136" height="60" rx="10" fill="#064E3B" stroke="#10B981" strokeWidth="1.5" />
                    <text x="744" y="38" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontWeight="bold">FORM-4 SETTLEMENT</text>
                    <text x="744" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="10">Award u/s 30(4)</text>

                    <rect x="676" y="88" width="136" height="60" rx="10" fill="#450A0A" stroke="#EF4444" strokeWidth="1.5" />
                    <text x="744" y="112" textAnchor="middle" fill="#FCA5A5" fontSize="10" fontWeight="bold">FORM-3 NON-STARTER</text>
                    <text x="744" y="130" textAnchor="middle" fill="#FFFFFF" fontSize="10">File Commercial Suit</text>
                  </svg>
                </div>

                {/* Mobile Stacked Step Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-3 mb-6">
                  {[
                    { step: "Step 1", title: "Advocate Legal Notice (₹999)", desc: "15-day formal demand locks principal + interest and resolves most delays before DLSA." },
                    { step: "Step 2", title: "File Form-1 at DLSA (₹1,000)", desc: "Submit invoice summary to jurisdictional DLSA; 3-year limitation pauses immediately." },
                    { step: "Step 3", title: "Form-2 Notice (10 + 10 Days)", desc: "DLSA summons client twice. If ignored, Form-3 Non-Starter issues with zero mediator fee." },
                    { step: "Step 4", title: "Mediation Sessions (≤ 3 Mos)", desc: "Confidential joint/separate meetings; extendable by 2 months only if both agree." },
                    { step: "Step 5", title: "Award or Commercial Suit", desc: "Signed Form-4 acts as an Arbitral Award u/s 30(4); Non-Starter unlocks Order XXXVII." },
                  ].map((card) => (
                    <div key={card.step} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#DC2626]">
                        {card.step}
                      </span>
                      <p className="text-sm font-bold text-slate-900 mt-0.5">{card.title}</p>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{card.desc}</p>
                    </div>
                  ))}
                </div>

                <ol className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed list-decimal pl-5">
                  <li>
                    <strong>Confirm your forum first:</strong> Before paying any fee, check whether your unpaid claim qualifies for{" "}
                    <Link
                      href="/msme-odr-portal-delayed-payment-guide"
                      className="text-[#DC2626] font-semibold underline underline-offset-2 hover:text-[#B91C1C]"
                    >
                      MSME ODR / Samadhaan
                    </Link>{" "}
                    or requires Commercial Court Section 12A using our{" "}
                    <Link
                      href="/tools/b2b-debt-recovery-legal-forum-selector"
                      className="text-[#DC2626] font-semibold underline underline-offset-2 hover:text-[#B91C1C]"
                    >
                      B2B Legal Recovery Forum Selector
                    </Link>
                    .
                  </li>
                  <li>
                    <strong>File Form-1 with the right DLSA:</strong> Submit Form-1 (in person, by post, or online where state e-mediation portals operate) to the DLSA attached to the Commercial Court that has territorial jurisdiction, enclosing unpaid invoices, purchase orders, ledger statements, and the &rupee;1,000 fee.
                  </li>
                  <li>
                    <strong>Track the two 10-day notices (Form-2):</strong> DLSA sends formal notice to your client giving 10 days to appear. If they skip or stay silent, DLSA sends one final 10-day notice. If they still do not attend or expressly refuse mediation, DLSA issues a <strong>Form-3 Non-Starter Report</strong>.
                  </li>
                  <li>
                    <strong>Complete confidential sessions within 3 months:</strong> If your client participates, a trained mediator conducts joint and private sessions to bridge payment schedules. Nothing disclosed in mediation can be used against you later if talks fail (Rule 9 confidentiality).
                  </li>
                </ol>
              </section>

              {/* Section 4: Real Costs, Deadlines & Forum Comparison Matrix */}
              <section
                id="heading-costs-timelines"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white font-bold flex items-center justify-center text-xs shrink-0">
                    4
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                    Real Costs, Deadlines &amp; Fee Comparison for Small Businesses
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  Small businesses often assume Section 12A mediation is an expensive bureaucratic delay. Compare the actual out-of-pocket fees, timelines, and legal teeth across the four main recovery tracks for a &rupee;3 Lakh&ndash;&rupee;25 Lakh unpaid commercial invoice:
                </p>

                <div className="overflow-x-auto rounded-2xl border border-slate-200 mb-5">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-slate-900 text-white">
                        <th className="py-3.5 px-4 font-bold">Recovery Track</th>
                        <th className="py-3.5 px-4 font-bold">Eligibility Floor</th>
                        <th className="py-3.5 px-4 font-bold">Official Govt / Platform Cost</th>
                        <th className="py-3.5 px-4 font-bold">Typical Timeline</th>
                        <th className="py-3.5 px-4 font-bold">Legal Force</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      <tr className="bg-emerald-50/40">
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          Advocate Legal Notice (Pre-Mediation)
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">Any invoice amount</td>
                        <td className="py-3.5 px-4 font-semibold text-emerald-700">
                          &rupee;999 flat (all-in tri-channel)
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">7&ndash;15 days cure window</td>
                        <td className="py-3.5 px-4 text-slate-700">
                          Crystallizes debt, triggers payment &amp; BSA s.63 record
                        </td>
                      </tr>
                      <tr className="bg-white">
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          Section 12A DLSA Mediation
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">&ge; &rupee;3 Lakh Commercial Dispute</td>
                        <td className="py-3.5 px-4 text-slate-700">
                          &rupee;1,000 filing; &rupee;7,500+/side only if both attend
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          20&ndash;30d (Non-Starter) or &le;3 months
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-emerald-700">
                          Settlement = Arbitral Award u/s 30(4)
                        </td>
                      </tr>
                      <tr className="bg-slate-50/60">
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          MSME Samadhaan / ODR (s.18)
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          Any amount (Micro &amp; Small Udyam only)
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          Nil / nominal portal fee (no s.12A needed)
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          90 days statutory target (often 4&ndash;12 mos)
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          Award + 3x RBI Bank Rate interest + 75% appeal deposit
                        </td>
                      </tr>
                      <tr className="bg-white">
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          Commercial Suit / Order XXXVII
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          &ge; &rupee;3 Lakh (after Form-3 Non-Starter)
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#DC2626]">
                          State ad-valorem court fee (1%&ndash;7%+)
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          6&ndash;24+ months + execution
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          Civil Court Money Decree &amp; bank/property attachment
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Want exact numbers before committing to litigation? Check your exact state court fee and Section 12 Specified Value with our{" "}
                  <Link
                    href="/tools/commercial-court-specified-value-fee-interest-calculator"
                    className="text-[#DC2626] font-semibold underline underline-offset-2 hover:text-[#B91C1C]"
                  >
                    Commercial Court Specified-Value &amp; Court-Fee Calculator
                  </Link>
                  , or compare full pre-litigation costs on our{" "}
                  <Link
                    href="/legal-notice-charges"
                    className="text-[#DC2626] font-semibold underline underline-offset-2 hover:text-[#B91C1C]"
                  >
                    Legal Notice Charges breakdown
                  </Link>
                  .
                </p>
              </section>

              {/* Section 5: When Can You Legally Skip Section 12A? + Worked Small-Business Calculation */}
              <section
                id="heading-when-skipped"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white font-bold flex items-center justify-center text-xs shrink-0">
                    5
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                    When Can You Legally Skip Mediation? Urgent Relief &amp; Exemptions
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  Section 12A is strict, not absolute. You can lawfully bypass DLSA pre-institution mediation in four clearly defined situations:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="rounded-xl border-l-4 border-[#DC2626] bg-red-50/50 p-4 border border-red-100">
                    <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                      1. Genuine Urgent Interim Relief (Yamini Manohar Test)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      If waiting 20&ndash;90 days would leave you with a worthless paper decree &mdash; for example, your client is shutting offices, liquidating inventory, or diverting funds &mdash; you may file straight in Commercial Court alongside an application for{" "}
                      <Link
                        href="/order-38-rule-5-attachment-before-judgment-b2b-commodity-recovery"
                        className="text-[#DC2626] font-semibold underline underline-offset-2"
                      >
                        Attachment Before Judgment (Order XXXVIII Rule 5)
                      </Link>{" "}
                      or an urgent IP/trademark injunction. Under <em>Yamini Manohar v. T.K.D. Keerthi</em> (SC, 2023), the judge checks your facts and documents to confirm the urgency is real, not fabricated.
                    </p>
                  </div>

                  <div className="rounded-xl border-l-4 border-emerald-600 bg-emerald-50/50 p-4 border border-emerald-200">
                    <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                      2. Micro &amp; Small Enterprises Using MSME Samadhaan / ODR
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Udyam-registered Micro and Small businesses filing under Section 18 of the MSMED Act do not need Section 12A first. Compare remedies in{" "}
                      <Link
                        href="/msme-delayed-payment-recovery-samadhan-vs-legal-notice"
                        className="text-[#DC2626] font-semibold underline underline-offset-2"
                      >
                        MSME Samadhaan vs Legal Notice
                      </Link>
                      , track upcoming statutory changes under the{" "}
                      <Link
                        href="/law/msmed-amendment-act-2026"
                        className="text-[#DC2626] font-semibold underline underline-offset-2"
                      >
                        MSMED Amendment Act 2026
                      </Link>
                      , and calculate statutory compound interest via our{" "}
                      <Link
                        href="/tools/msme-delayed-payment-interest-calculator"
                        className="text-[#DC2626] font-semibold underline underline-offset-2"
                      >
                        MSME Interest Calculator
                      </Link>
                      .
                    </p>
                  </div>

                  <div className="rounded-xl border-l-4 border-amber-500 bg-amber-50/50 p-4 border border-amber-200">
                    <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                      3. Claims Below &rupee;3 Lakh &amp; Non-Commercial Disputes
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      If your total principal plus pre-suit interest stays strictly below &rupee;3,00,000, your case belongs in an Ordinary Civil Court (not a Commercial Court), so Section 12A does not apply. Similarly, personal loans to friends, employee salary claims, and residential rent disputes are not &ldquo;commercial disputes&rdquo; under Section 2(1)(c).
                    </p>
                  </div>

                  <div className="rounded-xl border-l-4 border-slate-700 bg-slate-50 p-4 border border-slate-200">
                    <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                      4. Criminal Cheque Bounce (s.138) &amp; Contractual Arbitration
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Dishonoured cheque complaints under Section 138 of the Negotiable Instruments Act, 1881 and arbitration proceedings invoked under Section 21 of the Arbitration Act, 1996 are completely outside Section 12A &mdash; you can file Section 138 immediately after the 15-day cheque-bounce notice window expires.
                    </p>
                  </div>
                </div>

                {/* Worked Small-Business Calculation Box (Threshold Trap Illustration) */}
                <div className="rounded-2xl bg-slate-900 text-white p-5 sm:p-6 border border-slate-800">
                  <span className="block text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 mb-1.5">
                    Worked Freelancer / Agency Example &mdash; The &ldquo;Hidden &rupee;3 Lakh&rdquo; Trap
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-white mb-3">
                    How a &rupee;2,65,000 Design Invoice Accidentally Triggers Mandatory Section 12A
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                    <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                        Unpaid Invoice Principal
                      </span>
                      <span className="text-lg font-black text-slate-100">&rupee;2,65,000</span>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        12 months overdue (18% p.a. clause)
                      </span>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3.5 border border-white/10">
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                        Accrued Pre-Suit Interest
                      </span>
                      <span className="text-lg font-black text-amber-400">+ &rupee;47,700</span>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        Added under Section 12(1)(a)
                      </span>
                    </div>
                    <div className="bg-emerald-950/60 rounded-xl p-3.5 border border-emerald-700/60">
                      <span className="text-[10px] uppercase tracking-wider text-emerald-300 block">
                        Final Specified Value
                      </span>
                      <span className="text-lg font-black text-emerald-400">&rupee;3,12,700</span>
                      <span className="text-[11px] text-emerald-200 block mt-0.5">
                        Crosses &rupee;3L &rarr; Section 12A Mandatory!
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    <strong>Why small businesses get caught:</strong> The agency owner assumed the claim was &ldquo;under &rupee;3 Lakh&rdquo; and filed in Commercial Court without DLSA mediation. Because Section 12(1)(a) adds claimed pre-suit interest to the principal, the Specified Value reached &rupee;3,12,700 &mdash; forcing automatic Order VII Rule 11 rejection under <em>Patil Automation</em>. Spending &rupee;999 on a demand notice first (or &rupee;1,000 on DLSA Form-1) prevents the dismissal entirely.
                  </p>
                </div>
              </section>

              {/* Section 6: Settled vs Ignored — What Happens After DLSA Calls Your Client? */}
              <section
                id="heading-outcomes"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white font-bold flex items-center justify-center text-xs shrink-0">
                    6
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                    Settled vs Ignored: What Happens After DLSA Calls Your Client?
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-600 text-white mb-2.5">
                      Outcome A &bull; Client Settles (Form-4)
                    </span>
                    <h3 className="text-base font-black text-slate-900 mb-2">
                      Executable Like an Arbitral Award &amp; Court Decree
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                      When both sides agree on lump-sum payment or dated instalments, the mediator records the terms in Form-4. Under <strong>Section 12A(5)</strong>, that settlement operates as an Arbitral Award under Section 30(4) of the Arbitration Act. You also benefit from modern online settlement enforceability under{" "}
                      <Link
                        href="/law/mediation-act-2023-online-commercial-settlement-enforcement-india"
                        className="text-[#DC2626] font-semibold underline underline-offset-2"
                      >
                        Section 27 &amp; Section 30 of the Mediation Act, 2023
                      </Link>
                      . If the debtor bounces an agreed tranche, you move straight to Execution Court to freeze bank accounts.
                    </p>
                    <p className="text-xs font-semibold text-emerald-900">
                      Zero court fee wasted &bull; Immediate execution leverage on instalment default.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-red-200 bg-red-50/50 p-5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#DC2626] text-white mb-2.5">
                      Outcome B &bull; Client Ghosts / Fails (Form-3)
                    </span>
                    <h3 className="text-base font-black text-slate-900 mb-2">
                      Non-Starter Report Unlocks Fast-Track Summary Suit
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mb-3">
                      If the client ignores both Form-2 notices or walks out without paying, DLSA hands you a <strong>Form-3 Non-Starter Report</strong> (or failure report). Attach it to your plaint and file an{" "}
                      <Link
                        href="/law/order-37-summary-suit-money-recovery"
                        className="text-[#DC2626] font-semibold underline underline-offset-2"
                      >
                        Order XXXVII Summary Suit
                      </Link>{" "}
                      in the Commercial Court (backed by signed contracts, GST invoices, and certified digital records). In a summary suit, the defendant has just 10 days to enter appearance and cannot defend unless the court grants leave.
                    </p>
                    <p className="text-xs font-semibold text-[#DC2626]">
                      Zero mediator fee on Non-Starter &bull; Limitation clock stayed during DLSA period.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 7: Why Sending a Legal Notice Before DLSA Saves Months */}
              <section
                id="heading-notice-first"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white font-bold flex items-center justify-center text-xs shrink-0">
                    7
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                    Why Sending a Legal Notice Before DLSA Saves Months
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                  <p>
                    Although Section 12A does not legally require sending a private legal notice before filing Form-1 at DLSA, jumping straight into DLSA without an advocate demand notice is a common mistake for small businesses. Here is why experienced commercial recovery advocates always serve a <strong>15-day tri-channel legal notice</strong> first:
                  </p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 list-disc pl-5">
                    <li>
                      <strong>Settles cash-flow stalls before formal proceedings:</strong> Many corporate accounts-payable teams ignore polite founder emails for 90 days, then release payment within 10 days once an enrolled advocate&apos;s notice lands on the directors&apos; WhatsApp, official email, and Speed Post RPAD.
                    </li>
                    <li>
                      <strong>Exposes bogus quality excuses early:</strong> If a buyer tries to invent a belated defect or scope-creep defense, their written reply (or total silence) locks their position before you enter DLSA mediation or Commercial Court.
                    </li>
                    <li>
                      <strong>Builds court-ready electronic evidence:</strong> Pair your invoices, delivery challans, GST filings, and notice delivery receipts with a compliant{" "}
                      <Link
                        href="/law/bsa-section-63-electronic-evidence-certificate-tally-erp-whatsapp-b2b"
                        className="text-[#DC2626] font-semibold underline underline-offset-2"
                      >
                        BSA 2023 Section 63 Electronic Evidence Certificate
                      </Link>{" "}
                      so your Form-1 dossier and future summary suit withstand technical objections.
                    </li>
                    <li>
                      <strong>Ready-to-adapt demand structure:</strong> Udyam-registered suppliers can also review our{" "}
                      <Link
                        href="/templates/msme-delayed-payment-demand-notice"
                        className="text-[#DC2626] font-semibold underline underline-offset-2"
                      >
                        MSME Delayed Payment Demand Notice format
                      </Link>{" "}
                      to see how invoice tables and statutory interest clauses are framed before escalation.
                    </li>
                  </ul>
                </div>
              </section>

              {/* Dual-Track Action Desk CTA */}
              <section id="heading-action-desk" className="scroll-mt-28">
                <PreInstitutionMediationCTA />
              </section>

              {/* Section 8: FAQs */}
              <section
                id="heading-faqs"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white font-bold flex items-center justify-center text-xs shrink-0">
                    8
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                    Common Questions Small Businesses Ask About Section 12A
                  </h2>
                </div>

                <div className="space-y-3">
                  {FAQS.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-xl border border-slate-200 bg-slate-50/60 open:bg-white open:border-red-200 transition-colors"
                    >
                      <summary className="flex items-center justify-between gap-3 px-4 sm:px-5 py-4 cursor-pointer list-none font-bold text-xs sm:text-sm md:text-base text-slate-900">
                        <span>{faq.question}</span>
                        <span
                          aria-hidden="true"
                          className="shrink-0 w-6 h-6 rounded-full bg-slate-200 group-open:bg-[#DC2626] group-open:text-white text-slate-700 flex items-center justify-center text-sm font-black transition-colors"
                        >
                          +
                        </span>
                      </summary>
                      <div className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>

              {/* Section 9: Verified Statutory Authorities & Official Links */}
              <section
                id="heading-sources"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#404447] text-white font-bold flex items-center justify-center text-xs shrink-0">
                    9
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                    Verified Statutes, Supreme Court Rulings &amp; Official Links
                  </h2>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {PRIMARY_SOURCES.map((source) => (
                    <li key={source.title} className="flex items-start gap-2.5">
                      <span className="text-[#DC2626] font-bold mt-0.5">&bull;</span>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-slate-800 hover:text-[#DC2626] underline underline-offset-2 font-medium"
                      >
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 pt-4 border-t border-slate-100 text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                  <strong>Legal Disclaimer:</strong> This plain-language guide explains Section 12A of the Commercial Courts Act, 2015, the PIMS Rules, 2018, and Supreme Court precedents for general informational awareness of Indian SMEs, traders, and freelancers. State DLSA filing portals and High Court practice directions vary by jurisdiction; consult an enrolled commercial advocate before instituting suit or urgent interim relief applications.
                </p>
              </section>
            </div>
          </div>
        </main>

        {/* Contextual Footer Cross-Links */}
        <RelatedRecoveryGuides />
      </div>
    </>
  );
}
