import { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ObjectId } from "mongodb";
import { getDbAndBucket } from "@/lib/mongodb";
import { SITE_URL, formatAltText } from "@/lib/site";
import { fitDescription, fitTitle, titleFits } from "@/lib/seo-text";
import { prepareArticle } from "@/lib/blog-article";
import { sectionHeadingsFor } from "@/lib/blog-section-headings";
import { pillarLinkForBlog } from "@/lib/blog-pillar-links";
import type { RecoveryType } from "@/lib/recoveryTypes";
import BlogPost from "@/components/blog/BlogPost";
import CompanyProfile from "@/components/blog/CompanyProfile";
import StartNoticeBlock from "@/components/StartNoticeBlock";

const AUTHOR = {
  name: "Anuj Anand Malik",
  role: "Founder, AMA Legal Solutions",
  bio: "Anuj Anand Malik, Founder of AMA Legal Solutions, is a trusted advocate, loan settlement expert, legal advisor, and banking lawyer. With over a decade of experience in loan settlement, corporate law, financial disputes, and compliance, he leads a result-driven law firm based in India that helps individuals, startups, and businesses achieve legal and financial stability.",
  image: "/anujbhiya.png",
  linkedInUrl: "https://www.linkedin.com/in/iamanujmalik/",
};

/** Posts that already bring in paying readers: price and sign-up form directly under the heading. */
const START_BLOCKS: Record<string, { heading: string; recoveryType: RecoveryType }> = {
  'employer-not-paying-fnf-legal-recovery': {
    heading: 'Send your employer a legal notice for unpaid full and final settlement',
    recoveryType: 'salary-employment',
  },
};

const DEFAULT_COVER = "/blog_money_recovery.png";
const imageUrl = (image?: { gridFsId?: string } | string | null): string =>
  typeof image === "string" ? image : image?.gridFsId ? `/api/blog/image/${image.gridFsId}` : "";
const coverUrl = (post: any): string => post.image || imageUrl(post.coverImage) || DEFAULT_COVER;
const publishedOn = (post: any): string => post.date || post.publishedAt || post.createdAt || "";
const indianDay = (value: string): string => new Date(value).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

const BLOG_TITLE_OVERRIDES: Record<string, string> = {
  "best-money-recovery-platform-india-2027":
    "Best Money Recovery Platform in India: 2027 Guide",
  "flipkart-amazon-open-box-delivery-otp-defective-refund-denied-recovery":
    "Flipkart/Amazon Open Box Delivery Refund Denied: Fix",
  "subcontractor-retention-money-recovery-pay-when-paid-clause-india":
    "Subcontractor Retention Money Recovery Guide India",
  "amazon-flipkart-refund-initiated-not-credited-bank-arn-rrn-rbi-compensation":
    "Refund Initiated (ARN/RRN) Not in Bank? Recovery Steps",
  "msme-odr-portal-vs-order-37-summary-suit-unpaid-invoice-recovery":
    "MSME ODR vs Order 37 Summary Suit: Invoice Recovery",
  "amazon-flipkart-meesho-seller-payment-hold-account-deactivation-recovery":
    "Amazon & Flipkart Seller Payment Hold Payout Recovery",
  "section-43bh-income-tax-msme-45-day-payment-recovery-legal-notice":
    "Section 43B(h) & MSME 45-Day Invoice Recovery Playbook",
  "recover-split-rent-deposit-bills-from-ex-flatmate-roommate-india":
    "Recover Rent, Bills & Deposit from Flatmate in India",
  "client-withholding-final-milestone-invoice-fake-quality-dispute-recovery":
    "Client Holding Invoice Citing Quality Issues: Recovery",
  "borrower-blocked-on-whatsapp-changed-address-money-recovery":
    "Borrower Blocked You or Moved? Legal Notice & Recovery",
  "recover-unpaid-salary-fnf-insolvent-shutting-down-startup-directors":
    "Recover Unpaid Startup Salary & FNF: Legal Action",
  "friendly-loan-cheque-bounce-account-closed-stop-payment-recovery":
    "Friendly Loan Cheque Bounce Recovery: Section 138 Guide",
  "new-labour-code-2-day-fnf-settlement-rule-recover-delayed-salary":
    "New Labour Code 2-Day FnF Rule: Recover Delayed Salary",
  "sent-money-to-wrong-upi-id-bank-account-section-72-recovery-india":
    "Wrong UPI/NEFT Transfer: Legal Money Recovery Guide",
  "flight-overbooked-denied-boarding-6-hour-delay-dgca-20000-compensation":
    "Denied Boarding & 6-Hour Delay: Claim ₹20,000 DGCA Pay",
  "amazon-ofm-flipkart-empty-box-wrong-item-investigation-rejected-refund":
    "Amazon OFM or Flipkart Refund Rejected? Legal Guide",
  "absconding-employee-tag-bgv-threat-fnf-recovery-india":
    "Absconding Tag & BGV Blacklist Threat: FNF Recovery",
  "boss-not-paying-salary-what-to-do-india":
    "Boss Not Paying Salary in India? Recover Unpaid Wages",
  "file-consumer-complaint-against-amazon-no-refund":
    "Amazon Not Refunding You? File a Consumer Complaint",
  // The stored title is also the page heading, so the search title is worded differently
  "choose-right-lawyer-legal-notice-india":
    "Choosing the Right Lawyer for a Legal Notice in India",
};

