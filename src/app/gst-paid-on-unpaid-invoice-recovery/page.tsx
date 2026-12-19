import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedRecoveryGuides from "@/components/RelatedRecoveryGuides";
import { SITE_URL, formatAltText } from "@/lib/site";
import GstUnpaidInvoiceTOC from "./GstUnpaidInvoiceTOC";
import GstUnpaidInvoiceScenarioTabs from "./GstUnpaidInvoiceScenarioTabs";
import GstUnpaidInvoiceCTA from "./GstUnpaidInvoiceCTA";

export const revalidate = 86400;

const PAGE_URL = "/gst-paid-on-unpaid-invoice-recovery";
const CANONICAL_URL = `${SITE_URL}${PAGE_URL}`;
const PAGE_TITLE = "Paid GST on an Invoice the Client Never Paid? What Now";
const PAGE_DESCRIPTION =
  "Paid GST on invoices the client never settled? Recovery options, credit notes, bad-debt rules and the demand notice to send.";
const H1_TEXT = "GST Paid, Invoice Unpaid: Recovering Both the Dues and the Tax";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "gst paid on unpaid invoice",
    "gst on unpaid invoice",
    "bad debt gst refund india",
    "client not paid but gst paid",
    "gst credit note unpaid invoice",
    "cgst section 34 credit note bad debt",
    "section 16(2) 180 days itc reversal",
    "msme unpaid invoice gst recovery",
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: CANONICAL_URL,
    type: "article",
    siteName: "LegalRecovery.in",
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/blog_money_recovery.png`,
        width: 1200,
        height: 630,
        alt: formatAltText(PAGE_TITLE),
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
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
    route: "Legal Demand Notice (Include GST Component)",
    routeTag: "Fastest First Strike",
    tagClass: "bg-red-50 text-[#DC2626] border-red-200",
    cost: "₹999 – ₹3,500 (Advocate drafted + Email & WhatsApp, Speed Post optional)",
    time: "7 – 21 days (15-day statutory cure window)",
    gstRecoverable:
      "Yes — 100% of Principal + deposited GST + accrued interest demanded directly from buyer",
    proofNeeded:
      "GST tax invoice (IRN if applicable), GSTR-1/3B filing proof, PO/email scope, delivery challan/e-Way bill or acceptance email",
  },
  {
    route: "MSME Samadhaan / MSME ODR",
    routeTag: "Udyam Micro & Small",
    tagClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    cost: "₹0 portal filing fee (nominal state MSEFC / ODR administrative fee only; no ad-valorem court fee)",
    time: "90 days statutory target under s.18(5); typically 4 – 12 months in practice",
    gstRecoverable:
      "Yes — Full gross invoice value (Principal + GST) + 3x RBI Bank Rate monthly compound interest u/s 16",
    proofNeeded:
      "Udyam Registration (Micro/Small predating supply), GST tax invoice, PO/agreement, delivery/completion proof & unpaid ledger",
  },
  {
    route: "Order XXXVII Summary Suit (Commercial / Civil Court)",
    routeTag: "Non-MSME / Medium / Traders",
    tagClass: "bg-slate-100 text-slate-800 border-slate-300",
    cost: "State ad-valorem court fee (typically 1%–7.5%, capped in select states) + advocate fees",
    time: "6 – 18 months (after mandatory s.12A mediation if claim >= ₹3 Lakh)",
    gstRecoverable:
      "Yes — Decreed for entire liquidated invoice sum (Principal + GST) + pendente lite interest & legal costs",
    proofNeeded:
      "Written contract/signed PO, tax invoice terms, signed PoD/e-Way/buyer GSTR-2B ITC trail, BSA 2023 s.63 certificate",
  },
  {
    route: "Credit-Note / Bad-Debt Write-Off",
    routeTag: "Last Resort / High Audit Risk",
    tagClass: "bg-amber-50 text-amber-800 border-amber-200",
    cost: "₹0 litigation fee — BUT permanent 70%–100% cash loss on invoice & out-of-pocket GST",
    time: "Immediate in books (GST s.34 credit note strictly barred after 30 Nov of next FY)",
    gstRecoverable:
      "NO for bad debt — India has NO bad-debt GST refund; s.34 credit notes apply ONLY to returns/deficiency/overbilling",
    proofNeeded:
      "For Income Tax s.36(1)(vii) write-off: irrecoverable ledger write-off entry. For s.34 GST credit note: actual return/deficiency proof + buyer ITC reversal",
  },
];

const PRIMARY_SOURCES = [
  {
    title: "Central Goods and Services Tax (CGST) Act, 2017 — Sections 12, 13, 16(2) Second Proviso & Section 34 (India Code)",
    url: "https://www.indiacode.nic.in/handle/123456789/15689",
  },
  {
    title: "CGST Rules, 2017 — Rule 37 (Reversal of Input Tax Credit in Case of Non-Payment of Consideration Within 180 Days)",
    url: "https://cbic-gst.gov.in/rules.html",
  },
  {
    title: "Micro, Small and Medium Enterprises Development (MSMED) Act, 2006 — Sections 15, 16, 18, 19 & 23 (India Code)",
    url: "https://www.indiacode.nic.in/handle/123456789/2013",
  },
  {
    title: "Limitation Act, 1963 — Articles 14, 15, 55 & Section 18 (Effect of Written Acknowledgment of Debt)",
    url: "https://www.indiacode.nic.in/handle/123456789/1565",
  },
  {
    title: "Code of Civil Procedure, 1908 — Order XXXVII (Summary Procedure on Written Contracts & Invoices)",
    url: "https://www.indiacode.nic.in/handle/123456789/2191",
  },
  {
    title: "Bharatiya Sakshya Adhiniyam (BSA), 2023 — Section 63 (Admissibility of Electronic GST, ERP & Dispatch Records)",
    url: "https://www.indiacode.nic.in/handle/123456789/21735",
  },
  {
    title: "Income-tax Act, 1961 — Section 36(1)(vii) (Bad Debts) & Section 43B(h) (Payments to Micro and Small Enterprises)",
    url: "https://www.indiacode.nic.in/handle/123456789/2435",
  },
];

const FAQS = [
  {
    question: "Can I claim a GST refund from the government if my client never pays my invoice?",
    answer:
      "No. Unlike the UK VAT or Singapore GST regimes, India's CGST Act, 2017 contains NO general bad-debt GST refund or tax-relief provision. Because GST is levied on an accrual 'time of supply' basis under Sections 12 and 13 (invoice issuance or supply completion, whichever is earlier), output GST deposited via GSTR-3B cannot be reclaimed from the government merely because the customer defaults. Your only lawful path to recover that out-of-pocket tax is to recover the full tax-inclusive invoice value from the buyer via a legal demand notice, MSME Samadhaan/ODR, or an Order XXXVII summary suit.",
  },
  {
    question: "Can I issue a GST credit note under Section 34 to cancel the GST on an unpaid invoice?",
    answer:
      "No — not for pure non-payment or bad debt. Under Section 34(1) of the CGST Act, a supplier may issue a GST credit note strictly in enumerated situations: (1) taxable value or tax charged exceeded what was payable, (2) goods supplied are actually returned by the recipient, or (3) goods or services supplied are found to be deficient. Furthermore, a GST credit note must be declared by 30 November following the end of the financial year (or before the annual return, whichever is earlier). Issuing a fake Section 34 credit note solely because a client defaulted exposes you to a Section 73/74A tax demand, 18% interest, and penalty during GST audit.",
  },
  {
    question: "What happens to the buyer's Input Tax Credit (ITC) if they do not pay me within 180 days?",
    answer:
      "Under the Second Proviso to Section 16(2) of the CGST Act read with Rule 37 of the CGST Rules, if the recipient fails to pay the supplier the value of supply along with the tax payable within 180 days from the date of invoice, the buyer MUST reverse the proportionate ITC availed in GSTR-3B and pay 18% p.a. interest under Section 50 from the date of availment/utilization until reversal. Highlighting this mandatory 180-day reversal risk in an advocate legal notice addressed to the buyer's CFO and tax team creates massive compliance pressure to clear your invoice.",
  },
  {
    question: "Should my legal demand notice include the GST amount I already paid?",
    answer:
      "Yes, always demand the gross tax-inclusive invoice value (Base Value + CGST/SGST or IGST) plus statutory or contractual interest. Under Indian commercial law and the MSMED Act, GST charged on a valid tax invoice forms an integral part of the agreed contractual consideration payable by the buyer. Itemize the taxable value, GST rate/amount, GSTR-1/IRN particulars, and applicable interest separately inside the demand notice so the claim stays completely liquidated for Order XXXVII CPC or MSME ODR proceedings.",
  },
  {
    question: "Does MSMED Act Section 16 compound interest apply to the GST portion of an unpaid invoice?",
    answer:
      "Yes. Section 15 and Section 16 of the MSMED Act, 2006 mandate compound interest at three times the RBI Bank Rate (compounded with monthly rests) on the 'amount due' for goods supplied or services rendered. Because the buyer is legally obligated to pay the full tax-inclusive invoice amount to the supplier, MSEFC councils and courts compute Section 16 interest on the unpaid gross invoice balance (principal plus GST) from the appointed day (15 days without written agreement, or max 45 days with agreement).",
  },
  {
    question: "If I write off the unpaid invoice as a bad debt, do I get any income-tax benefit on the GST component?",
    answer:
      "Only a partial income-tax shield — never a 100% GST recovery. Under Section 36(1)(vii) of the Income-tax Act, 1961, a business writing off an irrecoverable trade receivable as a bad debt in its books can claim an income-tax deduction on the written-off balance (which can include irrecoverable GST where accounted appropriately as part of trade debt / business loss under Section 28/37). However, at a ~25.17% corporate tax rate, a ₹1,80,000 GST write-off saves only ~₹45,300 in income tax — leaving you with an irreversible ~₹1,34,700 tax cash loss plus ~₹7.5 Lakh lost principal.",
  },
  {
    question: "How is this different from recovering blocked ITC when my vendor didn't file GSTR-3B?",
    answer:
      "This guide addresses the seller-side crisis: you supplied goods/services, filed GSTR-1/3B, and deposited output GST out of your own pocket while your customer never paid your bill. By contrast, if you are a buyer who already paid 100% invoice + GST to a vendor who pocketed the tax and failed to file GSTR-3B (triggering a DRC-01 demand on you under Section 16(2)(c)), follow our dedicated buyer-side Vendor GST Non-Filing & Blocked ITC Recovery Guide instead.",
  },
];

const ARTICLE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: H1_TEXT,
  description: PAGE_DESCRIPTION,
  image: `${SITE_URL}/blog_money_recovery.png`,
  datePublished: "2026-12-04T10:30:00+05:30",
  dateModified: "2026-12-04T11:20:00+05:30",
  mainEntityOfPage: CANONICAL_URL,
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
    name: "Seller-Side Recovery of Unpaid GST Invoices, CGST Section 34 Credit Notes & Section 16(2) 180-Day ITC Reversal",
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
      name: "Business Recovery",
      item: `${SITE_URL}/recovery/unpaid-invoices`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "GST Paid on Unpaid Invoice",
      item: CANONICAL_URL,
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

export default function GstPaidOnUnpaidInvoiceRecoveryPage() {
  const breadcrumbItems = [
    { label: "Business Recovery", href: "/recovery/unpaid-invoices" },
    { label: "GST Paid on Unpaid Invoice", href: PAGE_URL },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-[#DC2626] selection:text-white">
      {/* Structured Data Schemas (Article + BreadcrumbList + FAQPage) */}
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

      {/* Dark Gradient Hero */}
      <section className="w-full bg-gradient-to-b from-[#111827] via-[#1F2937] to-[#111827] text-white pt-32 pb-12 sm:pt-36 sm:pb-16 md:pt-40 px-4 sm:px-6 md:px-12 border-b border-slate-800 overflow-hidden">
        <div className="max-w-5xl mx-auto w-full">
          <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider text-red-400 bg-red-950/60 border border-red-800/60 mb-4 sm:mb-5">
            <span>Seller-Side B2B GST &amp; Receivables Guide</span>
            <span>&bull;</span>
            <span>CGST s.34 &amp; s.16(2)</span>
            <span>&bull;</span>
            <span>MSMED s.15&ndash;16</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-white leading-tight mb-4 sm:mb-6 break-words">
            {H1_TEXT}
          </h1>

          {/* 40-60 Word Executive Statutory Summary Box + Parent Hub Link in First 250 Words */}
          <div className="bg-slate-800/90 border-l-4 border-[#DC2626] p-4 sm:p-5 rounded-r-xl shadow-lg mb-6 sm:mb-8 text-slate-100 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
            <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-red-400 font-bold mb-1.5">
              Executive Statutory Summary
            </span>
            India&apos;s CGST Act has <strong>no general bad-debt GST refund</strong>, and CGST Section 34 bars issuing credit notes solely for non-payment. To recover both base dues and out-of-pocket GST, follow our{" "}
            <Link href="/recovery/unpaid-invoices" className="text-red-300 underline hover:text-white font-bold">
              business unpaid invoice recovery hub
            </Link>{" "}
            and serve an advocate demand notice including GST, invoking the buyer&apos;s 180-day ITC reversal duty under Section 16(2) and MSMED Section 16 interest.
          </div>

          {/* Hero 4-Card Key Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div className="p-2">
              <p className="text-lg sm:text-2xl font-black text-red-400">₹0 Refund</p>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                No bad-debt GST refund mechanism under CGST Act, 2017
              </p>
            </div>
            <div className="p-2">
              <p className="text-lg sm:text-2xl font-black text-amber-400">180 Days</p>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                Buyer must reverse ITC + 18% interest u/s 16(2) &amp; Rule 37
              </p>
            </div>
            <div className="p-2">
              <p className="text-lg sm:text-2xl font-black text-slate-100">30 Nov Cap</p>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                s.34 credit note limit (strictly returns/deficiency only)
              </p>
            </div>
            <div className="p-2">
              <p className="text-lg sm:text-2xl font-black text-emerald-400">3&times; RBI Rate</p>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                MSMED s.16 monthly compound interest on Principal + GST
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Shell */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16">
        <div className="mb-6">
          <Breadcrumbs items={breadcrumbItems} />
        </div>

        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start w-full min-w-0">
          {/* Left Sticky Sidebar TOC */}
          <GstUnpaidInvoiceTOC />

          {/* Main Content Column */}
          <div className="flex-1 w-full min-w-0 space-y-10 sm:space-y-12">
            {/* Section 1: No Bad-Debt GST Refund Reality */}
            <section
              id="no-bad-debt-refund"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-black shrink-0">
                  01
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  Why India Has No Bad-Debt GST Refund for Unpaid Invoices
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed">
                <p>
                  For Indian MSME suppliers, freelance consultants, digital agencies, and B2B distributors, an unpaid invoice hurts twice. Under Sections 12 and 13 of the <strong>Central Goods and Services Tax (CGST) Act, 2017</strong>, output GST is triggered on an accrual <em>time of supply</em> basis — the moment you issue a tax invoice or complete delivery — regardless of whether your customer pays you on Day 30 or disappears forever. To keep your GSTIN compliant and avoid 18% late-payment interest under Section 50, you file GSTR-1 and remit that 18% GST from your own working capital via GSTR-3B by the 20th of the following month.
                </p>

                <div className="rounded-xl bg-red-50 border border-red-200 p-4 sm:p-5">
                  <p className="text-xs font-black uppercase tracking-wider text-[#DC2626] mb-1.5">
                    Critical Statutory Clarification (Do Not Fall for Bad-Debt Refund Myths)
                  </p>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed">
                    Unlike the United Kingdom&apos;s VAT Bad Debt Relief or Singapore&apos;s GST bad-debt relief rules, <strong>there is no bad debt GST refund in India</strong> under the CGST Act, 2017. When a client has not paid but GST is already paid through GSTR-3B, Section 54 lists exhaustive refund categories (zero-rated exports, inverted duty structure, excess cash ledger balance, or erroneous double deposit) — unpaid B2B receivables are <strong>not</strong> eligible for a departmental refund.
                  </p>
                </div>

                <p>
                  That single statutory reality reshapes your entire recovery playbook. Waiting passively in the hope that your chartered accountant can &ldquo;reverse the GST at year-end&rdquo; guarantees a permanent cash loss. Instead, your only lawful way to recover both the taxable value and the out-of-pocket GST you already deposited is to <strong>enforce collection of the full tax-inclusive invoice directly against the defaulting client</strong> — using the buyer&apos;s own GST and income-tax exposure as commercial leverage.
                </p>

                <div className="rounded-xl bg-slate-100 border border-slate-200 p-4 text-xs sm:text-sm text-slate-700">
                  <strong className="text-slate-900">Buyer vs. Seller Angle Check:</strong> This guide is strictly for <strong>sellers/suppliers</strong> who already deposited output GST while the buyer defaulted. If you are a <strong>buyer</strong> who paid 100% invoice + GST to a defaulting vendor who never filed GSTR-3B (blocking your ITC), read our{" "}
                  <Link
                    href="/gst-input-tax-credit-blocked-supplier-non-filing-gstr-3b-recovery"
                    className="text-[#DC2626] font-bold underline hover:text-[#B91C1C]"
                  >
                    Supplier Non-Filing &amp; Blocked GST ITC Recovery Guide
                  </Link>{" "}
                  or compute buyer-side indemnity with the{" "}
                  <Link
                    href="/tools/blocked-gst-itc-vendor-default-interest-calculator"
                    className="text-[#DC2626] font-bold underline hover:text-[#B91C1C]"
                  >
                    Blocked GST ITC Interest Calculator
                  </Link>
                  .
                </div>
              </div>
            </section>

            {/* Section 2: G4 Primary Comparison Matrix */}
            <section
              id="comparison-matrix"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-black shrink-0">
                  02
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  4-Route Recovery Matrix: Notice vs MSME vs Order 37 vs Write-Off
                </h2>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed mb-5">
                Before choosing between sending an advocate demand notice, filing on MSME Samadhaan/ODR, instituting a Commercial Court summary suit, or accepting an accounting write-off, evaluate all four seller-side routes across cost, turnaround time, GST recoverability, and evidentiary burden:
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse min-w-[740px]">
                  <thead>
                    <tr className="bg-slate-900 text-white text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-bold">Recovery Route</th>
                      <th className="py-3.5 px-4 font-bold">Estimated Cost</th>
                      <th className="py-3.5 px-4 font-bold">Typical Timeline</th>
                      <th className="py-3.5 px-4 font-bold">GST Recoverable?</th>
                      <th className="py-3.5 px-4 font-bold">Proof Needed</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                    {ROUTE_COMPARISON.map((row, idx) => (
                      <tr
                        key={row.route}
                        className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                      >
                        <td className="py-4 px-4 align-top font-bold text-slate-900 w-[22%]">
                          <span className="block mb-1.5">{row.route}</span>
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold border ${row.tagClass}`}
                          >
                            {row.routeTag}
                          </span>
                        </td>
                        <td className="py-4 px-4 align-top text-slate-700 w-[18%]">{row.cost}</td>
                        <td className="py-4 px-4 align-top text-slate-700 w-[16%]">{row.time}</td>
                        <td className="py-4 px-4 align-top font-medium text-slate-800 w-[22%]">
                          {row.gstRecoverable}
                        </td>
                        <td className="py-4 px-4 align-top text-slate-700 w-[22%]">{row.proofNeeded}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <Link
                  href="/msme-delayed-payment-recovery-samadhan-vs-legal-notice"
                  className="p-3.5 rounded-xl bg-slate-50 hover:bg-red-50/60 border border-slate-200 hover:border-red-200 transition-colors flex items-center justify-between gap-2"
                >
                  <span>
                    <strong className="block text-slate-900">MSME Samadhaan vs Legal Notice</strong>
                    <span className="text-slate-600">Deep dive on when a pre-filing advocate notice settles faster than MSEFC.</span>
                  </span>
                  <span className="text-[#DC2626] font-bold shrink-0">&rarr;</span>
                </Link>
                <Link
                  href="/legal-notice-charges"
                  className="p-3.5 rounded-xl bg-slate-50 hover:bg-red-50/60 border border-slate-200 hover:border-red-200 transition-colors flex items-center justify-between gap-2"
                >
                  <span>
                    <strong className="block text-slate-900">Legal Notice Charges Breakdown</strong>
                    <span className="text-slate-600">Compare transparent ₹999 advocate notices against ad-valorem court fee slabs.</span>
                  </span>
                  <span className="text-[#DC2626] font-bold shrink-0">&rarr;</span>
                </Link>
              </div>
            </section>

            {/* Section 3: Decision Tree Flowchart (SVG + Mobile Cards) */}
            <section
              id="decision-flow"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-black shrink-0">
                  03
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  Seller Decision Flow: Mapping Your Fastest GST Recovery Track
                </h2>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed mb-6">
                Use this four-step statutory decision path to avoid unlawful credit notes and route your unpaid tax-paid invoice into the highest-leverage recovery track:
              </p>

              {/* Desktop SVG Decision Diagram */}
              <div className="hidden md:block rounded-2xl bg-slate-900 p-6 border border-slate-800 overflow-x-auto">
                <svg
                  viewBox="0 0 860 310"
                  width="860"
                  height="310"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Seller-side GST unpaid invoice recovery decision flowchart"
                >
                  <defs>
                    <marker id="arrowRed" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                      <path d="M0,0 L8,4 L0,8 Z" fill="#DC2626" />
                    </marker>
                    <marker id="arrowSlate" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                      <path d="M0,0 L8,4 L0,8 Z" fill="#94A3B8" />
                    </marker>
                  </defs>

                  {/* Node 1: Start */}
                  <rect x="20" y="110" width="180" height="86" rx="12" fill="#1E293B" stroke="#DC2626" strokeWidth="2" />
                  <text x="110" y="138" textAnchor="middle" fill="#F87171" fontSize="11" fontWeight="700">STAGE 1 • OUTPUT TAX PAID</text>
                  <text x="110" y="158" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">GSTR-3B Remitted,</text>
                  <text x="110" y="176" textAnchor="middle" fill="#CBD5E1" fontSize="12">Invoice Unpaid</text>

                  {/* Arrow 1 -> 2 */}
                  <line x1="200" y1="153" x2="248" y2="153" stroke="#DC2626" strokeWidth="2" markerEnd="url(#arrowRed)" />

                  {/* Node 2: Gate */}
                  <rect x="255" y="102" width="190" height="102" rx="12" fill="#0F172A" stroke="#F59E0B" strokeWidth="2" />
                  <text x="350" y="128" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">STAGE 2 • CGST s.34 CHECK</text>
                  <text x="350" y="148" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">Goods Returned or</text>
                  <text x="350" y="165" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">Supply Deficient?</text>
                  <text x="350" y="186" textAnchor="middle" fill="#94A3B8" fontSize="10">(Before 30 Nov of Next FY)</text>

                  {/* Branch YES -> Top Right */}
                  <path d="M350 102 L350 48 L495 48" fill="none" stroke="#94A3B8" strokeWidth="2" markerEnd="url(#arrowSlate)" />
                  <text x="415" y="40" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">YES (Documented)</text>
                  <rect x="502" y="14" width="335" height="68" rx="12" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
                  <text x="670" y="38" textAnchor="middle" fill="#FBBF24" fontSize="11" fontWeight="700">VALID CGST s.34 CREDIT NOTE</text>
                  <text x="670" y="57" textAnchor="middle" fill="#E2E8F0" fontSize="11">Adjust output GST in GSTR-1 + verify buyer ITC reversal</text>
                  <text x="670" y="72" textAnchor="middle" fill="#94A3B8" fontSize="10">(Never valid for pure payment default / bad debt)</text>

                  {/* Branch NO -> Middle Right (Demand Notice) */}
                  <line x1="445" y1="153" x2="495" y2="153" stroke="#DC2626" strokeWidth="2" markerEnd="url(#arrowRed)" />
                  <text x="470" y="143" textAnchor="middle" fill="#F87171" fontSize="11" fontWeight="700">NO</text>

                  <rect x="502" y="108" width="335" height="90" rx="12" fill="#7F1D1D" stroke="#DC2626" strokeWidth="2" />
                  <text x="670" y="132" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">STAGE 3 • PRIMARY ACTION (PURE DEFAULT)</text>
                  <text x="670" y="152" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">Advocate Demand Notice (Principal + GST)</text>
                  <text x="670" y="170" textAnchor="middle" fill="#FEE2E2" fontSize="11">Invoke CGST s.16(2) 180-Day ITC Reversal + s.43B(h)</text>
                  <text x="670" y="186" textAnchor="middle" fill="#FECACA" fontSize="10">Served via Email + WhatsApp + Speed Post RPAD</text>

                  {/* Arrow Stage 3 -> Stage 4 Escalation */}
                  <line x1="670" y1="198" x2="670" y2="226" stroke="#DC2626" strokeWidth="2" markerEnd="url(#arrowRed)" />

                  {/* Stage 4: Dual Forum Escalation */}
                  <rect x="502" y="232" width="160" height="64" rx="10" fill="#064E3B" stroke="#10B981" strokeWidth="1.5" />
                  <text x="582" y="255" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="800">MSME MICRO / SMALL</text>
                  <text x="582" y="272" textAnchor="middle" fill="#FFFFFF" fontSize="11">MSME ODR / MSEFC</text>
                  <text x="582" y="286" textAnchor="middle" fill="#A7F3D0" fontSize="10">3&times; RBI Interest on Gross Bill</text>

                  <rect x="677" y="232" width="160" height="64" rx="10" fill="#1E293B" stroke="#64748B" strokeWidth="1.5" />
                  <text x="757" y="255" textAnchor="middle" fill="#CBD5E1" fontSize="11" fontWeight="800">NON-MSME / MEDIUM</text>
                  <text x="757" y="272" textAnchor="middle" fill="#FFFFFF" fontSize="11">s.12A + Order XXXVII</text>
                  <text x="757" y="286" textAnchor="middle" fill="#94A3B8" fontSize="10">Summary Decree + Costs</text>
                </svg>
              </div>

              {/* Mobile Stacked Flow Cards */}
              <div className="md:hidden space-y-3">
                <div className="rounded-xl bg-slate-900 text-white p-4 border-l-4 border-[#DC2626]">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-400">Step 1 &bull; Output GST Deposited</span>
                  <p className="text-sm font-bold mt-0.5">Invoice Unpaid After GSTR-3B Remittance</p>
                  <p className="text-xs text-slate-300 mt-1">Accept upfront that CGST provides no bad-debt refund; verify delivery &amp; GSTR-1/3B filings.</p>
                </div>
                <div className="rounded-xl bg-amber-50 p-4 border border-amber-200">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">Step 2 &bull; CGST s.34 Filter</span>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">Was Stock Returned or Supply Deficient Before 30 Nov?</p>
                  <p className="text-xs text-slate-700 mt-1">Only if genuinely returned/deficient before 30 Nov can you issue an s.34 GST credit note. Pure default must go to recovery.</p>
                </div>
                <div className="rounded-xl bg-red-50 p-4 border border-red-200">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626]">Step 3 &bull; First Legal Strike</span>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">Advocate Demand Notice (Principal + GST)</p>
                  <p className="text-xs text-slate-700 mt-1">Demand gross invoice sum + highlight buyer&apos;s 180-day ITC reversal duty u/s 16(2) &amp; Rule 37.</p>
                </div>
                <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-200">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">Step 4 &bull; Statutory Escalation</span>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">MSME Samadhaan/ODR or Order XXXVII Suit</p>
                  <p className="text-xs text-slate-700 mt-1">Udyam Micro/Small units claim 3&times; RBI compound interest via MSEFC/ODR; Medium &amp; non-MSME units file Order XXXVII CPC.</p>
                </div>
              </div>
            </section>

            {/* Inline CTA */}
            <GstUnpaidInvoiceCTA variant="inline" />

            {/* Section 4: CGST Section 34 Credit Notes */}
            <section
              id="section-34-credit-notes"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-black shrink-0">
                  04
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  CGST Section 34 Credit Notes: Legal Limits and Misuse Risks
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed">
                <p>
                  The single most dangerous accounting mistake made by Indian businesses chasing <strong>GST on an unpaid invoice</strong> is issuing a <strong>GST credit note on an unpaid invoice under Section 34(1)</strong> just to recoup the 18% output tax from next month&apos;s GSTR-3B. Section 34(1) permits a GST credit note strictly in closed statutory contingencies:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4">
                    <h3 className="text-sm font-black text-emerald-900 mb-2">
                      Permissible Section 34 GST Credit Notes
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-800 list-disc pl-4">
                      <li>Taxable value or GST rate charged in the original invoice exceeds the actual payable value.</li>
                      <li>Goods supplied are physically returned by the buyer (backed by sales-return challan / e-Way bill).</li>
                      <li>Goods or services supplied are genuinely found to be deficient and formally reduced in value.</li>
                      <li>Pre-agreed post-supply trade discount satisfying Section 15(3)(b) with matching buyer ITC reversal.</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-red-50/70 border border-red-200 p-4">
                    <h3 className="text-sm font-black text-[#DC2626] mb-2">
                      Prohibited Uses (Audit &amp; Penalty Traps)
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-800 list-disc pl-4">
                      <li>Client accepted delivery/service cleanly but simply refuses or cannot pay (bad debt).</li>
                      <li>Issuing a credit note after <strong>30 November</strong> following the end of the financial year of supply (Section 34(2) hard bar).</li>
                      <li>Reducing output GST when the recipient has NOT reversed the corresponding ITC (proviso to Section 34(2)).</li>
                      <li>Unilateral credit notes created solely to reduce cash outflow without buyer acknowledgment.</li>
                    </ul>
                  </div>
                </div>

                <p>
                  <strong>Commercial vs. GST Credit Note Distinction:</strong> If you later agree to a partial settlement discount (for example, settling a ₹11.80 Lakh overdue dispute for ₹9.50 Lakh full-and-final after the November 30 statutory window has closed), you may issue a <em>financial/commercial credit note</em> (without GST impact) solely to close the customer ledger in your books. It does not reduce your output GST paid to the government — which is precisely why any settlement calculation must factor in the non-refundable GST you already absorbed.
                </p>
              </div>
            </section>

            {/* Section 5: The 180-Day Weapon (CGST s.16(2) Proviso & Rule 37) */}
            <section
              id="buyer-180-day-itc"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-black shrink-0">
                  05
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  The 180-Day Weapon: Buyer ITC Reversal Under Section 16(2)
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed">
                <p>
                  While GST law denies sellers a bad-debt tax refund, it arms you with an extraordinary statutory weapon against every registered B2B buyer: the <strong>Second Proviso to Section 16(2) of the CGST Act, 2017 read with Rule 37 of the CGST Rules</strong>.
                </p>

                <div className="rounded-xl bg-slate-900 text-white p-5 border border-slate-800">
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400 mb-2">
                    How the 180-Day Rule Turns the Tables on Defaulting Corporate Buyers
                  </p>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    If a buyer fails to pay the supplier the <strong>value of supply plus GST</strong> within <strong>180 days from the date of invoice</strong>, the buyer becomes legally bound to reverse the Input Tax Credit availed on that invoice in GSTR-3B — and pay <strong>18% p.a. statutory interest under Section 50</strong>. In proportion to any partial payment, the unpaid portion&apos;s ITC must still be reversed. Only after the buyer actually pays you can they re-avail that credit under Rule 37(4).
                  </p>
                </div>

                <h3 className="text-base sm:text-lg font-black text-slate-900 pt-2">
                  Three Compounding Tax &amp; Evidentiary Levers to Cite in Your Demand Notice
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                    <span className="inline-block px-2 py-0.5 rounded bg-red-100 text-[#DC2626] text-[10px] font-black uppercase mb-2">
                      Lever 01 &bull; CGST s.16(2) + Rule 37
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 mb-1">
                      180-Day ITC Reversal + 18% Interest
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Defaulting corporate buyers routinely keep your ITC in GSTR-3B without reversing it at Day 181 — exposing their CFO to DRC-01 audit demands, 18% interest, and statutory auditor qualifications in GSTR-9C.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                    <span className="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-black uppercase mb-2">
                      Lever 02 &bull; CGST s.16(2)(b) Estoppel
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 mb-1">
                      ITC Availment Proves Delivery
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Under Section 16(2)(b), a buyer cannot lawfully claim ITC without actually receiving the goods or services. Once the buyer accepts your invoice in GSTR-2B/IMS and offsets ITC, sham &ldquo;goods/work not received&rdquo; excuses collapse in court.
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                    <span className="inline-block px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase mb-2">
                      Lever 03 &bull; MSMED s.16 + IT s.43B(h)
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 mb-1">
                      45-Day Cap &amp; Corporate Tax Disallowance
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      If you hold Micro or Small Udyam registration, overdue invoices trigger 3&times; RBI compound interest (non-deductible u/s 23) and 100% expense disallowance under{" "}
                      <Link href="/law/section-43bh-msme-payment-rule" className="text-[#DC2626] underline font-semibold">
                        Section 43B(h)
                      </Link>{" "}
                      across March 31.
                    </p>
                  </div>
                </div>

                <p>
                  Keep track of statutory updates as well: review our breakdown of the{" "}
                  <Link href="/law/msmed-amendment-act-2026" className="text-[#DC2626] font-bold underline hover:text-[#B91C1C]">
                    MSMED Amendment Act 2026
                  </Link>{" "}
                  and the{" "}
                  <Link href="/msme-odr-portal-delayed-payment-guide" className="text-[#DC2626] font-bold underline hover:text-[#B91C1C]">
                    MSME ODR Portal Delayed Payment Guide
                  </Link>{" "}
                  to align your pre-litigation demand notice with current online conciliation and arbitration protocols.
                </p>
              </div>
            </section>

            {/* Section 6: Interactive 4-Scenario Playbook Tabs */}
            <section
              id="scenario-playbooks"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-black shrink-0">
                  06
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  4 Seller-Side GST Recovery Scenarios (Interactive Playbook)
                </h2>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed mb-5">
                Select the scenario that matches your invoice age, Udyam status, and financial year cut-off to inspect the exact statutory posture and 4-step action rail:
              </p>

              <GstUnpaidInvoiceScenarioTabs />
            </section>

            {/* Section 7: Worked Financial Recovery Ledger */}
            <section
              id="worked-ledger"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-black shrink-0">
                  07
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  Worked Recovery Ledger: ₹10L Invoice + ₹1.8L Out-of-Pocket GST
                </h2>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed mb-5">
                Suppose an Udyam Small B2B supplier or agency delivers services on <strong>1 April 2026</strong> against a <strong>₹10,00,000</strong> base invoice + <strong>18% GST (₹1,80,000)</strong> = <strong>₹11,80,000 gross</strong>, with a 30-day written credit term (due 1 May 2026). The supplier deposits ₹1,80,000 GST in GSTR-3B on 20 May 2026, and the client defaults for 12 months:
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {/* Bad Debt Write-Off Math */}
                <div className="rounded-2xl bg-red-50/70 border border-red-200 p-5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#DC2626] text-[10px] font-black uppercase tracking-wider mb-3">
                    Outcome A &bull; Accounting Write-Off (s.36(1)(vii))
                  </span>
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <div className="flex justify-between border-b border-red-200/70 pb-2">
                      <span className="text-slate-700">Uncollected Taxable Principal</span>
                      <span className="font-bold text-slate-900">− ₹10,00,000</span>
                    </div>
                    <div className="flex justify-between border-b border-red-200/70 pb-2">
                      <span className="text-slate-700">Output GST Paid Out-of-Pocket (No Refund)</span>
                      <span className="font-bold text-[#DC2626]">− ₹1,80,000</span>
                    </div>
                    <div className="flex justify-between border-b border-red-200/70 pb-2">
                      <span className="text-slate-700">Income-Tax Shield (~25.17% Corporate Rate)</span>
                      <span className="font-bold text-emerald-700">+ ₹2,97,006</span>
                    </div>
                    <div className="flex justify-between pt-1 text-sm sm:text-base font-black">
                      <span className="text-slate-900">Permanent Net Cash Loss</span>
                      <span className="text-[#DC2626]">− ₹8,82,994</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-3 leading-relaxed">
                    Even after claiming a bad-debt income-tax deduction under Section 36(1)(vii), you permanently lose ~74.8% of the gross invoice plus working-capital financing costs.
                  </p>
                </div>

                {/* Active Recovery Math */}
                <div className="rounded-2xl bg-slate-900 text-white border border-slate-800 p-5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-black uppercase tracking-wider mb-3">
                    Outcome B &bull; Demand Notice + MSMED s.16 Recovery
                  </span>
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <div className="flex justify-between border-b border-slate-700 pb-2">
                      <span className="text-slate-300">Principal Invoice Base Recovered</span>
                      <span className="font-bold text-white">₹10,00,000</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-700 pb-2">
                      <span className="text-slate-300">Deposited 18% GST Recovered From Buyer</span>
                      <span className="font-bold text-emerald-400">₹1,80,000</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-700 pb-2">
                      <span className="text-slate-300">MSMED s.16 Interest (12m @ 20.25% p.a. Monthly*)</span>
                      <span className="font-bold text-emerald-400">+ ₹2,62,424</span>
                    </div>
                    <div className="flex justify-between pt-1 text-sm sm:text-base font-black">
                      <span className="text-white">Gross Statutory Claim Value</span>
                      <span className="text-emerald-400">₹14,42,424</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-3 leading-relaxed">
                    *Exact monthly compound interest at 20.25% p.a. (3&times; 6.75% RBI Bank Rate) on ₹11,80,000 gross unpaid bill for 12 complete months. Compute custom dates and rates using our{" "}
                    <Link
                      href="/tools/msme-delayed-payment-interest-calculator"
                      className="text-emerald-400 underline hover:text-emerald-300 font-semibold"
                    >
                      MSME Delayed Payment Interest Calculator
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </section>

            {/* Section 8: Limitation Act & BSA Section 63 Proof Checklist */}
            <section
              id="limitation-evidence"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-black shrink-0">
                  08
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  Limitation Act Art. 14, Section 18 Resets &amp; BSA s.63 Proof
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm md:text-base text-slate-700 leading-relaxed">
                <p>
                  Delaying recovery past the statutory limitation window destroys your court remedy forever — leaving both principal and deposited GST permanently unrecoverable. Track these exact deadlines under the <strong>Limitation Act, 1963</strong>:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4">
                    <p className="text-xs font-black uppercase text-amber-800 mb-1">Article 14 &amp; Article 15</p>
                    <p className="text-xs text-slate-800 leading-relaxed">
                      <strong>3 years</strong> from date of delivery of goods (where no fixed credit period was agreed, Art. 14) or <strong>3 years</strong> from expiry of the agreed credit period (Art. 15). For service contracts, Article 55 applies (3 years from payment breach).
                    </p>
                  </div>
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4">
                    <p className="text-xs font-black uppercase text-emerald-800 mb-1">Section 18 Fresh 3-Year Reset</p>
                    <p className="text-xs text-slate-800 leading-relaxed">
                      A written, signed acknowledgment of liability made <em>before</em> the 3-year window expires restarts a fresh 3-year clock — including buyer emails promising payment, signed ledger confirmations, or audited balance-sheet creditor entries.
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-100 border border-slate-200 p-4">
                    <p className="text-xs font-black uppercase text-slate-800 mb-1">Section 19 Part-Payment</p>
                    <p className="text-xs text-slate-800 leading-relaxed">
                      Any NEFT/RTGS/UPI part-payment recorded in writing before limitation expires also extends limitation by a fresh 3 years from the payment date.
                    </p>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-black text-slate-900 pt-2">
                  Seller Evidentiary Pack Under BSA 2023 Section 63 (Before Dispatching Notice)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-800">
                  {[
                    "Tax Invoice PDF + e-Invoice IRN / QR JSON (showing base value, HSN/SAC & GST breakup)",
                    "GSTR-1 Filing Acknowledgment & GSTR-3B / Challan PMT-06 proving output GST remitted to government",
                    "Purchase Order (PO), signed MSA/SOW, or email/WhatsApp work confirmation establishing price & credit days",
                    "Proof of Delivery: E-Way Bill Part-A/B, signed LR/GRN, courier PoD, or email/Jira client acceptance logs",
                    "Running Tally/Zoho/SAP customer ledger + Form 26AS / AIS check (if buyer deducted TDS on unpaid invoice)",
                    "BSA 2023 Section 63 Part-A + Part-B Certificate with SHA-256 hash for electronic records & notice dispatch",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="w-5 h-5 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-600">
                  Need a ready-to-adapt notice structure or electronic certification guide? Explore our{" "}
                  <Link href="/templates/msme-delayed-payment-demand-notice" className="text-[#DC2626] font-bold underline">
                    MSME Delayed Payment Demand Notice Template
                  </Link>
                  ,{" "}
                  <Link href="/law/order-37-summary-suit-money-recovery" className="text-[#DC2626] font-bold underline">
                    Order XXXVII Summary Suit Guide
                  </Link>
                  , and{" "}
                  <Link href="/law/bsa-section-63-electronic-evidence-certificate-tally-erp-whatsapp-b2b" className="text-[#DC2626] font-bold underline">
                    BSA 2023 Section 63 Electronic Evidence Guide
                  </Link>
                  .
                </p>
              </div>
            </section>

            {/* Primary Dual-Track Conversion CTA */}
            <GstUnpaidInvoiceCTA variant="primary" />

            {/* Section 9: FAQs */}
            <section
              id="faqs"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-black shrink-0">
                  09
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  Frequently Asked Questions on GST Paid on Unpaid Invoices
                </h2>
              </div>

              <div className="space-y-3">
                {FAQS.map((faq, idx) => (
                  <details
                    key={idx}
                    className="group rounded-xl border border-slate-200 bg-slate-50/70 open:bg-white open:border-red-200 transition-colors"
                  >
                    <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer list-none font-bold text-xs sm:text-sm text-slate-900">
                      <span>{faq.question}</span>
                      <span className="w-6 h-6 rounded-full bg-slate-200 group-open:bg-[#DC2626] group-open:text-white flex items-center justify-center text-xs font-black shrink-0 transition-colors">
                        +
                      </span>
                    </summary>
                    <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Section 10: Primary Statutory Sources */}
            <section
              id="statutory-sources"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white flex items-center justify-center text-xs font-black shrink-0">
                  10
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                  Primary Bare Acts, CGST Rules &amp; Statutory Sources
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed">
                All tax-credit rules, interest rates, credit-note deadlines, and civil recovery thresholds cited on this page are verified against official Indian statutes:
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {PRIMARY_SOURCES.map((source, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#DC2626] font-bold">&bull;</span>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="text-slate-800 hover:text-[#DC2626] underline font-medium"
                    >
                      {source.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            {/* Cross-Link Cluster to Sibling Spokes, Tools & Templates */}
            <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 sm:p-8 border border-slate-700 shadow-md">
              <h3 className="text-base sm:text-lg font-black mb-2 text-white">
                Next-Step Tools, Templates &amp; Sibling GST/MSME Recovery Guides
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-4 leading-relaxed">
                Pair your demand notice with our interactive interest calculators, statutory templates, and MSME escalation playbooks:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <Link
                  href="/recovery/unpaid-invoices"
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors text-xs text-slate-200 block"
                >
                  <span className="font-bold text-red-400 block mb-0.5">Unpaid Business Invoices Hub</span>
                  Parent cluster covering all B2B invoice recovery workflows across India.
                </Link>
                <Link
                  href="/tools/msme-delayed-payment-interest-calculator"
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors text-xs text-slate-200 block"
                >
                  <span className="font-bold text-emerald-400 block mb-0.5">MSME 3&times; Interest Calculator</span>
                  Compute monthly compounding interest on principal + deposited GST.
                </Link>
                <Link
                  href="/templates/msme-delayed-payment-demand-notice"
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors text-xs text-slate-200 block"
                >
                  <span className="font-bold text-amber-400 block mb-0.5">MSME Demand Notice Template</span>
                  Ready-to-use statutory notice format citing MSMED s.15&ndash;16 &amp; GST totals.
                </Link>
                <Link
                  href="/msme-delayed-payment-recovery-samadhan-vs-legal-notice"
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors text-xs text-slate-200 block"
                >
                  <span className="font-bold text-slate-100 block mb-0.5">Samadhaan vs Legal Notice</span>
                  Compare MSEFC conciliation speed against 15-day advocate demand notices.
                </Link>
                <Link
                  href="/msme-odr-portal-delayed-payment-guide"
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors text-xs text-slate-200 block"
                >
                  <span className="font-bold text-slate-100 block mb-0.5">MSME ODR Portal Guide</span>
                  Step-by-step online filing workflow for Micro &amp; Small enterprise dues.
                </Link>
                <Link
                  href="/gst-input-tax-credit-blocked-supplier-non-filing-gstr-3b-recovery"
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors text-xs text-slate-200 block"
                >
                  <span className="font-bold text-slate-100 block mb-0.5">Buyer-Side Blocked ITC Guide</span>
                  For buyers hit with DRC-01 notices when a supplier skips GSTR-3B filing.
                </Link>
              </div>
            </div>

            {/* Author Attribution Card */}
            <div className="rounded-2xl bg-white border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center font-black text-xl shrink-0">
                AM
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-0.5">
                  Editorial &amp; Statutory Review
                </p>
                {/* TODO(reviewer): src/data/reviewers.ts is absent in this repository */}
                <p className="text-sm sm:text-base font-black text-slate-900">
                  Advocate Anuj Anand Malik
                </p>
                <p className="text-xs text-slate-600 leading-relaxed mt-1">
                  Founder &amp; Managing Partner, AMA Legal Solutions. Practicing in commercial debt recovery, MSME Samadhaan &amp; ODR enforcement, Order XXXVII summary litigation, and GST commercial disputes across India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Cross-Links Cluster */}
      <RelatedRecoveryGuides />
    </div>
  );
}
