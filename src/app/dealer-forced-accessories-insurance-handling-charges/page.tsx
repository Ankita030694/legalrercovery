import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedRecoveryGuides from "@/components/RelatedRecoveryGuides";
import { SITE_URL, formatAltText } from "@/lib/site";
import DealerChargesTableOfContents from "./DealerChargesTableOfContents";
import DealerChargesScenarioTabs from "./DealerChargesScenarioTabs";
import DealerChargesNoticeCTA from "./DealerChargesNoticeCTA";

export const revalidate = 86400;

const PAGE_URL = "/dealer-forced-accessories-insurance-handling-charges";
const PAGE_H1 = "Forced Accessories, Insurance or 'Handling Charges' at the Dealership";
const META_TITLE = "Car Dealer Forcing Accessories or Handling Charges?";
const META_DESCRIPTION =
  "Dealer insisting on accessories, in-house insurance or handling charges? What's illegal, how to refuse and how to get a refund.";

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

const ROUTE_COMPARISON = [
  {
    route: "1. Refuse in Writing at Dealership",
    stage: "Booking / Pre-Invoicing",
    cost: "₹0 (Email & WhatsApp)",
    time: "1–5 days",
    proof:
      "Booking receipt, proforma invoice, outside IRDAI quote, and email/WhatsApp asking to drop add-ons.",
    outcome:
      "Fastest pre-delivery fix when CC'd to OEM Customer Care. Most dealers drop kits or match insurance once refusal is on record.",
  },
  {
    route: "2. Legal Notice to Dealer + OEM",
    stage: "Allotment Blocked or Refund",
    cost: "₹999 (Advocate notice + Email, WhatsApp & RPAD)",
    time: "7–15 days",
    proof:
      "Booking docket, proforma vs tax invoice, Parivahan RTO receipt, refusal chats, and payment UTRs.",
    outcome:
      "High pre-litigation compliance. Copying the OEM grievance head triggers dealer audits, fee removal, or direct refund.",
  },
  {
    route: "3. Consumer Commission (e-Jagriti)",
    stage: "Unresolved / Coerced Payment",
    cost: "₹0 court fee up to ₹5 lakh (CPA 2019 rules)",
    time: "4–12 months",
    proof:
      "All billing records, Legal Notice + Speed Post proof, and BSA 2023 s.63 electronic evidence certificate.",
    outcome:
      "Binding order refunding excess charges with 6%–12% interest, harassment compensation, and legal costs.",
  },
  {
    route: "4. Transport Dept. / IRDAI Complaint",
    stage: "Parallel Regulatory Track",
    cost: "₹0 (Online portals)",
    time: "15–60 days",
    proof:
      "Invoice showing handling/RTO excess (State Transport Dept.) or refusal of outside insurer (IRDAI Bima Bharosa).",
    outcome:
      "Triggers show-cause scrutiny against the dealer's Trade Certificate or MISP license; best paired with a Legal Notice.",
  },
];

const PROFORMA_AUDIT_ROWS = [
  {
    item: "Ex-Showroom Price",
    quoted: "₹12,50,000",
    legal: "₹12,50,000",
    status: "Mandatory",
    note: "OEM price; already includes factory freight, dealer margin, yard handling & PDI.",
  },
  {
    item: "TCS (1% > ₹10 Lakh)",
    quoted: "₹12,500",
    legal: "₹12,500",
    status: "Mandatory",
    note: "Statutory tax credited to your PAN in Form 26AS.",
  },
  {
    item: "RTO Tax, Reg. & HSRP",
    quoted: "₹1,42,000",
    legal: "₹1,33,500",
    status: "Verify on Parivahan",
    note: "₹8,500 silent padding inside 'RTO'—demand official Parivahan receipts.",
  },
  {
    item: "Handling / Logistics Fee",
    quoted: "₹15,000",
    legal: "₹0",
    status: "Illegal",
    note: "Unauthorized surcharge above ex-showroom price; violates CPA s.2(47).",
  },
  {
    item: "Dealer In-House Insurance",
    quoted: "₹56,000",
    legal: "₹34,000",
    status: "Optional / Compare",
    note: "₹22,000 markup over an identical direct IRDAI zero-dep policy.",
  },
  {
    item: "Mandatory Accessories Kit",
    quoted: "₹28,000",
    legal: "₹0",
    status: "Optional Only",
    note: "Tie-in bundling violates CPA s.2(41) & s.2(47); keep only items you want.",
  },
  {
    item: "FASTag (NPCI / Bank)",
    quoted: "₹1,200",
    legal: "₹500",
    status: "Actuals Only",
    note: "Pay only standard bank issuance and refundable wallet balance.",
  },
];

