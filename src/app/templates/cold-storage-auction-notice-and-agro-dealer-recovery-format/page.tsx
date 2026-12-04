import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedRecoveryGuides from "@/components/RelatedRecoveryGuides";
import { SITE_URL, formatAltText } from "@/lib/site";
import AgriColdStorageTOC from "./AgriColdStorageTOC";
import AgriColdStorageWorkspace from "./AgriColdStorageWorkspace";
import AgriColdStorageCTA from "./AgriColdStorageCTA";

export const revalidate = 86400;

const PAGE_PATH =
  "/templates/cold-storage-auction-notice-and-agro-dealer-recovery-format";
const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;

const EXACT_H1 =
  "Agri & Cold-Chain Legal Template Pack: (1) Statutory Registered Pre-Auction Notice for Cold Storages + (2) Agro-Input Dealer Ledger Recovery Notice";

const EXACT_TITLE =
  "Cold Storage Pre-Auction Notice & Agro-Dealer Demand Format";

const EXACT_DESCRIPTION =
  "Consumer-court-proof Cold Storage Pre-Auction RPAD Notice (Lot No., Bag Count, Rent, 15-Day Redemption) + Agro-Input & Feed Dealer Ledger Demand Format.";

export const metadata: Metadata = {
  title: EXACT_TITLE,
  description: EXACT_DESCRIPTION,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: EXACT_TITLE,
    description: EXACT_DESCRIPTION,
    url: CANONICAL_URL,
    type: "article",
    siteName: "LegalRecovery.in",
    locale: "en_IN",
    images: [
      {
        url: `${SITE_URL}/blog_money_recovery.png`,
        width: 1200,
        height: 630,
        alt: formatAltText(EXACT_TITLE),
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: EXACT_TITLE,
    description: EXACT_DESCRIPTION,
    site: "@legalrecoveryin",
    creator: "@legalrecoveryin",
    images: [`${SITE_URL}/blog_money_recovery.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const PRIMARY_SOURCES = [
  {
    title:
      "Indian Contract Act, 1872 — Sections 170, 171 & 176 (Bailee Lien, Reasonable Notice Prior to Sale & Right to Recover Post-Auction Deficit)",
    url: "https://www.indiacode.nic.in/handle/123456789/2187",
  },
  {
    title:
      "Negotiable Instruments Act, 1881 — Sections 20, 138, 139, 141 & 143A (Inchoate Stamped Security Cheques, Criminal Dishonour & Interim Compensation)",
    url: "https://www.indiacode.nic.in/handle/123456789/2189",
  },
  {
    title:
      "The Seeds Act, 1966 & The Insecticides Act, 1968 — Statutory Sampling by Authorized Inspectors & Government Lab Testing Rules",
    url: "https://www.indiacode.nic.in/handle/123456789/1472",
  },
  {
    title:
      "Sale of Goods Act, 1930 — Section 42 (Deemed Acceptance Upon Resale/Retention Without Timely Written Rejection)",
    url: "https://www.indiacode.nic.in/handle/123456789/2390",
  },
  {
    title:
      "MSMED Act, 2006 (s.15–18) & Income-tax Act, 1961 s.43B(h) — 3x RBI Compound Interest & Year-End Expense Disallowance",
    url: "https://samadhaan.msme.gov.in/",
  },
  {
    title:
      "Bharatiya Sakshya Adhiniyam (BSA), 2023 — Section 63 (Mandatory Certificate for SCADA Temperature Logs, ERP Ledgers, WhatsApp & Email Dispatch)",
    url: "https://www.indiacode.nic.in/handle/123456789/21735",
  },
];

const FAQS = [
  {
    q: "What mandatory fields make a Cold Storage Pre-Auction Registered Notice consumer-court-proof?",
    a: "To survive scrutiny before a District Consumer Commission or Civil Court, the notice must specify: (1) Cold Storage license/registration number and applicable State Cold Storage Act, (2) exact Lot/Bond Receipt numbers, (3) Chamber number and rack location, (4) commodity grade and exact bag count, (5) contracted storage period and holdover date, (6) itemized rent and over-season power surcharge, (7) a clear 15-day redemption window, (8) scheduled public auction date, venue, and two newspaper names, and (9) an express Section 176 post-auction deficit reservation clause.",
  },
  {
    q: "Why should a cold storage serve a separate Post-Auction Deficit Recovery Notice within 7 days of auction?",
    a: "Under Section 176 of the Indian Contract Act, 1872, if open-auction realization is lower than accrued seasonal rent (common when potato or red chilli mandi rates collapse), the bailor remains liable for the shortfall. Serving a certified Post-Auction Final Statement of Account via Speed Post RPAD within 7 days—attaching the signed 3-bidder Panchnama and APMC rate certificate—locks in the exact principal deficit for an Order XXXVII CPC summary suit, Commercial Court claim, or NI Act s.138 security-cheque presentation.",
  },
  {
    q: "How does Template 2 help agrochemical, seed, and poultry/cattle/aqua-feed companies collect overdue seasonal ledgers?",
    a: "Template 2 combines three commercial pressure levers in one advocate-ready format: an itemized GST invoice, E-Way Bill, and Lorry Receipt schedule; an explicit statutory rebuttal citing the Seeds Act, 1966, Insecticides Act, 1968, and Sale of Goods Act s.42 barring unverified oral crop-failure or feed-FCR excuses; and a clear Section 20/138 NI Act intimation before presenting the dealer's seasonal security cheque.",
  },
  {
    q: "Is it legal to fill in the crystallized overdue ledger amount on a dealer's signed security cheque before presenting it?",
    a: "Yes, provided the dealership agreement or credit application authorizes presentation against crystallized dues. Under Section 20 of the Negotiable Instruments Act, 1881 and Supreme Court precedent in Sripati Singh v. State of Jharkhand, once a seasonal ledger crystallizes and remains unpaid after prior written demand, filling the exact verified balance (matching GST invoices and ledger statements) on a signed security cheque and presenting it is valid, and dishonour attracts Section 138 criminal liability.",
  },
  {
    q: "How many days before auctioning abandoned potato or spice bags must the RPAD notice and newspaper ad be issued?",
    a: "Serve the Registered Post A.D. (RPAD) / Speed Post Pre-Auction Notice granting a minimum 15-day redemption period from receipt (or 7 days only for rapidly deteriorating perishable stock with documentary condition proof under State Cold Storage Rules), followed by a public auction advertisement in one local vernacular daily and one English daily at least 7 days prior to the scheduled open auction date.",
  },
  {
    q: "Can a cold storage association or regional agro-input team dispatch 50 to 500 notices at once instead of paying ₹10,000 per draft locally?",
    a: "Yes. District cold-storage associations (such as in Agra, Farrukhabad, Singur, Guntur, or Unjha) and zonal agrochemical/feed credit managers can upload a single CSV containing Lot Numbers, Bag Counts, Invoice Ledgers, and Depositor/Dealer addresses on LegalRecovery.in to generate standardized, advocate-vetted notices with automated Speed Post RPAD, Email, and WhatsApp dispatch.",
  },
];

export default function ColdStorageAgroDealerTemplatePage() {
  // TODO(reviewer): src/data/reviewers.ts is absent in this repository
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: EXACT_H1,
    description: EXACT_DESCRIPTION,
    url: CANONICAL_URL,
    datePublished: "2026-12-04",
    dateModified: "2026-12-04",
    author: {
      "@type": "Person",
      name: "Anuj Anand Malik",
      jobTitle: "Advocate & Founder, AMA Legal Solutions",
    },
    publisher: {
      "@type": "Organization",
      name: "LegalRecovery.in",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
  };

  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: EXACT_TITLE,
    headline: EXACT_H1,
    description: EXACT_DESCRIPTION,
    url: CANONICAL_URL,
    inLanguage: "en-IN",
    learningResourceType: "Commercial Legal Notice Template Pack",
    author: {
      "@type": "Person",
      name: "Anuj Anand Malik",
    },
    publisher: {
      "@type": "Organization",
      name: "LegalRecovery.in",
      url: SITE_URL,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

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
        name: "Agri-Inputs, Cold Storage & Food Processing Recovery",
        item: `${SITE_URL}/industries/agri-inputs-cold-storage-food-processing-recovery`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Cold Storage Pre-Auction & Agro-Dealer Notice Format",
        item: CANONICAL_URL,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-[#DC2626] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Dark Gradient Hero */}
      <section className="w-full bg-gradient-to-b from-[#111827] via-[#1F2937] to-[#111827] text-white pt-32 pb-12 sm:pt-36 sm:pb-16 md:pt-40 px-4 sm:px-6 md:px-12 border-b border-slate-800 overflow-hidden">
        <div className="max-w-5xl mx-auto w-full">
          <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider text-red-400 bg-red-950/60 border border-red-800/60 mb-4 sm:mb-5">
            <span>IND-21 P1 Dual Template Workspace</span>
            <span>&bull;</span>
            <span>Contract Act s.170/176 + State Cold Storage Acts + NI Act s.20/138</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-white leading-tight mb-4 sm:mb-6 break-words">
            {EXACT_H1}
          </h1>

          {/* Executive Statutory Summary Box (40-60 words + Parent Hub link within first 250 words) */}
          <div className="bg-slate-800/90 border-l-4 border-[#DC2626] p-4 sm:p-5 rounded-r-xl shadow-lg mb-6 sm:mb-8 text-slate-100 text-xs sm:text-sm md:text-base leading-relaxed font-medium">
            <span className="block text-[10px] sm:text-xs uppercase tracking-widest text-red-400 font-bold mb-1.5">
              Executive Creditor Summary
            </span>
            Built under our{" "}
            <Link
              href="/industries/agri-inputs-cold-storage-food-processing-recovery"
              className="text-red-300 underline underline-offset-2 hover:text-white font-semibold"
            >
              Agri-Inputs, Cold Storage &amp; Food Processing Recovery Hub
            </Link>
            , this dual interactive drafting pack delivers two editable, Word-ready commercial formats: (1) a{" "}
            <strong className="text-white">
              Consumer-Court-Proof Cold Storage Registered Pre-Auction Notice
            </strong>{" "}
            with Lot Receipt, Chamber, Bag Count, 15-Day Redemption &amp; Post-Auction Deficit clauses (Contract Act ss.170/176), and (2) an{" "}
            <strong className="text-white">
              Agro-Input &amp; Feed Dealer Ledger Recovery Notice
            </strong>{" "}
            citing NI Act ss.20/138.
          </div>

          {/* Hero 4-Card Key Metrics Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
            <div>
              <p className="text-lg sm:text-2xl font-black text-slate-100">2 + 1 Pack</p>
              <p className="text-[10px] sm:text-xs text-slate-400">
                Pre-Auction + Dealer + Deficit Clause
              </p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-black text-emerald-400">15-Day RPAD</p>
              <p className="text-[10px] sm:text-xs text-slate-400">
                Mandatory Statutory Redemption Window
              </p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-black text-amber-400">&#8377;999 / Bulk CSV</p>
              <p className="text-[10px] sm:text-xs text-slate-400">
                Replaces &#8377;10,000+ Defective Local Drafts
              </p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-black text-red-400">s.176 &amp; s.138</p>
              <p className="text-[10px] sm:text-xs text-slate-400">
                Deficit Suit + Security Cheque Ready
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Wrapper */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16">
        <div className="mb-6">
          <Breadcrumbs
            items={[
              {
                label: "Agri-Inputs, Cold Storage & Food Processing Recovery",
                href: "/industries/agri-inputs-cold-storage-food-processing-recovery",
              },
              {
                label: "Cold Storage Pre-Auction & Agro-Dealer Notice Format",
                href: PAGE_PATH,
              },
            ]}
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-8 xl:gap-12 items-start w-full min-w-0">
          <AgriColdStorageTOC />

          <main className="flex-1 w-full min-w-0 space-y-10 sm:space-y-12">
            {/* Section 1: Overview & Distinction */}
            <section
              id="heading-pack-overview"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Dual Notice Pack: Cold-Chain Auctions &amp; Agro-Dealer Ledgers
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                Cold-storage owners across Agra, Farrukhabad, Singur, Guntur, Unjha, and Indore routinely spend{" "}
                <strong className="text-slate-900">&#8377;10,000+ per local draft</strong> on generic one-page eviction letters that omit Lot Receipt numbers, Chamber temperature preservation proof, and Section 176 auction shortfall reservations. When a mandi price crash leaves 50,000 potato, dry red chilli, or spice bags abandoned, a defective notice exposes the cold storage to District Consumer Commission compensation claims for unauthorized disposal—even when the trader owed months of unpaid rent.
              </p>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-5">
                On the input-supply side, agrochemical, hybrid seed, micronutrient, and poultry/cattle/aqua-feed credit managers face the identical seasonal cash crunch after Kharif and Rabi harvests. This page provides the{" "}
                <strong className="text-slate-900">execution-ready Word formats and mandatory field structures</strong> (for the full bare-act commentary and case law on bailee lien, read our{" "}
                <Link
                  href="/cold-storage-unpaid-rent-commodity-lien-lawful-auction-notice-india"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  Cold Storage Lien &amp; Lawful Auction Statutory Guide
                </Link>{" "}
                and our{" "}
                <Link
                  href="/agrochemical-pesticide-seed-dealer-seasonal-credit-default-recovery"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  Agrochemical &amp; Seed Dealer Recovery Playbook
                </Link>
                ).
              </p>

              {/* Inline Drafting Workflow Diagram (Desktop SVG + Mobile Cards) */}
              <div className="hidden md:block rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                  2-Track Notice Drafting &amp; Service Pipeline (IND-21)
                </p>
                <svg
                  viewBox="0 0 860 155"
                  width="860"
                  height="155"
                  role="img"
                  aria-label="Two-track drafting pipeline for Cold Storage Pre-Auction Notice and Agro-Dealer Ledger Demand"
                  className="w-full h-auto"
                >
                  <rect x="8" y="14" width="190" height="54" rx="10" fill="#111827" />
                  <text x="103" y="36" textAnchor="middle" fill="#F87171" fontSize="10" fontWeight="700">
                    TRACK 1: COLD STORAGE
                  </text>
                  <text x="103" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                    Lot, Chamber &amp; Bag Audit
                  </text>
                  <line x1="198" y1="41" x2="226" y2="41" stroke="#DC2626" strokeWidth="2.5" />

                  <rect x="226" y="14" width="195" height="54" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="323" y="36" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">
                    TEMPLATE 1 (RPAD)
                  </text>
                  <text x="323" y="53" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
                    15-Day Pre-Auction Notice
                  </text>
                  <line x1="421" y1="41" x2="449" y2="41" stroke="#DC2626" strokeWidth="2.5" />

                  <rect x="449" y="14" width="190" height="54" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="544" y="36" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">
                    PUBLIC AUCTION
                  </text>
                  <text x="544" y="53" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
                    2 Dailies + Video Panchnama
                  </text>
                  <line x1="639" y1="41" x2="667" y2="41" stroke="#DC2626" strokeWidth="2.5" />

                  <rect x="667" y="14" width="185" height="54" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
                  <text x="759" y="36" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">
                    FOLLOW-UP CLAUSE
                  </text>
                  <text x="759" y="53" textAnchor="middle" fill="#111827" fontSize="11" fontWeight="700">
                    7-Day s.176 Deficit Notice
                  </text>

                  <rect x="8" y="88" width="190" height="54" rx="10" fill="#1E293B" />
                  <text x="103" y="110" textAnchor="middle" fill="#FBBF24" fontSize="10" fontWeight="700">
                    TRACK 2: AGRO / FEED
                  </text>
                  <text x="103" y="127" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
                    Ledger, E-Way &amp; Batch COA
                  </text>
                  <line x1="198" y1="115" x2="226" y2="115" stroke="#0F172A" strokeWidth="2.5" />

                  <rect x="226" y="88" width="195" height="54" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="323" y="110" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">
                    TEMPLATE 2 (RPAD)
                  </text>
                  <text x="323" y="127" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
                    10-Day Ledger + s.20 Warning
                  </text>
                  <line x1="421" y1="115" x2="449" y2="115" stroke="#0F172A" strokeWidth="2.5" />

                  <rect x="449" y="88" width="190" height="54" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="544" y="110" textAnchor="middle" fill="#D97706" fontSize="10" fontWeight="700">
                    CHEQUE PRESENTATION
                  </text>
                  <text x="544" y="127" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
                    Bank Return Memo (30d Window)
                  </text>
                  <line x1="639" y1="115" x2="667" y2="115" stroke="#0F172A" strokeWidth="2.5" />

                  <rect x="667" y="88" width="185" height="54" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
                  <text x="759" y="110" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">
                    RECOVERY ACTION
                  </text>
                  <text x="759" y="127" textAnchor="middle" fill="#111827" fontSize="11" fontWeight="700">
                    NI s.138 + Order XXXVII Suit
                  </text>
                </svg>
              </div>

              {/* Mobile Stacked Pipeline */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:hidden">
                <div className="p-3.5 rounded-xl bg-slate-900 text-white text-xs">
                  <span className="font-bold text-red-400 uppercase block mb-1">Track 1: Cold Storage Auction</span>
                  Lot/Bag Audit &rarr; 15-Day Pre-Auction RPAD &rarr; 2-Daily Newspaper Ad &amp; Video Auction &rarr; 7-Day s.176 Deficit Notice.
                </div>
                <div className="p-3.5 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 text-xs">
                  <span className="font-bold text-[#DC2626] uppercase block mb-1">Track 2: Agro / Feed Dealer</span>
                  Invoice &amp; Batch COA Pack &rarr; 10-Day Ledger + s.20 Intimation &rarr; Security Cheque Presentation &rarr; NI s.138 &amp; Summary Suit.
                </div>
              </div>
            </section>

            {/* Section 2: Interactive Dual Template Workspace */}
            <section id="heading-notice-workspace" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Interactive Builder: Pre-Auction, Dealer Ledger &amp; Deficit
                </h2>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Customize all statutory fields below—Lot/Receipt numbers, Chamber, Commodity, Bag Count, Rent, Redemption Window, Invoice Schedule, and Security Cheque details—then copy, print, or download as an editable Microsoft Word (<code>.doc</code>) file.
              </p>
              <AgriColdStorageWorkspace />
            </section>

            {/* Section 3: Field-by-Field Anatomy — Template 1 */}
            <section
              id="heading-cold-storage-anatomy"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Field-by-Field Anatomy: Cold Storage Pre-Auction Format
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                Every field inside Template 1 is engineered to defeat the three standard counter-claims traders file in Consumer Commissions after a commodity auction: (a) &ldquo;no proper notice was received,&rdquo; (b) &ldquo;the cold storage auctioned the wrong lot or miscounted bags,&rdquo; and (c) &ldquo;stock rotted due to cooling failure.&rdquo;
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="p-3 font-bold">Mandatory Notice Field</th>
                      <th className="p-3 font-bold">Exact Data to Enter</th>
                      <th className="p-3 font-bold">Legal Protection Triggered</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Lot / Bond Receipt No.</td>
                      <td className="p-3 text-slate-700">Exact serial numbers of every signed storage bond receipt</td>
                      <td className="p-3 text-slate-700">Binds bailor to printed rent, lien &amp; jurisdiction terms</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="p-3 font-semibold text-slate-900">Chamber No. &amp; Rack ID</td>
                      <td className="p-3 text-slate-700">Chamber number, floor/rack zone &amp; maintained temperature band</td>
                      <td className="p-3 text-slate-700">Links stock directly to SCADA temperature logs (defeats spoilage plea)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Commodity &amp; Bag Count</td>
                      <td className="p-3 text-slate-700">Variety (e.g. 3797 Potato / Teja Chilli), bag weight &amp; exact count</td>
                      <td className="p-3 text-slate-700">Prevents inflated quantity claims in Consumer Court</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="p-3 font-semibold text-slate-900">Storage Period &amp; Rent Due</td>
                      <td className="p-3 text-slate-700">Season dates, holdover start date, base rent + over-season power charge</td>
                      <td className="p-3 text-slate-700">Crystallizes Contract Act s.170 bailee lien quantum</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">15-Day Redemption Window</td>
                      <td className="p-3 text-slate-700">Clear 15-day pay-and-lift deadline from receipt of RPAD notice</td>
                      <td className="p-3 text-slate-700">Satisfies &ldquo;reasonable notice of sale&rdquo; mandate u/s 176 Contract Act</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="p-3 font-semibold text-slate-900">Auction Date, Venue &amp; Dailies</td>
                      <td className="p-3 text-slate-700">Exact date/time, premises yard, vernacular + English newspaper names</td>
                      <td className="p-3 text-slate-700">Establishes open market discovery under State Cold Storage Rules</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900">
                <strong className="font-bold">Bank Pledge / WHR Alert:</strong> If the depositor availed a commodity pledge loan against a Warehouse Receipt (WHR), enable the{" "}
                <em>CC Pledgee Bank (WHR)</em> checkbox in the workspace above. Marking a copy to the Branch Manager asserting Section 170 preservation-lien priority prevents bank injunction orders on auction morning.
              </div>

              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-1">
                    State Statute Citation Guide (UP, WB, Bihar &amp; Gujarat)
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Cold-storage licensing is state-regulated. Always cite your specific state enactment alongside Sections 170 &amp; 176 of the Indian Contract Act in the notice header: the{" "}
                    <strong className="text-slate-800">UP Regulation of Cold Storages Act, 1976</strong> (Agra, Farrukhabad, Kannauj, Hathras), the{" "}
                    <strong className="text-slate-800">West Bengal Cold Storage (Licensing &amp; Regulation) Act, 1966</strong> (Hooghly, Burdwan, Bankura), or your State Agriculture Marketing / Warehousing Licensing Rules (Bihar, Gujarat, MP, Andhra Pradesh, Punjab).
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="font-bold text-slate-900 mb-1">
                    Why Bond Receipt Serials Beat General Account Demands
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Traders who deposit across multiple family firms frequently deny ownership of unredeemed racks once prices dip below rent. Citing each individual signed{" "}
                    <strong className="text-slate-800">Lot / Bond Receipt Number</strong>, exact bag tally per chamber, and initial storage entry date ties the bailment contract directly to the signatory, eliminating impersonation or misidentification objections before District Commissions.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4: Field-by-Field Anatomy — Template 2 */}
            <section
              id="heading-agro-dealer-anatomy"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  4
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Field-by-Field Anatomy: Agro-Input &amp; Feed Dealer Notice
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                Template 2 is structured for zonal credit managers of agrochemical, pesticide, hybrid seed, micronutrient, and{" "}
                <Link
                  href="/poultry-feed-cattle-feed-aqua-shrimp-feed-dealer-integrator-recovery"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  poultry, cattle, and aqua-shrimp feed mills
                </Link>
                . Rather than sending a soft payment reminder, it locks down four documentary pillars simultaneously:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#DC2626] mb-1">
                    Pillar 1 &middot; Crystallized Ledger &amp; E-Way Schedule
                  </span>
                  <h3 className="font-bold text-slate-900 mb-1.5">GST Invoice, LR &amp; GSTR-2B Admission</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Lists each unpaid seasonal invoice number, date, E-Way Bill ID, and transporter Lorry Receipt (LR). Once the dealer claims Input Tax Credit (ITC) on those invoices in GSTR-2B, denial of delivery becomes legally unsustainable.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#DC2626] mb-1">
                    Pillar 2 &middot; Quality Excuse Neutralizer
                  </span>
                  <h3 className="font-bold text-slate-900 mb-1.5">Seeds Act, Insecticides Act &amp; Batch COA Bar</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Pre-empts oral &ldquo;poor germination,&rdquo; &ldquo;pest resistance,&rdquo; or &ldquo;high FCR / feed mortality&rdquo; excuses raised 4 months after supply without a notified Agriculture Inspector&apos;s sealed panchnama or Government lab failure report.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#DC2626] mb-1">
                    Pillar 3 &middot; Security Cheque Intimation
                  </span>
                  <h3 className="font-bold text-slate-900 mb-1.5">NI Act s.20 Authority &amp; s.138/141 Notice</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Cites exact Cheque No., drawee bank, and crystallized ledger amount before presentation—creating an indisputable paper trail under Section 20 &amp; Section 138 and alerting all active partners/directors to vicarious liability u/s 141. Use our{" "}
                    <Link
                      href="/tools/cheque-bounce-deadline-calculator"
                      className="text-[#DC2626] font-semibold hover:underline"
                    >
                      Section 138 Cheque Bounce Deadline Calculator
                    </Link>{" "}
                    immediately upon bank return memo.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="inline-block text-[10px] font-black uppercase tracking-wider text-[#DC2626] mb-1">
                    Pillar 4 &middot; MSME &amp; Tax Disallowance Leverage
                  </span>
                  <h3 className="font-bold text-slate-900 mb-1.5">MSMED s.16 Interest &amp; Section 43B(h)</h3>
                  <p className="text-slate-600 leading-relaxed">
                    For Udyam-registered seed processors, formulation plants, and feed mills, cites 3x RBI monthly compound interest (compute exact figures on our{" "}
                    <Link
                      href="/tools/msme-delayed-payment-interest-calculator"
                      className="text-[#DC2626] font-semibold hover:underline"
                    >
                      MSME Delayed Payment Interest Calculator
                    </Link>
                    ) plus Income Tax Section 43B(h) expense disallowance.
                  </p>
                </div>
              </div>

              <div className="mt-5 p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm space-y-2.5">
                <h3 className="font-bold text-slate-900">
                  3 Critical Drafting Checks Before Serving an Agro-Input or Feed Dealer Notice
                </h3>
                <ul className="space-y-2 text-slate-700 leading-relaxed">
                  <li>
                    <strong className="text-slate-900">1. Match the Addressee Block to Entity Structure (NI Act s.141):</strong> For a sole-proprietorship Krishi Seva Kendra, address both the trade name and the individual proprietor personally. For partnership firms or private limited agri-distributors, name the firm/company as Accused No. 1 and explicitly serve every active managing partner or executive director responsible for day-to-day purchasing and cheque issuance.
                  </li>
                  <li>
                    <strong className="text-slate-900">2. Reconcile Credit Notes &amp; Seasonal Trade Discounts First:</strong> Before inserting the final figure on a blank security cheque under Section 20 of the NI Act, credit all undisputed seasonal early-bird rebates, returned unopened stock credit notes, and part NEFT/RTGS receipts. Presenting a cheque for even &#8377;1 more than the legally enforceable balance on presentation date can invalidate a Section 138 complaint under Supreme Court rulings on part-payment endorsement (NI Act s.56).
                  </li>
                  <li>
                    <strong className="text-slate-900">3. Lock Down Batch Retention Evidence (Seeds, Pesticides &amp; Feed):</strong> Reference your plant&apos;s batch numbers and internal/NABL Quality Control Certificate of Analysis (COA) dates directly inside the notice table. Demonstrating that identical batches supplied to neighbouring mandis produced normal yield or feed conversion ratio (FCR) immediately neutralizes fabricated post-harvest crop or mortality defences.
                  </li>
                </ul>
              </div>
            </section>
            <section
              id="heading-deficit-clause"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  5
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Post-Auction Deficit Clause &amp; Commodity Shortfall Recovery
                </h2>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
                When glut harvests crash mandi prices below storage rent—for example, when 10,000 abandoned potato bags fetch &#8377;85/bag at open auction against &#8377;135/bag in rent and over-season power—a poorly drafted pre-auction notice that says &ldquo;we will auction your stock to settle our dues&rdquo; can accidentally be argued as a <em>full-and-final accord</em>. Always include the{" "}
                <strong className="text-slate-900">Section 176 Deficit Reservation Clause</strong> inside Template 1, and serve{" "}
                <strong className="text-slate-900">Tab 3 (Post-Auction Final Statement of Account)</strong> within 7 days of auction completion.
              </p>

              <div className="rounded-xl bg-slate-900 text-white p-5 border border-slate-800 space-y-3 text-xs sm:text-sm">
                <p className="text-[11px] font-bold uppercase tracking-widest text-red-400">
                  Model Deficit Reservation Clause (Drop Into Any Cold-Storage Notice)
                </p>
                <blockquote className="border-l-2 border-[#DC2626] pl-4 text-slate-200 italic leading-relaxed">
                  &ldquo;Take express notice that under Section 176 of the Indian Contract Act, 1872, if the net proceeds realized from the public auction (after deducting newspaper advertisement, RPAD dispatch, handling labour, and auction panchnama costs) are less than the total accrued storage rent and over-season electricity charges, the auction shall constitute part-appropriation only. You shall remain personally and jointly liable to discharge the entire deficit shortfall with 18% p.a. commercial interest within 7 days of the Final Statement of Account, failing which our client shall enforce recovery via Commercial Suit / Order XXXVII CPC Summary Suit and NI Act Section 138 presentation of held security cheques.&rdquo;
                </blockquote>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                    <span className="block text-[10px] uppercase text-slate-400">Formula (A &minus; B)</span>
                    <span className="font-bold text-white">Rent Due &minus; Net Proceeds</span>
                  </div>
                  <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                    <span className="block text-[10px] uppercase text-slate-400">Commercial Floor</span>
                    <span className="font-bold text-emerald-400">&ge; &#8377;3,00,000 Commercial Court</span>
                  </div>
                  <div className="rounded-lg bg-white/5 border border-white/10 p-3">
                    <span className="block text-[10px] uppercase text-slate-400">Limitation Clock</span>
                    <span className="font-bold text-amber-400">3 Years From Auction Account</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-950 leading-relaxed">
                <strong className="font-bold">Worked Shortfall Computation:</strong> Suppose a Guntur chilli trader owes &#8377;12,10,000 in seasonal rent and over-season power on 4,200 bags, and open public auction realizes &#8377;7,90,000 gross. After deducting &#8377;38,000 in documented newspaper, RPAD, labour, and videography expenses, net realization credited is &#8377;7,52,000—leaving a{" "}
                <strong>court-recoverable Section 176 deficit of &#8377;4,58,000</strong>. Because &#8377;4,58,000 exceeds &#8377;3,00,000, the cold storage can immediately pursue Commercial Court recovery (following Section 12A mediation) or an Order XXXVII CPC Summary Suit on signed Bond Receipts while simultaneously presenting any held rent security cheque.
              </div>
            </section>

            {/* Section 6: Ready-to-Attach Lot Receipt & Seasonal Invoice Schedules */}
            <section
              id="heading-ready-schedules"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  6
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Ready-to-Attach Lot Receipt &amp; Seasonal Invoice Schedules
                </h2>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                Attach Annexure-A (Cold Storage Lot Schedule) or Annexure-B (Dealer Invoice &amp; Security Cheque Schedule) directly to the back of your signed notice so the counterparty cannot allege vague or unquantified accounting:
              </p>

              <div className="space-y-5">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-2">
                    Annexure-A: Cold Storage Lot, Chamber &amp; Rent Computation Table
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-900 text-white">
                          <th className="p-2.5 font-bold">Lot / Receipt No.</th>
                          <th className="p-2.5 font-bold">Chamber</th>
                          <th className="p-2.5 font-bold">Commodity</th>
                          <th className="p-2.5 font-bold">Bags</th>
                          <th className="p-2.5 font-bold">Storage Period</th>
                          <th className="p-2.5 font-bold text-right">Rent + Power (&#8377;)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        <tr>
                          <td className="p-2.5 font-mono text-slate-900">LOT/26/CH3/1408–1414</td>
                          <td className="p-2.5 text-slate-700">Ch-3 (B-4 to B-6)</td>
                          <td className="p-2.5 text-slate-700">3797 Potato (50 kg)</td>
                          <td className="p-2.5 text-slate-700">6,000</td>
                          <td className="p-2.5 text-slate-700">04 Mar – 31 Oct 2026</td>
                          <td className="p-2.5 text-right font-semibold text-slate-900">&#8377;8,10,000</td>
                        </tr>
                        <tr className="bg-slate-50">
                          <td className="p-2.5 font-mono text-slate-900">LOT/26/CH3/1415–1422</td>
                          <td className="p-2.5 text-slate-700">Ch-3 (B-7 to B-9)</td>
                          <td className="p-2.5 text-slate-700">Chipsona Potato (50 kg)</td>
                          <td className="p-2.5 text-slate-700">4,000</td>
                          <td className="p-2.5 text-slate-700">11 Mar – 31 Oct 2026</td>
                          <td className="p-2.5 text-right font-semibold text-slate-900">&#8377;5,40,000</td>
                        </tr>
                        <tr className="bg-red-50/60 font-bold">
                          <td colSpan={3} className="p-2.5 text-slate-900">Total Crystallized Bailee Lien Claim</td>
                          <td className="p-2.5 text-slate-900">10,000</td>
                          <td className="p-2.5 text-slate-700">+ Running Holdover</td>
                          <td className="p-2.5 text-right text-[#DC2626]">&#8377;13,50,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-2">
                    Annexure-B: Agro-Input / Feed Dealer Overdue Invoice &amp; PDC Table
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-900 text-white">
                          <th className="p-2.5 font-bold">GST Invoice No. &amp; Date</th>
                          <th className="p-2.5 font-bold">E-Way Bill / LR Ref</th>
                          <th className="p-2.5 font-bold">Batch &amp; COA Ref</th>
                          <th className="p-2.5 font-bold">Due Date</th>
                          <th className="p-2.5 font-bold text-right">Unpaid Balance (&#8377;)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        <tr>
                          <td className="p-2.5 font-mono text-slate-900">HKCS/26-27/0914 (18 Jun)</td>
                          <td className="p-2.5 text-slate-700">271904418812 / LR 4410</td>
                          <td className="p-2.5 text-slate-700">B-HYB-204 (92% Germ.)</td>
                          <td className="p-2.5 text-slate-700">17 Sep 2026</td>
                          <td className="p-2.5 text-right font-semibold text-slate-900">&#8377;6,45,000</td>
                        </tr>
                        <tr className="bg-slate-50">
                          <td className="p-2.5 font-mono text-slate-900">HKCS/26-27/1182 (09 Jul)</td>
                          <td className="p-2.5 text-slate-700">271908841205 / LR 5128</td>
                          <td className="p-2.5 text-slate-700">B-PEST-881 (QC Pass)</td>
                          <td className="p-2.5 text-slate-700">08 Oct 2026</td>
                          <td className="p-2.5 text-right font-semibold text-slate-900">&#8377;7,15,000</td>
                        </tr>
                        <tr>
                          <td className="p-2.5 font-mono text-slate-900">HKCS/26-27/1490 (04 Aug)</td>
                          <td className="p-2.5 text-slate-700">271912904471 / LR 6019</td>
                          <td className="p-2.5 text-slate-700">B-MICR-512 (QC Pass)</td>
                          <td className="p-2.5 text-slate-700">03 Nov 2026</td>
                          <td className="p-2.5 text-right font-semibold text-slate-900">&#8377;4,80,000</td>
                        </tr>
                        <tr className="bg-red-50/60 font-bold">
                          <td colSpan={4} className="p-2.5 text-slate-900">
                            Total Ledger Claim (Backed by Security Cheque #004819)
                          </td>
                          <td className="p-2.5 text-right text-[#DC2626]">&#8377;18,40,000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 7: Multi-Channel Dispatch Sequence */}
            <section
              id="heading-dispatch-sequence"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  7
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Dispatch Sequence: RPAD, Vernacular Daily &amp; WhatsApp Proof
                </h2>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                Under <strong className="text-slate-900">Section 27 of the General Clauses Act, 1897</strong>, a properly stamped Registered Post A.D. (RPAD) or India Post Speed Post envelope sent to the depositor&apos;s Bond Receipt address or the dealer&apos;s GST-registered shop carries a statutory presumption of service even if marked &ldquo;Refused&rdquo; or &ldquo;Unclaimed.&rdquo; Execute all four service channels in sequence:
              </p>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-900 text-white">
                      <th className="p-3 font-bold">Service Channel</th>
                      <th className="p-3 font-bold">Exact Recipient Target</th>
                      <th className="p-3 font-bold">Court Proof Preserved</th>
                      <th className="p-3 font-bold">Applicable Template</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">India Post RPAD / Speed Post</td>
                      <td className="p-3 text-slate-700">Bond Receipt Address + Mandi Shop / Residence + Pledgee Bank</td>
                      <td className="p-3 text-slate-700">Original Postal Receipt + Signed AD Card / Tracking PDF</td>
                      <td className="p-3 text-slate-700">Template 1, Template 2 &amp; Deficit Notice</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="p-3 font-semibold text-slate-900">2 Newspapers (Vernacular + English)</td>
                      <td className="p-3 text-slate-700">District circulation dailies covering Cold Storage &amp; APMC Mandi</td>
                      <td className="p-3 text-slate-700">Full Dated Newspaper Page Tear-Sheets + Ad Bill</td>
                      <td className="p-3 text-slate-700">Template 1 (7+ Days Prior to Auction)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-slate-900">Verified WhatsApp PDF</td>
                      <td className="p-3 text-slate-700">Depositor / Krishi Kendra Proprietor registered mobile</td>
                      <td className="p-3 text-slate-700">Timestamped Delivery Screenshot + BSA 2023 s.63 Cert</td>
                      <td className="p-3 text-slate-700">All 3 Formats (Same-Day Pressure)</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="p-3 font-semibold text-slate-900">Official Email + Gate Paste</td>
                      <td className="p-3 text-slate-700">Dealer / Partner Email + Cold Storage Notice Board Display</td>
                      <td className="p-3 text-slate-700">EML Header Export + Geo-Tagged Gate Display Photo</td>
                      <td className="p-3 text-slate-700">Template 1 (Cold Storage) &amp; Template 2</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-950 leading-relaxed">
                <strong className="font-bold text-[#DC2626]">3 Procedural Mistakes That Invalidate Cold-Storage Auctions:</strong>{" "}
                (1) Relying exclusively on phone calls or WhatsApp messages without dispatching India Post Speed Post / RPAD to the bond-receipt address; (2) conducting the auction before the full 15-day redemption window expires from actual or deemed RPAD delivery; and (3) selling abandoned lots privately to a single local broker instead of holding a videographed, minimum-3-bidder open auction backed by vernacular and English newspaper tear-sheets and an APMC mandi rate certificate.
              </div>
            </section>

            {/* Section 8: Mandatory Annexures & BSA 2023 s.63 Checklist */}
            <section
              id="heading-annexure-packet"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  8
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Mandatory Annexures &amp; BSA 2023 s.63 Drafting Packet
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />
                    Cold Storage Auction Packet (Template 1 &amp; 3)
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li>&#10003; Signed Lot / Bond Receipts with Chamber &amp; bag counts</li>
                    <li>&#10003; Valid State Cold Storage License &amp; notified rent tariff</li>
                    <li>&#10003; Hourly SCADA chamber temperature logs + BSA s.63 certificate</li>
                    <li>&#10003; 15-Day RPAD Pre-Auction receipt &amp; India Post tracking sheet</li>
                    <li>&#10003; Vernacular + English newspaper full-page auction clippings</li>
                    <li>&#10003; Continuous auction video + 3-bidder signed Panchnama + APMC rate slip</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h3 className="font-bold text-slate-900 mb-2.5 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                    Agro-Input &amp; Feed Dealer Packet (Template 2)
                  </h3>
                  <ul className="space-y-2 text-slate-700">
                    <li>&#10003; Signed Dealership Agreement &amp; s.20 Security Cheque mandate</li>
                    <li>&#10003; GST Tax Invoices, E-Way Bills &amp; signed Transporter LRs / Bilties</li>
                    <li>&#10003; Tally / SAP Confirmed Running Ledger + BSA 2023 s.63 certificate</li>
                    <li>&#10003; Batch Quality Control COAs &amp; retention-sample lab test reports</li>
                    <li>&#10003; Copy of Held PDC / Security Cheque (front &amp; back)</li>
                    <li>&#10003; Udyam Registration Certificate (to invoke MSMED s.16 &amp; s.43B(h))</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 9: Dual-Track B2B Conversion CTA */}
            <section id="heading-dual-cta" className="scroll-mt-28">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  9
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Dispatch Single Notice (&#8377;999) or Bulk District Association CSV
                </h2>
              </div>
              <p className="text-sm text-slate-600 mb-4">
                Test LegalRecovery.in on 1 abandoned cold-storage lot or defaulting agro-dealer today, or upload your district association / zonal credit CSV for turnkey RPAD + WhatsApp + Email dispatch.
              </p>
              <AgriColdStorageCTA />
            </section>

            {/* Section 10: Related Guides, Tools & Templates Network */}
            <section
              id="heading-related-network"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  10
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Agri-Input, Cold Storage &amp; Recovery Guides, Tools &amp; Templates
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {[
                  {
                    tag: "IND-21 PILLAR HUB",
                    title: "Agri-Inputs, Cold Storage & Food Processing Recovery Hub",
                    href: "/industries/agri-inputs-cold-storage-food-processing-recovery",
                    desc: "Master creditor recovery hub covering agrochemicals, seeds, cold chains, feed integrators & grain mills.",
                  },
                  {
                    tag: "SIBLING LAW GUIDE (L1)",
                    title: "Cold Storage Unpaid Rent: Bailee Lien & Lawful Auction Law",
                    href: "/cold-storage-unpaid-rent-commodity-lien-lawful-auction-notice-india",
                    desc: "Deep statutory commentary on State Cold Storage Acts, Contract Act ss.170/176, bank WHRs & precedents.",
                  },
                  {
                    tag: "SIBLING PLAYBOOK (G1)",
                    title: "Agrochemical & Seed Dealer Seasonal Credit Default Recovery",
                    href: "/agrochemical-pesticide-seed-dealer-seasonal-credit-default-recovery",
                    desc: "Defeat post-harvest oral 'poor germination' claims using Seeds/Insecticides Act lab sampling mandates.",
                  },
                  {
                    tag: "SIBLING PLAYBOOK (G1)",
                    title: "Rice, Dal, Flour, Sugar & Edible Oil Mill Wholesale Recovery",
                    href: "/rice-dal-flour-sugar-edible-oil-mill-wholesale-buyer-recovery",
                    desc: "Recover outstation buyer & arhatiya broker ledgers without eroding 1% staple-mill working capital.",
                  },
                  {
                    tag: "SIBLING PLAYBOOK (G1)",
                    title: "Poultry, Cattle & Aqua-Shrimp Feed Dealer Credit Recovery",
                    href: "/poultry-feed-cattle-feed-aqua-shrimp-feed-dealer-integrator-recovery",
                    desc: "Counter FCR/disease mortality blame with batch COAs and prosecute illegal bird-lifting under BNS s.316.",
                  },
                  {
                    tag: "HINDI VYAPARI GUIDE (H1)",
                    title: "खाद-बीज डीलर, कोल्ड स्टोरेज और मंडी उधार वसूली गाइड",
                    href: "/hi/khad-beej-pesticide-cold-storage-mandi-udhar-recovery-notice",
                    desc: "UP, MP, राजस्थान, बिहार और पंजाब के कोल्ड स्टोरेज मालिकों व खाद-बीज व्यापारियों के लिए सरल हिंदी गाइड।",
                  },
                  {
                    tag: "NI ACT s.138 TIMELINE",
                    title: "Cheque Bounce Notice Timeline & Section 138 Filing Rules",
                    href: "/cheque-bounce-notice-timeline-section-138",
                    desc: "Track strict 30-day statutory demand, 15-day cure window, and 30-day criminal complaint deadlines.",
                  },
                  {
                    tag: "B2B SEED PLAYBOOK",
                    title: "Distributor & Dealer Dues Recovery Playbook (India)",
                    href: "/distributor-dealer-dues-recovery",
                    desc: "Reconcile running channel ledgers, stop dealer diversion, and combine NI s.138 with Order XXXVII suits.",
                  },
                ].map((card) => (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="group block p-4 rounded-xl bg-slate-50 hover:bg-red-50/40 border border-slate-200 hover:border-red-200 transition-all"
                  >
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#DC2626] mb-1">
                      {card.tag}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#DC2626] transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">{card.desc}</p>
                  </Link>
                ))}
              </div>

              <p className="mt-4 text-xs text-slate-600 leading-relaxed">
                Also explore:{" "}
                <Link
                  href="/templates/security-cheque-presentation-intimation-cum-ledger-notice"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  Security Cheque Presentation Intimation Format (NI s.20)
                </Link>
                ,{" "}
                <Link
                  href="/hi/legal-notice-kaise-bheje"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  Hindi Guide: Legal Notice Kaise Bheje
                </Link>
                ,{" "}
                <Link
                  href="/tools/cheque-bounce-deadline-calculator"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  Cheque Bounce 30+15+30 Deadline Calculator
                </Link>
                ,{" "}
                <Link
                  href="/tools/msme-delayed-payment-interest-calculator"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  MSME 3x RBI Interest Calculator
                </Link>
                , and the complete{" "}
                <Link
                  href="/templates"
                  className="text-[#DC2626] font-semibold hover:underline"
                >
                  LegalRecovery Free Notice Templates Library
                </Link>
                .
              </p>
            </section>

            {/* Section 11: FAQs */}
            <section
              id="heading-faqs"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  11
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  FAQs: Cold Storage Auction &amp; Agro-Dealer Notice Formats
                </h2>
              </div>
              <div className="space-y-3">
                {FAQS.map((faq) => (
                  <details
                    key={faq.q}
                    className="group rounded-xl border border-slate-200 bg-slate-50/70 open:bg-white open:border-red-200 transition-colors"
                  >
                    <summary className="flex items-center justify-between gap-4 p-4 cursor-pointer list-none font-bold text-xs sm:text-sm text-slate-900">
                      <span>{faq.q}</span>
                      <span className="text-[#DC2626] text-lg font-bold shrink-0 group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <div className="px-4 pb-4 text-xs sm:text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Section 12: Primary Statutory Authorities */}
            <section
              id="heading-sources"
              className="scroll-mt-28 bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 md:p-8 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#DC2626] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  12
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  Authoritative Bare Acts, State Rules &amp; Regulatory Portals
                </h2>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {PRIMARY_SOURCES.map((src) => (
                  <li key={src.url} className="flex items-start gap-2">
                    <span className="text-[#DC2626] font-bold mt-0.5">&bull;</span>
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="text-slate-800 hover:text-[#DC2626] underline underline-offset-2 transition-colors"
                    >
                      {src.title}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 pt-4 border-t border-slate-200 text-[11px] sm:text-xs text-slate-500 leading-relaxed">
                <strong>Editorial &amp; Legal Attribution:</strong> Drafted and vetted for B2B agricultural, cold-storage, and feed creditors by{" "}
                <strong className="text-slate-700">Anuj Anand Malik</strong> (Advocate &amp; Founder, AMA Legal Solutions) for LegalRecovery.in. Always verify State Cold Storage Rules (such as UP 1976 Act, West Bengal 1966 Act, or Gujarat/Bihar notifications) and exact Lot Receipt / Dealership Agreement arbitration clauses prior to public auction or court filing.
              </p>
            </section>
          </main>
        </div>
      </div>

      <RelatedRecoveryGuides />
    </div>
  );
}