/** A questions heading that names the post, so no two posts share it. Stays within 70 characters. */
function faqHeadingFor(heading: string): string {
  if (heading.length <= 64) return `FAQs: ${heading}`;
  const lead = heading.split(/:\s|\s[-–—|]\s/)[0];
  if (lead.length >= 12 && lead.length <= 64) return `FAQs: ${lead}`;
  return `FAQs: ${heading.slice(0, 64).replace(/\s+\S*$/, "")}`;
}

/** Shorter page headings (h1) for posts whose stored title runs past 70 characters. */
const BLOG_HEADING_OVERRIDES: Record<string, string> = {
  "send-legal-notice-10-minutes": "Send a Legal Notice in 10 Minutes and Reclaim Unpaid Dues",
  "notice-for-consumer-complaint-guide": "How to Draft a Notice for a Consumer Complaint: Legal Guide",
  "whatsapp-legal-notice-solutions-for-recovery": "WhatsApp Legal Notice for Recovery: The Indian Guide",
  "recover-money-legally-in-india": "Recover FNF From a Previous Employer in India: Legal Guide",
};

/**
 * The cover as a 1200px picture from the image optimizer. Stored covers run to 1.5 MB, which is
 * too heavy for link previews (WhatsApp drops large ones) and for crawlers.
 */
const shareImageUrl = (cover: string): string =>
  cover.startsWith("http")
    ? cover
    : `${SITE_URL}/_next/image?url=${encodeURIComponent(cover)}&w=1200&q=75`;