const EVIDENCE_ITEMS = [
  {
    title: "1. Booking Receipt & Order Booking Form",
    detail:
      "Proves your booking date, variant, and that accessories or dealer insurance were not mandatory terms at booking.",
  },
  {
    title: "2. Original Itemized Proforma Invoice",
    detail:
      "Save the quotation showing 'Handling Charges', 'Logistics', 'Yard/PDI Fee', 'Mandatory Accessories', or inflated RTO figures before revision.",
  },
  {
    title: "3. Chats & Emails Asking to Drop Add-Ons",
    detail:
      "Export WhatsApp chats (with phone number visible) and emails where you asked to remove add-ons, outside insurance blocks, or handling fees.",
  },
  {
    title: "4. Parallel Outside Insurance Quote",
    detail:
      "Keep a PDF quote from an IRDAI-licensed insurer for identical IDV and add-ons (Zero Dep, RTI, Engine Protect) to prove the exact markup.",
  },
  {
    title: "5. Tax Invoice vs. Parivahan RTO Receipt",
    detail:
      "Compare the dealer's 'RTO / Registration' collection against the official Parivahan government receipt to expose hidden RTO padding.",
  },
  {
    title: "6. Payment Proofs & UTRs",
    detail:
      "Bank transfers, UPI/NEFT UTRs, card slips, or loan disbursal memos proving total payment plus any separate accessory/handling receipts.",
  },
  {
    title: "7. OEM Grievance Ticket",
    detail:
      "Retain the car, bike, or EV maker's customer-care ticket number and email trail so the OEM cannot deny notice of dealer misconduct.",
  },
  {
    title: "8. BSA 2023 s.63 Electronic Integrity",
    detail:
      "Keep unedited screenshots, raw email headers, and original files on your primary device for a valid Section 63 BSA certificate on e-Jagriti.",
  },
];

const FAQS = [
  {
    question: "Are car or bike dealer handling charges illegal in India?",
    answer:
      "Yes. Charging arbitrary 'handling', 'logistics', 'yard', or 'incidental' fees above ex-showroom price and actual RTO receipts is an unfair trade practice under CPA 2019 Section 2(47). Several state transport departments (including Delhi) have barred handling fees; check your state transport department's circular and verify exact statutory tax on Parivahan.",
  },
  {
    question: "Can a dealer force me to buy accessories to deliver my vehicle?",
    answer:
      "No. Conditioning delivery or allotment priority on buying accessories, coatings, or extended warranties is an illegal tie-in under CPA 2019 Section 2(41) (restrictive trade practice) and Section 2(47) (unfair trade practice), while unilateral forced-bundle clauses are voidable under Section 2(46).",
  },
  {
    question: "Is it mandatory to buy motor insurance from the dealership?",
    answer:
      "No. Under IRDAI motor insurance and MISP rules, you are free to buy third-party and own-damage cover from any IRDAI-licensed insurer. Dealers cannot charge an 'outside insurance NOC fee' or block cashless repairs solely because you bought outside.",
  },
  {
    question: "Will outside insurance void my car or EV manufacturer warranty?",
    answer:
      "No. Manufacturer warranty covers factory defects subject to scheduled servicing and has zero link to where you buy motor insurance. Threatening warranty loss to push dealer insurance is a deceptive trade practice under CPA 2019 Section 2(47).",
  },
  {
    question: "What if the dealer threatens to cancel my booking or delay allotment?",
    answer:
      "Move off phone calls immediately. Email the dealer GM (CCing OEM Customer Care) citing your Booking ID, confirming readiness to pay ex-showroom plus actual RTO/TCS, and asking them to confirm in writing if allotment is conditioned on add-ons. Most dealers back down once OEM compliance is copied.",
  },
  {
    question: "I already paid handling charges or forced add-ons—can I get a refund?",
    answer:
      "Yes. Paying under delivery pressure does not legalize an unauthorized fee. With your tax invoice, Parivahan receipt, and refusal chats, serve a 15-day Advocate Legal Notice to both dealer and OEM, then file on e-Jagriti within 2 years (CPA s.69) if unpaid.",
  },
  {
    question: "What is the court fee to file a consumer complaint against a car dealer?",
    answer:
      "Before the District Commission on e-Jagriti, the filing fee is ₹0 for consideration paid up to ₹5 lakh, ₹200 for ₹5L–₹10L, ₹400 for ₹10L–₹20L, and ₹1,000 for ₹20L–₹50L. Use our jurisdiction calculator to confirm your exact Commission tier and fee.",
  },
];

