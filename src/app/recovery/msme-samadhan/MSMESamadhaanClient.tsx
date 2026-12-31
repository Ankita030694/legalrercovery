'use client';

import { useState } from "react";
import Link from "next/link";
import Script from "next/script";
import TableOfContents from "@/components/TableOfContents";
import Breadcrumbs from "@/components/Breadcrumbs";
import { PaymentModal } from "@/components/PaymentModal";
import StartNoticeBlock from "@/components/StartNoticeBlock";

// FAQ data for rendering and Schema
const faqs = [
  {
    question: "Is MSME Samadhaan closed to new cases?",
    answer: "New delayed payment applications now go to the MSME ODR portal at odr.msme.gov.in. The Samadhaan website carries a notice saying so. Samadhaan is still online for cases that were filed there earlier."
  },
  {
    question: "What is the official MSME ODR portal website?",
    answer: "The official website is https://odr.msme.gov.in. It is run by the Ministry of Micro, Small and Medium Enterprises, and its helpline number is 1800-123-1901."
  },
  {
    question: "Who can file a delayed payment case on the MSME ODR portal?",
    answer: "Only a micro or small enterprise with a Udyam Registration. The portal says medium enterprises cannot file, and neither can trading units registered under NIC codes 45, 46 and 47."
  },
  {
    question: "I filed on Samadhaan earlier. Do I need to file again?",
    answer: "Check the case on Samadhaan first, using the application or case number you got when you filed. The notice on the Samadhaan website is about new applications. If your case shows no progress, ask your state's Facilitation Council before filing again."
  },
  {
    question: "Do I need a purchase order to file on the MSME ODR portal?",
    answer: "No. The portal says an agreement, purchase order or work order is not necessary to file. Upload one if you have it, because it makes the claim easier to prove."
  },
  {
    question: "Can I claim several unpaid invoices in one application?",
    answer: "Yes. The portal lets you upload multiple invoices in one delayed payment application."
  },
  {
    question: "Must I send a legal notice before filing on the MSME ODR portal?",
    answer: "No. The portal says the law does not require one. Many suppliers still send a notice first, because it is quicker and may get the invoice paid without a case."
  },
  {
    question: "How much interest can I claim on a delayed MSME payment?",
    answer: "Section 16 of the MSMED Act allows compound interest, with monthly rests, at three times the bank rate notified by the RBI. It runs from the day after the payment was due."
  },
  {
    question: "How long does an MSME delayed payment case take?",
    answer: "Section 18(5) says a reference should be decided within 90 days. That is the target in the Act; the actual time depends on the Facilitation Council's workload."
  },
  {
    question: "How do I check my MSME ODR case status?",
    answer: "Log in to the MSME ODR portal and open your case. For a case filed on Samadhaan, check it on the Samadhaan website instead."
  },
  {
    question: "Can the buyer challenge an award from the Facilitation Council?",
    answer: "Yes, but under Section 19 of the MSMED Act the buyer must first deposit 75% of the awarded amount with the court."
  },
  {
    question: "Does LegalRecovery file cases on the MSME ODR portal?",
    answer: "Not as part of the ₹999 plan. The plan covers three legal notices to the buyer and a police complaint if all three are ignored. You can file on the ODR portal yourself with your Udyam login."
  }
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.legalrecovery.in"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Recovery",
      "item": "https://www.legalrecovery.in/recovery"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "MSME Samadhaan",
      "item": "https://www.legalrecovery.in/recovery/msme-samadhan"
    }
  ]
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "MSME Samadhaan: New Cases Now Go to the ODR Portal",
  "description": "New MSME delayed payment cases are filed on the MSME ODR portal, not Samadhaan. Who can file, what to keep ready, and what to do about a case already on Samadhaan.",
  "image": "https://www.legalrecovery.in/og-msme-samadhan.png",
  "author": {
    "@type": "Person",
    "name": "Anuj Anand Malik",
    "url": "https://www.linkedin.com/in/iamanujmalik/"
  },
  "publisher": {
    "@type": "Organization",
    "name": "LegalRecovery",
    "logo": {
      "@type": "ImageObject",
      "url": "https://www.legalrecovery.in/logo.png"
    }
  },
  "datePublished": "2026-06-06",
  "dateModified": "2026-12-22"
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Legal Notice for Delayed MSME Payment",
  "image": "https://www.legalrecovery.in/og-msme-samadhan.png",
  "brand": {
    "@type": "Brand",
    "name": "LegalRecovery"
  },
  "description": "Three advocate-drafted legal notices to a business buyer that has not paid an MSME supplier, sent by email and WhatsApp.",
  "offers": {
    "@type": "Offer",
    "url": "https://www.legalrecovery.in/recovery/msme-samadhan",
    "priceCurrency": "INR",
    "price": "999",
    "availability": "https://schema.org/InStock",
    "priceValidUntil": "2027-12-31"
  },
  "review": [
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Deepak Sharma"
      },
      "reviewBody": "We were struggling to recover ₹9,40,000 from a manufacturing buyer for over 5 months. LegalRecovery guided us on how to format our invoices, verified our Udyam details, and filed the case on the MSME Samadhan portal. Within 12 days of receiving the automated notice, the buyer settled our dues. Highly effective support!"
    },
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Rajesh Nair"
      },
      "reviewBody": "Our consulting firm had a milestone payment of ₹6,20,000 stuck with a client who raised fake delivery disputes. LegalRecovery helped us compile our emails, draft an affidavit, and file on the portal. The regional MSEFC conciliation summoned their board directors, who agreed to pay immediately. Truly professional service!"
    },
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Anil Jain"
      },
      "reviewBody": "A large brand delayed payments for our plastic molds shipment by 8 months. LegalRecovery drafted a notice citing the MSME Samadhan threat, and calculated our compound interest. The brand paid our principal and interest before we even completed portal submission. Excellent legal leverage!"
    },
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Sanjay Mehta"
      },
      "reviewBody": "We were facing payment defaults from a public sector buyer. LegalRecovery filed our petition on samadhaan.msme.gov.in. The official conciliation meetings under the MSEFC panel resolved our issues, clearing our ₹14,50,000 pending payments. Very satisfied!"
    },
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Radhika Sen"
      },
      "reviewBody": "Our advertising firm won an MSEFC award, but the buyer challenged it in court. LegalRecovery enforced the Section 19 provision, making them deposit 75% of the total amount. The buyer agreed to settle our dues immediately rather than block their funds. Brilliant result!"
    },
    {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "5"
      },
      "author": {
        "@type": "Person",
        "name": "Vinay Singhal"
      },
      "reviewBody": "A buyer raised a fake quality dispute to withhold payments. LegalRecovery’s team sent the notice, and I successfully contested the quality claims in the arbitration phase by presenting our pre-dispatch reports. The arbitrator ordered the buyer to clear all dues with penal interest. High quality support!"
    }
  ]
};