const BLOG_DESCRIPTION_OVERRIDES: Record<string, string> = {
  "flipkart-amazon-open-box-delivery-otp-defective-refund-denied-recovery":
    "Flipkart or Amazon rejected your return claiming Open Box Delivery OTP was shared? Learn the legal steps to recover your refund with compensation.",
  "amazon-flipkart-refund-initiated-not-credited-bank-arn-rrn-rbi-compensation":
    "Amazon or Flipkart refund initiated but not credited to your bank account? Learn how to recover your money plus ₹100/day RBI delay compensation.",
  "msme-odr-portal-vs-order-37-summary-suit-unpaid-invoice-recovery":
    "MSME Samadhaan, Order 37 summary suit, or Commercial Court? Compare recovery timelines, costs, and execution for overdue business invoices.",
  "section-43bh-income-tax-msme-45-day-payment-recovery-legal-notice":
    "Buyer delaying MSME invoice past 45 days? Use Section 43B(h) tax disallowance and 3x RBI interest in your legal notice to recover dues quickly.",
  "borrower-blocked-on-whatsapp-changed-address-money-recovery":
    "Debtor blocked you on WhatsApp or changed address? Learn how Supreme Court e-service rules and Order 38 Rule 5 CPC can help freeze their assets.",
  "recover-split-rent-deposit-bills-from-ex-flatmate-roommate-india":
    "Flatmate moved out leaving unpaid rent or took your deposit refund? Learn legal remedies to recover your shared dues and Splitwise bills in India.",
  "best-money-recovery-platform-india-2027":
    "Compare top money recovery routes in India for salary, refunds, rent, and invoices in 2027. Find the right legal forum and next steps for your claim.",
  "client-withholding-final-milestone-invoice-fake-quality-dispute-recovery":
    "Client withholding final invoice payment citing false quality issues? Learn how to legally recover 100% of your business dues under Indian law.",
};

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const { db } = await getDbAndBucket("fs");
  
  let blog = await db.collection("blogs").findOne({ slug: slug.toLowerCase() });

  if (!blog && ObjectId.isValid(slug)) {
    blog = await db.collection("blogs").findOne({ _id: new ObjectId(slug) });
  }

  if (!blog) {
    return {
      title: "Article Not Found | LegalRecovery",
      description: "The requested legal article could not be found."
    };
  }

  const slugKey = (blog.slug || slug || "").toLowerCase();
  const overrideTitle = BLOG_TITLE_OVERRIDES[slugKey];
  let pageTitle: string;
  if (overrideTitle) {
    pageTitle = overrideTitle;
  } else {
    const rawTitle = blog.metaTitle || blog.title || "Legal Article";
    const branded = `${rawTitle} | LegalRecovery`;
    // The site name is added only where the whole title still fits a search result
    pageTitle =
      !rawTitle.toLowerCase().includes("legalrecovery") && titleFits(branded) ? branded : fitTitle(rawTitle);
  }

  const overrideDesc = BLOG_DESCRIPTION_OVERRIDES[slugKey];
  const rawMetaDescription =
    overrideDesc || blog.metaDescription || blog.subtitle || blog.subtitleKeywords || "";
  const metaDescription = fitDescription(rawMetaDescription);

  const absoluteImageUrl = shareImageUrl(coverUrl(blog));
  const postUrl = `${SITE_URL}/blog/${blog.slug}`;
  const imageAlt = formatAltText(blog.imageAlt || blog.title || pageTitle);

  return {
    title: pageTitle,
    description: metaDescription,
    alternates: {
      canonical: `/blog/${blog.slug}`,
      ...(blog.slug === "koi-paisa-na-de-to-kya-kare"
        ? {
            languages: {
              "en-IN": `${SITE_URL}/blog/koi-paisa-na-de-to-kya-kare`,
              "hi-IN": `${SITE_URL}/hi/udhar-paisa-wapas-kaise-le`,
              "x-default": `${SITE_URL}/blog/koi-paisa-na-de-to-kya-kare`,
            },
          }
        : blog.slug === "legal-notice-kaise-bheje-step-by-step-guide"
        ? {
            languages: {
              "en-IN": `${SITE_URL}/blog/legal-notice-kaise-bheje-step-by-step-guide`,
              "hi-IN": `${SITE_URL}/hi/legal-notice-kaise-bheje`,
              "x-default": `${SITE_URL}/blog/legal-notice-kaise-bheje-step-by-step-guide`,
            },
          }
        : {}),
    },
    openGraph: {
      title: pageTitle,
      description: metaDescription,
      url: postUrl,
      type: "article",
      siteName: "LegalRecovery.in",
      locale: "en_IN",
      images: [
        {
          url: absoluteImageUrl,
          alt: imageAlt,
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: metaDescription,
      site: "@legalrecoveryin",
      creator: "@legalrecoveryin",
      images: [absoluteImageUrl],
    }
  };
}

export default async function BlogDetailPage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const { db } = await getDbAndBucket("fs");

  let blogDoc = await db.collection("blogs").findOne({ slug: slug.toLowerCase() });

  // If not found by slug, check if the parameter is a valid MongoDB ObjectId
  if (!blogDoc && ObjectId.isValid(slug)) {
    blogDoc = await db.collection("blogs").findOne({ _id: new ObjectId(slug) });
    if (blogDoc && blogDoc.slug) {
      redirect(`/blog/${blogDoc.slug}`);
    }
  }

  if (!blogDoc) {
    notFound();
  }

  const storedTitle: string = blogDoc.title || "Untitled Article";
  // The visible heading; the stored title is still what the article body is checked against
  const title: string = BLOG_HEADING_OVERRIDES[(blogDoc.slug || "").toLowerCase()] || storedTitle;
  const subtitle: string = blogDoc.subtitle || blogDoc.subtitleKeywords || "";
  const cover = coverUrl(blogDoc);
  const publishedAt = publishedOn(blogDoc);
  const updatedAt: string = blogDoc.updatedAt || "";

  const metaDescription: string = blogDoc.metaDescription || subtitle;
  const description = fitDescription(BLOG_DESCRIPTION_OVERRIDES[blogDoc.slug.toLowerCase()] || metaDescription);

  const faqs: { question: string; answer: string }[] = (blogDoc.faqs || [])
    .map((faq: any) => ({ question: faq.question || "", answer: faq.answer || "" }))
    .filter((faq: { question: string; answer: string }) => faq.question && faq.answer);
  const { html, sections } = prepareArticle(
    blogDoc.description || blogDoc.content || "",
    storedTitle,
    sectionHeadingsFor((blogDoc.slug || "").toLowerCase()),
  );

  // Fetch candidate blogs and pick the 4 most topically relevant articles
  const candidateDocs = await db
    .collection("blogs")
    .find(
      { slug: { $ne: blogDoc.slug } },
      {
        projection: {
          title: 1,
          subtitle: 1,
          subtitleKeywords: 1,
          metaDescription: 1,
          image: 1,
          coverImage: 1,
          date: 1,
          publishedAt: 1,
          createdAt: 1,
          slug: 1,
        },
      }
    )
    .sort({ createdAt: -1, _id: -1 })
    .limit(60)
    .toArray();

  const stopWords = new Set([
    "the", "and", "for", "with", "from", "how", "what", "when", "where", "why",
    "can", "you", "your", "india", "indian", "legal", "recovery", "guide", "steps",
    "complete", "online", "action", "after", "without", "under", "into", "over",
  ]);
  const currentTokens = new Set(
    `${title} ${subtitle} ${description}`
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !stopWords.has(w))
  );

  const scoredDocs = candidateDocs
    .map((doc, idx) => {
      const text = `${doc.title || ""} ${doc.subtitle || doc.subtitleKeywords || ""} ${doc.metaDescription || ""}`.toLowerCase();
      let score = 0;
      for (const token of currentTokens) {
        if (text.includes(token)) score += 2;
      }
      // Slight boost for newer posts to ensure fresh crawl discovery
      score += Math.max(0, (30 - idx) * 0.05);
      return { doc, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map((item) => item.doc);

  const relatedBlogs = scoredDocs.map((post) => ({
    slug: post.slug,
    title: post.title || "Untitled Article",
    subtitle: post.subtitle || post.subtitleKeywords || "",
    image: coverUrl(post),
    date: publishedOn(post),
  }));

  const postUrl = `${SITE_URL}/blog/${blogDoc.slug}`;
  const absoluteImageUrl = cover.startsWith("http") ? cover : `${SITE_URL}${cover}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": postUrl,
    },
    "headline": title,
    "description": description,
    "image": absoluteImageUrl,
    "datePublished": blogDoc.publishedAt || blogDoc.createdAt || new Date().toISOString(),
    "dateModified": blogDoc.updatedAt || blogDoc.publishedAt || blogDoc.createdAt || new Date().toISOString(),
    "author": {
      "@type": "Person",
      "name": "Anuj Anand Malik",
      "url": "https://www.linkedin.com/in/iamanujmalik/",
    },
    "publisher": {
      "@type": "Organization",
      "name": "LegalRecovery",
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/lrlogo.svg`,
      },
    },
  };

  const faqSchema = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  } : null;

  const pillar = pillarLinkForBlog(blogDoc.slug);
  const startBlock = START_BLOCKS[blogDoc.slug];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <BlogPost
        post={{
          slug: blogDoc.slug,
          title,
          subtitle,
          date: publishedAt,
          updated: updatedAt && publishedAt && indianDay(updatedAt) > indianDay(publishedAt) ? indianDay(updatedAt) : undefined,
          image: cover,
          imageAlt: blogDoc.imageAlt,
          infographic: imageUrl(blogDoc.infographicImage),
          infographicAlt: blogDoc.infographicAlt,
          references: blogDoc.references,
          aiAssisted: blogDoc.aiAssisted === true,
        }}
        html={html}
        sections={sections}
        author={AUTHOR}
        faqs={faqs}
        faqHeading={faqHeadingFor(title)}
        related={relatedBlogs}
        searches={(blogDoc.popularSearches || []).map((text: string) => ({ text: text.replace(/^#/, "").trim() }))}
        notice={startBlock && <StartNoticeBlock {...startBlock} />}
        intro={pillar && (
          <p className="rounded-xl border border-red-100 bg-red-50/60 px-4 py-3 text-sm font-medium text-gray-700">
            {pillar.lead}{" "}
            <Link href={pillar.href} className="font-bold text-[#DC2626] underline">
              {pillar.anchor}
            </Link>
            .
          </p>
        )}
        company={<CompanyProfile />}
        topClass="pt-24 md:pt-28"
      />
    </>
  );
}