const PRIMARY_SOURCES = [
  {
    title: "Consumer Protection Act, 2019 — Sections 2(41) Restrictive Trade Practice, 2(46) Unfair Contract, 2(47) Unfair Trade Practice & Sections 34–39 (India Code)",
    url: "https://www.indiacode.nic.in/handle/123456789/15256",
  },
  {
    title: "Motor Vehicles Act, 1988 & Central Motor Vehicles Rules, 1989 — Vehicle Registration & Dealer Trade Certificate Norms (India Code)",
    url: "https://www.indiacode.nic.in/handle/123456789/1798",
  },
  {
    title: "Ministry of Road Transport & Highways (MoRTH) — Parivahan Sewa Portal (Verify Exact State Road Tax & Vahan Registration Receipts)",
    url: "https://parivahan.gov.in/",
  },
  {
    title: "Insurance Regulatory and Development Authority of India (IRDAI) — Policyholder Rights & MISP Motor Insurance Framework",
    url: "https://irdai.gov.in/",
  },
  {
    title: "IRDAI Bima Bharosa — Integrated Grievance Management System for Forced Motor Insurance & MISP Complaints",
    url: "https://bimabharosa.irdai.gov.in/",
  },
  {
    title: "e-Jagriti Consumer Disputes Redressal Portal — File Online District Commission Complaints Against Dealerships",
    url: "https://e-jagriti.gov.in/",
  },
  {
    title: "National Consumer Helpline (NCH 1915 / INGRAM) — Pre-Litigation Consumer Grievance Portal",
    url: "https://consumerhelpline.gov.in/",
  },
  {
    title: "Bharatiya Sakshya Adhiniyam, 2023 — Section 63 Admissibility of Electronic Records (WhatsApp Chats, PDF Proformas & Emails)",
    url: "https://www.indiacode.nic.in/handle/123456789/21735",
  },
];

// TODO(reviewer): src/data/reviewers.ts is absent in this repository; verify reviewer entity schema before enabling separate reviewer JSON-LD.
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
    name: "Anuj Anand Malik",
    url: `${SITE_URL}/authors/anuj-anand-malik`,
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
    name: "Dealer Handling Charges, Forced Accessories & Motor Insurance Rights in India",
  },
  citation: PRIMARY_SOURCES.map((s) => s.url),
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
      name: "Car & Vehicle Dealer Disputes",
      item: `${SITE_URL}/legal-notice-to-car-dealer-delayed-delivery-defective-vehicle`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Forced Accessories, Insurance & Handling Charges",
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