export default function MSMESamadhaanClient() {
  const [expandedFaqs, setExpandedFaqs] = useState<string[]>(['faq-0', 'faq-1']);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const toggleFaq = (index: number) => {
    const faqId = `faq-${index}`;
    setExpandedFaqs((prev) =>
      prev.includes(faqId) ? prev.filter((id) => id !== faqId) : [...prev, faqId]
    );
  };

  const tocSections = [
    { id: "what-changed", title: "What changed on MSME Samadhaan" },
    { id: "who-can-file", title: "Who can file on the ODR portal" },
    { id: "how-to-file", title: "How to file a new case" },
    { id: "old-samadhaan-cases", title: "If your case is already on Samadhaan" },
    { id: "after-filing", title: "What happens after you file" },
    { id: "legal-notice-first", title: "Sending a legal notice first" }
  ];

  const breadcrumbItems = [
    { label: "Recovery", href: "/recovery" },
    { label: "MSME Samadhaan", href: "/recovery/msme-samadhan" },
  ];

  return (
    <>
      <script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        id="review-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ ...reviewSchema, review: undefined }) }}
      />

      <div className="bg-[#F8F9FB] min-h-screen font-sans text-slate-800 text-left">
        
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#020617] text-white overflow-hidden py-24 md:py-44 border-b border-slate-900">
          <div className="absolute inset-0 bg-black opacity-40 z-10"></div>
          {/* Ambient Red Glow Decorative elements */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#DC2626] opacity-20 rounded-full -translate-x-1/2 -translate-y-1/2 z-0 blur-[100px]"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#DC2626] opacity-15 rounded-full translate-x-1/3 translate-y-1/3 z-0 blur-[100px]"></div>
          
          <div className="relative z-20 container mx-auto px-4 text-center">
            <span className="inline-block text-[#DC2626] text-xs md:text-sm font-black uppercase tracking-widest mb-4 bg-red-950/30 px-4 py-1.5 rounded-full border border-[#DC2626]/20">
              MSME delayed payments
            </span>
            <h1 className="text-3xl md:text-6xl font-black mb-6 leading-tight tracking-tight">
              MSME Samadhaan: New Cases Now Go to the <span className="text-[#DC2626]">ODR Portal</span>
            </h1>
            <p className="text-sm md:text-xl mb-8 md:mb-12 max-w-3xl mx-auto text-slate-300 leading-relaxed font-medium">
              The Samadhaan website now tells suppliers to file new delayed payment applications on the MSME ODR portal, odr.msme.gov.in. Cases you filed on Samadhaan earlier are still checked there.
            </p>
            <a
              href="https://odr.msme.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#DC2626] hover:bg-[#B91C1C] text-white font-extrabold py-4 px-8 md:py-5 md:px-12 rounded-xl transition-colors text-sm md:text-lg"
            >
              Open the MSME ODR portal
            </a>
          </div>
        </div>

        <StartNoticeBlock heading="Send the buyer a legal notice before you file" recoveryType="business-invoice" />

        <div className="w-full max-w-[1600px] mx-auto px-4 md:px-8 xl:px-12 py-10">
          <div className="mb-6">
            <Breadcrumbs items={breadcrumbItems} />
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_280px] xl:grid-cols-[280px_1fr_300px] gap-8 xl:gap-10 items-start mt-6">
            
            {/* Left Sidebar - TOC (Desktop) */}
            <div className="hidden lg:block sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto pr-2 scrollbar-hide">
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                <TableOfContents sections={tocSections} orientation="vertical" />
              </div>
            </div>

            {/* Main Content Area */}
            <div className="min-w-0">
              {/* TOC (Mobile) */}
              <div className="lg:hidden mb-6 sticky top-20 z-10 scale-90 origin-top">
                <TableOfContents sections={tocSections} />
              </div>

              <div className="bg-white p-6 md:p-12 rounded-3xl shadow-sm space-y-12 border border-slate-100">
                
                <section id="what-changed" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-5 border-b-2 border-[#DC2626] pb-2 inline-block">What changed on MSME Samadhaan</h2>
                  <div className="prose prose-base max-w-none text-slate-650 space-y-6">
                    <p className="text-sm md:text-base leading-relaxed">
                      MSME Samadhaan (also spelled Samadhan) was the government website where small suppliers reported buyers who had not paid them. The <a href="https://samadhaan.msme.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#DC2626] underline">Samadhaan website</a> now says that all new delayed payment applications are to be filed on the <a href="https://odr.msme.gov.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#DC2626] underline">MSME ODR portal</a>. ODR stands for online dispute resolution.
                    </p>
                    <p className="text-sm md:text-base leading-relaxed">
                      Your rights have not moved with the website. They come from Sections 15 to 19 of the MSMED Act, 2006, and the same Micro and Small Enterprises Facilitation Councils (MSEFCs) handle the cases.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-sm md:text-base text-slate-650">
                      <li><strong>New case:</strong> file on odr.msme.gov.in.</li>
                      <li><strong>Case already filed on Samadhaan:</strong> check it on samadhaan.msme.gov.in.</li>
                    </ul>
                  </div>
                </section>

                <section id="who-can-file" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-5 border-b-2 border-[#DC2626] pb-2 inline-block">Who can file on the ODR portal</h2>
                  <div className="prose prose-base max-w-none text-slate-650 space-y-6">
                    <p className="text-sm md:text-base leading-relaxed">
                      The portal&apos;s own FAQs set out these rules:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-sm md:text-base text-slate-650">
                      <li>You need a Udyam Registration, and you must be a micro or small enterprise.</li>
                      <li>Medium enterprises cannot file.</li>
                      <li>Trading units registered under NIC codes 45, 46 and 47 cannot file.</li>
                      <li>You should have been registered before the contract and the supply. Dues from before registration can be refused.</li>
                    </ul>
                    <p className="text-sm md:text-base leading-relaxed">
                      If you cannot use the portal, a legal notice and a civil recovery suit are still open to you. Our guide to <Link href="/msme-delayed-payment-recovery-samadhan-vs-legal-notice" className="font-semibold text-[#DC2626] underline">the MSME portal and a legal notice compared</Link> covers both routes.
                    </p>
                  </div>
                </section>

                <section id="how-to-file" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-5 border-b-2 border-[#DC2626] pb-2 inline-block">How to file a new case</h2>
                  <div className="prose prose-base max-w-none text-slate-650 space-y-6">
                    <ol className="list-decimal pl-6 space-y-2 text-sm md:text-base text-slate-650">
                      <li>Check that the payment is overdue. Under Section 15, the buyer must pay by the agreed date, which cannot be more than 45 days after accepting the goods or services. With no written agreement, the limit is 15 days.</li>
                      <li>Open odr.msme.gov.in and log in with your Udyam Registration.</li>
                      <li>Enter the buyer&apos;s details, the unpaid invoices and the interest you are claiming. You can add several invoices to one application.</li>
                      <li>Upload your documents, submit, and save the number you are given.</li>
                    </ol>
                    <p className="text-sm md:text-base leading-relaxed">
                      <strong>Keep these ready:</strong>
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-sm md:text-base text-slate-650">
                      <li>Udyam Registration certificate</li>
                      <li>The unpaid invoices</li>
                      <li>Proof of delivery, such as a signed challan, lorry receipt or email confirming the work</li>
                      <li>Purchase order, work order or agreement, if you have one. The portal says it is not compulsory.</li>
                      <li>Your payment reminders and any replies</li>
                      <li>A ledger showing what was paid and what is still due</li>
                    </ul>
                    <p className="text-sm md:text-base leading-relaxed">
                      For each screen in detail, read our <Link href="/msme-odr-portal-delayed-payment-guide" className="font-semibold text-[#DC2626] underline">MSME ODR portal guide</Link>. To work out the interest, use the <Link href="/tools/msme-delayed-payment-interest-calculator" className="font-semibold text-[#DC2626] underline">MSME delayed payment interest calculator</Link>.
                    </p>
                  </div>
                </section>

                <section id="old-samadhaan-cases" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-5 border-b-2 border-[#DC2626] pb-2 inline-block">If your case is already on Samadhaan</h2>
                  <div className="prose prose-base max-w-none text-slate-650 space-y-6">
                    <p className="text-sm md:text-base leading-relaxed">
                      Use the case status option on the Samadhaan website with the application or case number you received when you filed. The notice about the ODR portal is for new applications, so do not file the same invoices again without checking.
                    </p>
                    <p className="text-sm md:text-base leading-relaxed">
                      If the status has not changed for a long time, write to the Facilitation Council of your state with the case number and ask for the next date. The ODR portal lists the council addresses under Quick Links.
                    </p>
                  </div>
                </section>

                <section id="after-filing" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-5 border-b-2 border-[#DC2626] pb-2 inline-block">What happens after you file</h2>
                  <div className="prose prose-base max-w-none text-slate-650 space-y-6">
                    <ul className="list-disc pl-6 space-y-2 text-sm md:text-base text-slate-650">
                      <li><strong>Conciliation:</strong> the council, or an institution it appoints, tries to settle the matter between you and the buyer.</li>
                      <li><strong>Arbitration:</strong> if that fails, the dispute is decided and an award is made. It can be enforced like a court decree.</li>
                      <li><strong>Time limit:</strong> Section 18(5) sets a target of 90 days. Many cases take longer.</li>
                      <li><strong>If the buyer challenges the award:</strong> Section 19 makes them deposit 75% of the amount with the court first.</li>
                    </ul>
                    <p className="text-sm md:text-base leading-relaxed">
                      Interest under Section 16 is compounded monthly at three times the RBI bank rate, so the amount due grows while the buyer delays. Under Section 23, the buyer cannot deduct that interest from taxable income.
                    </p>
                  </div>
                </section>

                <section id="legal-notice-first" className="scroll-mt-32">
                  <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-5 border-b-2 border-[#DC2626] pb-2 inline-block">Sending a legal notice first</h2>
                  <div className="prose prose-base max-w-none text-slate-650 space-y-6">
                    <p className="text-sm md:text-base leading-relaxed">
                      The law does not require a legal notice before you file, and the ODR portal says so. It can still be the better first step. A notice puts the amount, the due date and the Section 16 interest in front of the buyer in writing, and gives them a deadline to pay before a case begins.
                    </p>
                    <p className="text-sm md:text-base leading-relaxed">
                      LegalRecovery sends three advocate-drafted notices, a week apart, by email and WhatsApp for ₹999 per opposing party. Our team verifies the facts before the first one goes out. Filing on the ODR portal is not part of this plan. If the notices do not work, you can file there yourself with your Udyam login, and the notices become part of your record.
                    </p>
                  </div>
                </section>

                {/* Reviews Section */}
                <section id="reviews-section" className="scroll-mt-32 border-t border-slate-100 pt-10">
                  <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-6">Client Reviews</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {reviewSchema.review.map((rev, idx) => (
                      <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between">
                        <p className="text-slate-650 text-xs sm:text-sm italic mb-4 leading-relaxed">
                          &quot;{rev.reviewBody}&quot;
                        </p>
                        <div className="flex items-center justify-between mt-auto">
                          <span className="font-extrabold text-slate-800 text-xs sm:text-sm">{rev.author.name}</span>
                          <div className="flex items-center gap-0.5 text-amber-500">
                            {[...Array(5)].map((_, i) => (
                              <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* FAQs Section */}
                <section id="faqs-section" className="scroll-mt-32 border-t border-slate-100 pt-10">
                  <h2 className="text-xl md:text-3xl font-black text-slate-900 mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {faqs.map((faq, index) => {
                      const isOpen = expandedFaqs.includes(`faq-${index}`);
                      return (
                        <div key={index} className="border border-slate-200/80 rounded-2xl overflow-hidden transition-all bg-white hover:border-slate-300">
                          <button
                            onClick={() => toggleFaq(index)}
                            className="w-full flex items-center justify-between p-5 text-left font-extrabold text-slate-900 hover:text-[#DC2626] transition-colors focus:outline-none text-xs sm:text-base"
                          >
                            <span>{faq.question}</span>
                            <span className="ml-4 flex-shrink-0 text-slate-400">
                              {isOpen ? (
                                <svg className="w-5 h-5 text-[#DC2626]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
                                </svg>
                              ) : (
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                                </svg>
                              )}
                            </span>
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5 pt-1 text-slate-650 text-xs sm:text-sm leading-relaxed border-t border-slate-100 bg-slate-50/50">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

              </div>
            </div>

            {/* Right Sidebar - CTA Cards */}
            <div className="hidden lg:block sticky top-24 space-y-6">
              
              {/* Quick Summary Card */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-left">
                <h3 className="text-sm font-black text-slate-900 mb-4 tracking-tight uppercase border-b border-slate-100 pb-2">
                  At a glance
                </h3>
                <ul className="space-y-3.5 text-xs font-bold text-slate-500">
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                    New cases: odr.msme.gov.in
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                    Earlier cases: samadhaan.msme.gov.in
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                    Who can file: micro and small enterprises
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                    Needed: Udyam Registration
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]" />
                    Steps: conciliation, then arbitration
                  </li>
                </ul>
              </div>

              {/* Legal Consultation Card */}
              <div className="bg-gradient-to-br from-[#111827] to-[#020617] text-white p-6 rounded-2xl shadow-md relative overflow-hidden border border-slate-900 text-left">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#DC2626] opacity-15 rounded-full blur-2xl pointer-events-none" />
                <h3 className="text-sm font-black mb-2 uppercase tracking-wide text-white">
                  Notice before you file
                </h3>
                <p className="text-[11px] text-slate-400 font-semibold mb-4 leading-relaxed">
                  Send the buyer three advocate-drafted legal notices for ₹999 per opposing party, by email and WhatsApp.
                </p>
                <button 
                  onClick={() => setIsPaymentModalOpen(true)}
                  className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-extrabold py-3 px-4 rounded-xl text-xs transition-colors cursor-pointer text-center block"
                >
                  Start for ₹999
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* Modal form */}
        <PaymentModal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} />

      </div>
    </>
  );
}