export default function DealerForcedAccessoriesHandlingChargesPage() {
  const breadcrumbItems = [
    {
      label: "Car & Vehicle Dealer Disputes",
      href: "/legal-notice-to-car-dealer-delayed-delivery-defective-vehicle",
    },
    {
      label: "Forced Accessories & Handling Charges",
      href: PAGE_URL,
    },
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
              <span>Cars, Two-Wheelers &amp; EVs</span>
              <span>&bull;</span>
              <span>CPA 2019 s.2(41) / s.2(46) / s.2(47) &amp; IRDAI Rules</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-white leading-tight mb-4 sm:mb-6 break-words">
              {PAGE_H1}
            </h1>

            {/* 40–60 Word Executive Statutory Summary + Parent Hub Link in First 100 Words */}
            <div className="bg-slate-800/90 border-l-4 border-[#DC2626] p-4 sm:p-5 rounded-r-xl shadow-lg mb-6 sm:mb-8 text-slate-100 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
              <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-red-400 font-bold mb-1.5">
                Statutory Summary &mdash; Buyer Rights
              </span>
              Forcing optional accessories, in-house motor insurance, or arbitrary &ldquo;handling / logistics&rdquo; fees as a condition of vehicle delivery is illegal under the Consumer Protection Act, 2019 (unfair &amp; restrictive trade practices) and IRDAI free-choice rules. As part of our{" "}
              <Link
                href="/legal-notice-to-car-dealer-delayed-delivery-defective-vehicle"
                className="text-red-300 underline decoration-red-400/70 underline-offset-2 hover:text-white font-semibold"
              >
                car dealer legal notice &amp; vehicle dispute hub
              </Link>
              , this guide compares all four routes to refuse illegal charges or recover a full refund.
            </div>

            {/* 4-Card Key Metrics Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div>
                <p className="text-lg sm:text-2xl font-black text-emerald-400">₹0 Mandatory</p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                  Accessories &amp; handling add-ons above ex-showroom price
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-2xl font-black text-slate-100">100% Free Choice</p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                  Buy motor insurance from any IRDAI-licensed insurer
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-2xl font-black text-amber-400">7–15 Days</p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                  Cure window in a formal Dealer + OEM Legal Notice
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-2xl font-black text-red-400">2-Year Limit</p>
                <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                  Statutory filing window on e-Jagriti (CPA s.69)
                </p>
              </div>
            </div>

            {/* Author / Review Byline */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] sm:text-xs text-slate-400">
              <span>
                Reviewed by <strong className="text-slate-200">Anuj Anand Malik</strong>, Advocate &amp; Founder, AMA Legal Solutions
              </span>
              <span>&bull;</span>
              <span>Updated: December 2026</span>
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16">
          <div className="mb-4 sm:mb-6">
            <Breadcrumbs items={breadcrumbItems} />
          </div>

          <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start w-full min-w-0">
            {/* Sticky Left Sidebar TOC */}
            <DealerChargesTableOfContents />

            {/* Editorial Column */}
            <article className="flex-1 w-full min-w-0 space-y-10 sm:space-y-12">
              {/* SECTION 1: Legality Breakdown */}
              <section
                id="heading-legality"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    1
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Why Dealer Handling Charges and Forced Add-Ons Are Illegal
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                  Across India, new car, two-wheeler, and EV buyers routinely face last-minute billing pressure before delivery. After waiting months for allotment, the showroom sends a proforma invoice padded with &ldquo;mandatory&rdquo; accessories, marked-up in-house motor insurance, and ₹8,000–₹25,000 labelled as &ldquo;handling&rdquo;, &ldquo;logistics&rdquo;, &ldquo;yard&rdquo;, or &ldquo;PDI&rdquo; charges.
                </p>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  You are legally required to pay only four heads: (1) the OEM&apos;s published <strong>ex-showroom price</strong>, (2) <strong>actual statutory RTO road tax, registration fee, and HSRP</strong> verified on Parivahan, (3) <strong>1% TCS</strong> on cars above ₹10 lakh ex-showroom, and (4) <strong>motor insurance</strong> from any IRDAI-licensed insurer (plus FASTag on four-wheelers). Every other dealership add-on is optional.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                      CPA 2019: s.2(47), s.2(46) &amp; s.2(41)
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Deceptive add-on claims constitute an <strong>unfair trade practice under Section 2(47)</strong>. Forcing a buyer to purchase accessories or dealer insurance as a precondition to vehicle allotment is a classic tie-in <strong>restrictive trade practice (Section 2(41))</strong>, and fine-print clauses imposing unilateral non-optional fees are voidable as <strong>unfair contracts under Section 2(46)</strong>.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                      IRDAI Free-Choice &amp; MISP Rules
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Under IRDAI Policyholder Protection regulations and Motor Insurance Service Provider (MISP) guidelines, dealerships acting as MISPs are strictly barred from coercing buyers into in-house policies, charging &ldquo;outside insurance NOC fees&rdquo;, or refusing cashless repairs or warranty because you bought a cheaper policy elsewhere.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                      State Transport Circulars on Handling Fees
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Ex-showroom price already covers factory dispatch, yard logistics, and pre-delivery inspection. Courts and several state transport departments (such as Delhi&apos;s Transport Department following Delhi High Court directions) have barred &ldquo;handling charges&rdquo;. Because enforcement notices vary by state, always <strong>check your state transport department&apos;s circular</strong> and match RTO fees against Parivahan receipts.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-900 leading-relaxed">
                  <strong>Watch out for disguised labels:</strong> Dealerships that stopped printing &ldquo;Handling Charges&rdquo; openly now hide the exact same ₹10,000–₹20,000 markup inside &ldquo;RTO Service / Registration Facilitation Charges&rdquo;, &ldquo;Depot / Yard Charges&rdquo;, &ldquo;Essential Safety Kit&rdquo;, or &ldquo;Documentation &amp; Fastag Processing&rdquo;. Always demand a statutory breakup separating government Parivahan fees from dealer charges.
                </div>
              </section>

              {/* SECTION 2: G4 Core 4-Route Comparison Matrix */}
              <section
                id="heading-comparison-matrix"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    4-Route Comparison: Refuse, Legal Notice, Consumer Court or RTO/IRDAI
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  The right legal route depends on whether your vehicle is still awaiting invoicing or you already paid under pressure to get the keys. Compare cost, turnaround time, proof needed, and likely outcome across all four options before acting:
                </p>

                <div className="overflow-x-auto -mx-2 px-2">
                  <table className="w-full min-w-[700px] border-collapse text-left text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200">
                    <thead>
                      <tr className="bg-slate-900 text-white">
                        <th className="p-3.5 font-bold w-[22%]">Route &amp; Best Stage</th>
                        <th className="p-3.5 font-bold w-[16%]">Cost</th>
                        <th className="p-3.5 font-bold w-[14%]">Time</th>
                        <th className="p-3.5 font-bold w-[24%]">Proof Needed</th>
                        <th className="p-3.5 font-bold w-[24%]">Likely Outcome</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {ROUTE_COMPARISON.map((row, idx) => (
                        <tr
                          key={row.route}
                          className={idx === 1 ? "bg-red-50/40" : "hover:bg-slate-50/70"}
                        >
                          <td className="p-3.5 align-top">
                            <p className="font-extrabold text-slate-900">{row.route}</p>
                            <span className="inline-block mt-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide bg-slate-100 text-slate-600">
                              {row.stage}
                            </span>
                          </td>
                          <td className="p-3.5 align-top font-semibold text-slate-800">{row.cost}</td>
                          <td className="p-3.5 align-top font-semibold text-slate-800">{row.time}</td>
                          <td className="p-3.5 align-top text-slate-700 leading-relaxed">
                            {row.proof}
                          </td>
                          <td className="p-3.5 align-top text-slate-700 leading-relaxed">
                            {row.outcome}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed">
                  <strong>Practical takeaway:</strong> Never jump straight to Consumer Court without first building a paper trail. Start with Route 1 (written refusal copied to OEM), escalate immediately to Route 2 (Advocate Legal Notice to both Dealer and OEM) if the showroom stalls delivery or refuses a refund, and pair Route 4 (State Transport Dept. / IRDAI Bima Bharosa) for regulatory heat while preparing Route 3 on e-Jagriti.
                </p>
              </section>

              {/* SECTION 3: Visual SVG Escalation Flowchart */}
              <section
                id="heading-escalation-flow"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    3
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    How to Escalate Against Dealership Overcharging Step by Step
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                  Sales executives rely on verbal pressure (&ldquo;Sir, everyone pays it&rdquo;) because verbal promises vanish during an OEM audit or Consumer Commission hearing. Move every negotiation onto email and WhatsApp using this four-stage escalation rail:
                </p>

                {/* Desktop SVG Flowchart */}
                <div className="hidden md:block w-full overflow-x-auto pb-2">
                  <svg
                    width="860"
                    height="200"
                    viewBox="0 0 860 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Four-stage legal escalation flowchart against dealership forced accessories, insurance and handling charges"
                    className="w-full h-auto"
                  >
                    {/* Step 1 */}
                    <rect x="8" y="20" width="190" height="156" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                    <rect x="8" y="20" width="190" height="34" rx="14" fill="#0F172A" />
                    <text x="22" y="41" fill="#FFFFFF" fontSize="11" fontWeight="700">STAGE 1 · DAY 1</text>
                    <text x="22" y="76" fill="#0F172A" fontSize="13" fontWeight="800">Audit Proforma &amp;</text>
                    <text x="22" y="93" fill="#0F172A" fontSize="13" fontWeight="800">Refuse in Writing</text>
                    <text x="22" y="116" fill="#475569" fontSize="10.5">Email dealer GM + OEM:</text>
                    <text x="22" y="132" fill="#475569" fontSize="10.5">Drop accessories, handling</text>
                    <text x="22" y="148" fill="#475569" fontSize="10.5">&amp; share outside IRDAI quote.</text>

                    {/* Arrow 1 */}
                    <path d="M202 98H222M222 98L216 92M222 98L216 104" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

                    {/* Step 2 */}
                    <rect x="226" y="20" width="190" height="156" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                    <rect x="226" y="20" width="190" height="34" rx="14" fill="#1E293B" />
                    <text x="240" y="41" fill="#FFFFFF" fontSize="11" fontWeight="700">STAGE 2 · DAY 2–5</text>
                    <text x="240" y="76" fill="#0F172A" fontSize="13" fontWeight="800">OEM Ticket + RTO /</text>
                    <text x="240" y="93" fill="#0F172A" fontSize="13" fontWeight="800">IRDAI Escalation</text>
                    <text x="240" y="116" fill="#475569" fontSize="10.5">Log OEM grievance ticket,</text>
                    <text x="240" y="132" fill="#475569" fontSize="10.5">NCH 1915 docket, Bima</text>
                    <text x="240" y="148" fill="#475569" fontSize="10.5">Bharosa &amp; State RTO desk.</text>

                    {/* Arrow 2 */}
                    <path d="M420 98H440M440 98L434 92M440 98L434 104" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

                    {/* Step 3 */}
                    <rect x="444" y="20" width="190" height="156" rx="14" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
                    <rect x="444" y="20" width="190" height="34" rx="14" fill="#DC2626" />
                    <text x="458" y="41" fill="#FFFFFF" fontSize="11" fontWeight="700">STAGE 3 · DAY 6–15</text>
                    <text x="458" y="76" fill="#0F172A" fontSize="13" fontWeight="800">Advocate Legal</text>
                    <text x="458" y="93" fill="#0F172A" fontSize="13" fontWeight="800">Notice (Dealer+OEM)</text>
                    <text x="458" y="116" fill="#334155" fontSize="10.5">15-day statutory demand</text>
                    <text x="458" y="132" fill="#334155" fontSize="10.5">citing CPA s.2(41)/(46)/(47)</text>
                    <text x="458" y="148" fill="#334155" fontSize="10.5">via Email, WhatsApp &amp; RPAD.</text>

                    {/* Arrow 3 */}
                    <path d="M638 98H658M658 98L652 92M658 98L652 104" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

                    {/* Step 4 */}
                    <rect x="662" y="20" width="190" height="156" rx="14" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
                    <rect x="662" y="20" width="190" height="34" rx="14" fill="#047857" />
                    <text x="676" y="41" fill="#FFFFFF" fontSize="11" fontWeight="700">STAGE 4 · IF IGNORED</text>
                    <text x="676" y="76" fill="#0F172A" fontSize="13" fontWeight="800">e-Jagriti Consumer</text>
                    <text x="676" y="93" fill="#0F172A" fontSize="13" fontWeight="800">Commission Claim</text>
                    <text x="676" y="116" fill="#334155" fontSize="10.5">Refund of excess charges,</text>
                    <text x="676" y="132" fill="#334155" fontSize="10.5">9%–12% interest, mental</text>
                    <text x="676" y="148" fill="#334155" fontSize="10.5">harassment &amp; legal costs.</text>
                  </svg>
                </div>

                {/* Mobile Stacked Cards */}
                <div className="grid grid-cols-1 gap-3 md:hidden">
                  {[
                    {
                      step: "Stage 1 · Day 1",
                      title: "Audit Proforma & Refuse in Writing",
                      desc: "Email the dealership GM (CCing OEM) to drop handling charges, remove unwanted accessories, and release chassis/engine details for your chosen IRDAI insurer.",
                    },
                    {
                      step: "Stage 2 · Day 2–5",
                      title: "OEM Grievance + Transport Dept. / IRDAI Ticket",
                      desc: "File an official ticket with the car/bike/EV maker, lodge an NCH 1915 docket, and escalate MISP coercion on IRDAI Bima Bharosa or handling fees with your State Transport Department.",
                    },
                    {
                      step: "Stage 3 · Day 6–15",
                      title: "Advocate Legal Notice to Dealer & OEM",
                      desc: "Serve a formal 15-day demand notice via Email, WhatsApp, and Speed Post RPAD citing CPA 2019 s.2(41), s.2(46), s.2(47) and IRDAI rules to compel fee removal or immediate refund.",
                    },
                    {
                      step: "Stage 4 · If Unresolved",
                      title: "District Consumer Commission on e-Jagriti",
                      desc: "File online under CPA 2019 s.35 seeking refund of all illegal surcharges, interest, compensation for harassment, and litigation costs.",
                    },
                  ].map((card) => (
                    <div
                      key={card.step}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                    >
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#DC2626]">
                        {card.step}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 mt-0.5 mb-1">{card.title}</h3>
                      <p className="text-xs text-slate-700 leading-relaxed">{card.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <DealerChargesNoticeCTA variant="inline" />
                </div>
              </section>

              {/* SECTION 4: Interactive 4-Scenario Playbook */}
              <section
                id="heading-scenarios"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    4
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Forced Accessories, In-House Insurance &amp; Handling Fees Decoded
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  Select the exact overcharging tactic your showroom is using to see the legal rebuttal, typical rupee savings, and ready-to-send email/WhatsApp refusal script:
                </p>

                <DealerChargesScenarioTabs />
              </section>

              {/* SECTION 5: Worked Proforma Invoice Audit */}
              <section
                id="heading-worked-audit"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    5
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Line-by-Line Proforma Invoice Audit: Spotting Hidden Overcharges
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  Before transferring your down payment or signing your bank&apos;s loan disbursement letter, audit every single line of the dealer&apos;s quotation. Here is an illustrative breakdown of a mid-size ₹12.50 Lakh SUV proforma invoice showing how ₹74,200 in inflated or illegal charges gets stripped down before invoicing:
                </p>

                <div className="overflow-x-auto -mx-2 px-2">
                  <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm rounded-xl overflow-hidden border border-slate-200">
                    <thead>
                      <tr className="bg-slate-900 text-white">
                        <th className="p-3 font-bold">Proforma Line Item</th>
                        <th className="p-3 font-bold">Dealer Quote</th>
                        <th className="p-3 font-bold">Lawful Payable</th>
                        <th className="p-3 font-bold">Status</th>
                        <th className="p-3 font-bold">Legal Verification Check</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {PROFORMA_AUDIT_ROWS.map((row) => (
                        <tr key={row.item} className="hover:bg-slate-50">
                          <td className="p-3 font-bold text-slate-900">{row.item}</td>
                          <td className="p-3 font-mono text-slate-700">{row.quoted}</td>
                          <td className="p-3 font-mono font-bold text-emerald-700">{row.legal}</td>
                          <td className="p-3">
                            <span
                              className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                row.status === "Illegal"
                                  ? "bg-red-100 text-[#DC2626]"
                                  : row.status === "Mandatory"
                                  ? "bg-slate-100 text-slate-700"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                          <td className="p-3 text-slate-600 leading-relaxed">{row.note}</td>
                        </tr>
                      ))}
                      <tr className="bg-emerald-50 font-extrabold text-slate-900">
                        <td className="p-3.5">Total On-Road Outflow</td>
                        <td className="p-3.5 font-mono text-[#DC2626]">₹15,04,700</td>
                        <td className="p-3.5 font-mono text-emerald-700">₹14,30,500</td>
                        <td className="p-3.5 text-emerald-800">₹74,200 Saved</td>
                        <td className="p-3.5 text-xs font-semibold text-emerald-900">
                          Exact same vehicle, warranty &amp; coverage—zero illegal padding.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed">
                  <strong>Two-wheeler &amp; EV buyers:</strong> The exact same tactic operates at ₹1.10 Lakh–₹1.80 Lakh on-road bikes and electric scooters, where dealers bundle ₹4,500–₹9,000 in &ldquo;RTO/handling&rdquo; fees, ₹3,000–₹7,000 mandatory guard/helmet/charger add-ons, or inflated insurance. If the showroom refuses delivery or stalls your cancellation refund on a scooter or motorcycle, see our dedicated{" "}
                  <Link
                    href="/bike-scooter-booking-refund-legal-notice"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    bike and EV scooter booking refund guide
                  </Link>
                  .
                </p>
              </section>

              {/* SECTION 6: Post-Delivery Refund & Pre-Delivery Refusal Nuances */}
              <section
                id="heading-post-delivery-refund"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    6
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Already Paid Under Pressure? How to Claim a Post-Delivery Refund
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                  Even if you paid under delivery pressure or before a price hike, you hold a statutory refund claim for up to <strong>2 years from payment/delivery</strong> under CPA 2019 Section 69:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-sm font-extrabold text-slate-900 mb-2">
                      1. Audit Final Invoice vs. Parivahan Receipt
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Download your official road-tax and registration receipt from <strong>Parivahan Sewa</strong> and subtract it from the dealer&apos;s collected &ldquo;RTO&rdquo; figure. Any unreceipted surplus or standalone &ldquo;handling/logistics&rdquo; charge is directly recoverable.
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <h3 className="text-sm font-extrabold text-slate-900 mb-2">
                      2. Unconsented Accessories &amp; Insurance Mis-Selling
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      Attach WhatsApp/email objections or unconsented accessory invoices to your Legal Notice. For coerced dealer insurance, file a parallel complaint on <strong>IRDAI Bima Bharosa</strong> citing the dealer&apos;s MISP registration.
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  If the dealership is simultaneously delaying your vehicle handover to wear you down into accepting add-ons, dispatch our{" "}
                  <Link
                    href="/templates/car-delivery-delay-complaint-letter"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    car delivery delay complaint letter
                  </Link>{" "}
                  immediately. And never authorize RTO registration before completing a physical inspection—learn your stockyard inspection rights in our{" "}
                  <Link
                    href="/refuse-new-car-delivery-pdi-defects"
                    className="text-[#DC2626] font-semibold hover:underline"
                  >
                    new car PDI refusal guide
                  </Link>
                  .
                </p>
              </section>

              {/* SECTION 7: Evidence Checklist */}
              <section
                id="heading-evidence-checklist"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    7
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Evidence Checklist Before Sending a Legal Notice to the Dealer
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  Consumer Commissions and OEM compliance teams decide overcharging disputes on documentary proof, not verbal recollection. Assemble these eight records before instructing an advocate or filing on e-Jagriti:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {EVIDENCE_ITEMS.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 flex flex-col"
                    >
                      <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Flagship Primary CTA */}
              <DealerChargesNoticeCTA variant="primary" />

              {/* SECTION 8: Related Vehicle & Consumer Guides (All Spec Links + Sibling Spokes) */}
              <section
                id="heading-related-links"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    8
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Related Car, Two-Wheeler &amp; EV Buyer Recovery Guides
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                  Explore our complete vehicle dispute cluster, statutory templates, and Consumer Commission calculators to handle delivery delays, PDI defects, lemon vehicles, or formal e-Jagriti filings:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    {
                      href: "/legal-notice-to-car-dealer-delayed-delivery-defective-vehicle",
                      tag: "Parent Hub",
                      title: "Legal Notice to Car Dealer for Delayed Delivery or Defective Vehicle",
                      desc: "Complete hub for dealership disputes, booking cancellations, delivery delays, and OEM escalation.",
                    },
                    {
                      href: "/templates/car-delivery-delay-complaint-letter",
                      tag: "Free Template",
                      title: "Car Delivery Delay Complaint Letter Format",
                      desc: "Copy-paste written complaint letter to dealer & OEM demanding firm delivery or 100% advance refund.",
                    },
                    {
                      href: "/refuse-new-car-delivery-pdi-defects",
                      tag: "PDI Rights",
                      title: "Can You Refuse New Car Delivery for PDI Defects?",
                      desc: "Stockyard inspection rights under Sale of Goods Act s.41 before RTO registration or sign-off.",
                    },
                    {
                      href: "/bike-scooter-booking-refund-legal-notice",
                      tag: "2W & EV",
                      title: "Bike or EV Scooter Booking Refund Not Received?",
                      desc: "Enforce full booking refund when two-wheeler or EV dealers stall cancellation payouts.",
                    },
                    {
                      href: "/manufacturing-defect-car-replacement-refund-lemon-law",
                      tag: "Lemon Law",
                      title: "Defective Car Replacement or Refund (Lemon Law India)",
                      desc: "Force replacement or full invoice refund for repeated workshop failures under CPA 2019 Chapter VI.",
                    },
                    {
                      href: "/used-car-platform-refund-dispute",
                      tag: "Used Cars",
                      title: "Used Car Platform Refund Dispute (Hidden Defects & Odometer)",
                      desc: "Recover refunds for undisclosed accident damage or meter tampering from pre-owned dealers.",
                    },
                    {
                      href: "/how-to-file-consumer-complaint-india",
                      tag: "e-Jagriti Guide",
                      title: "How to File a Consumer Complaint Online in India",
                      desc: "Step-by-step e-Jagriti filing guide for District Consumer Commissions with document checklists.",
                    },
                    {
                      href: "/tools/consumer-commission-fee-jurisdiction-calculator",
                      tag: "Interactive Tool",
                      title: "Consumer Commission Fee & Jurisdiction Calculator",
                      desc: "Instantly check District vs. State Commission jurisdiction and exact statutory filing fee.",
                    },
                  ].map((card) => (
                    <Link
                      key={card.href}
                      href={card.href}
                      className="group rounded-xl border border-slate-200 hover:border-[#DC2626] bg-slate-50/60 hover:bg-white p-4 transition-all"
                    >
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700 group-hover:bg-red-50 group-hover:text-[#DC2626] mb-2">
                        {card.tag}
                      </span>
                      <p className="text-sm font-bold text-slate-900 group-hover:text-[#DC2626] transition-colors leading-snug mb-1">
                        {card.title} &rarr;
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
                    </Link>
                  ))}
                </div>
              </section>

              {/* SECTION 9: FAQs */}
              <section
                id="heading-faqs"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-black flex items-center justify-center shrink-0">
                    9
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Frequently Asked Questions on Dealer Overcharging &amp; Forced Add-Ons
                  </h2>
                </div>

                <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                  {FAQS.map((faq) => (
                    <details key={faq.question} className="group bg-white open:bg-slate-50/70">
                      <summary className="flex items-center justify-between gap-4 p-4 sm:p-5 cursor-pointer list-none font-bold text-sm sm:text-base text-slate-900 hover:text-[#DC2626] transition-colors">
                        <span>{faq.question}</span>
                        <span className="text-slate-400 group-open:rotate-45 transition-transform text-xl leading-none shrink-0">
                          +
                        </span>
                      </summary>
                      <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </section>

              {/* SECTION 10: Primary Statutory Sources */}
              <section
                id="heading-sources"
                className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-7 h-7 rounded-full bg-[#404447] text-white text-xs font-black flex items-center justify-center shrink-0">
                    10
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Primary Statutory Citations &amp; Official Portals
                  </h2>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                  {PRIMARY_SOURCES.map((source) => (
                    <li key={source.url} className="flex items-start gap-2.5">
                      <span className="text-[#DC2626] font-bold mt-0.5">&bull;</span>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        className="text-slate-800 hover:text-[#DC2626] underline decoration-slate-300 underline-offset-2 transition-colors"
                      >
                        {source.title}
                      </a>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 pt-4 border-t border-slate-100 text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                  <strong>Disclaimer:</strong> This guide provides general legal information on Indian consumer, insurance, and transport rules for educational awareness and does not constitute formal legal advice or create an advocate-client relationship. Because state transport department circulars on dealer handling fees vary across states, verify your local RTO / State Transport Department circular alongside official Parivahan fee receipts before initiating proceedings.
                </p>
              </section>
            </article>
          </div>
        </main>

        {/* Footer Related Guides */}
        <RelatedRecoveryGuides currentPath={PAGE_URL} cluster="consumer" />
      </div>
    </>
  );
}
