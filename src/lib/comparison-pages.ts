import type { Metadata } from "next";

/**
 * Data for the comparison pages (LegalRecovery vs another provider or route).
 *
 * Rules for editing:
 * - Every fact about another provider must come from that provider's own public page, listed in
 *   `sources`, and `lastChecked` must be the date those pages were last read.
 * - ₹999 per opposing party is the only price we market. Speed Post and conciliation are optional
 *   add-ons and are never shown as part of the fee.
 * - No star ratings, recovery percentages or user counts.
 *
 * Text fields accept inline links written as [label](/path-or-url).
 */

export const COMPARISON_SITE = "https://www.legalrecovery.in";
export const COMPARISON_HUB_PATH =
  "/which-online-platforms-or-services-allow-you-to-draft-and-send-a-legal-notice-in-india";

export interface ComparisonSource {
  label: string;
  url: string;
}

export interface ComparisonRow {
  label: string;
  /** One value per column, in the same order as `columns`. */
  values: string[];
  /** 1-based indexes into `sources` that back the competitor values in this row. */
  refs?: number[];
}

export interface ComparisonSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ComparisonFaq {
  question: string;
  answer: string;
}

export interface ComparisonPageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  subtitle: string;
  breadcrumb: string;
  /** Shown on the page and used as the article date. */
  lastChecked: string;
  lastCheckedIso: string;
  quickAnswer: string[];
  tableTitle: string;
  /** First column is always LegalRecovery. */
  columns: string[];
  rows: ComparisonRow[];
  tableNote: string;
  sections: ComparisonSection[];
  otherBetter: { title: string; points: string[] };
  oursBetter: { title: string; points: string[] };
  faqs: ComparisonFaq[];
  sources: ComparisonSource[];
  disclosure: string;
  /** Shows the price and sign-up form under the page heading. */
  startBlockHeading?: string;
}

const LAST_CHECKED = "19 December 2026";
const LAST_CHECKED_ISO = "2026-12-19";

const OUR_PRICE = "₹999 per opposing party";
const OUR_COVERS = "3 notices sent a week apart, plus a police complaint if all 3 are ignored";
const OUR_DELIVERY = "Email and WhatsApp. Speed Post is an optional add-on (+₹450 per party)";
const OUR_PROMISE = "First notice sent within 24 hours of payment and complete details, or a full refund";
const OUR_DRAFTING = "An advocate-drafted format, filled in with the facts you give. Our team verifies the facts";

const DISCLOSURE_BASE =
  "This page is published by LegalRecovery, so we are one of the options being compared. We have tried to describe the other option fairly, using only what its own public pages say. Prices and terms change; check the linked pages before you decide.";

export const COMPARISON_PAGES: ComparisonPageData[] = [
  /* ------------------------------------------------------------------ */
  /* 1. LegalRecovery vs Vakilsearch                                     */
  /* ------------------------------------------------------------------ */
  {
    slug: "legalrecovery-vs-vakilsearch-legal-notice",
    metaTitle: "LegalRecovery vs Vakilsearch: Legal Notice Price Compared",
    metaDescription:
      "LegalRecovery vs Vakilsearch for a legal notice: ₹999 for 3 notices against ₹1,499 to ₹2,499 for one. Compare price, delivery, refund promise and follow-up.",
    keywords: [
      "legalrecovery vs vakilsearch",
      "vakilsearch legal notice",
      "vakilsearch legal notice price",
      "vakilsearch alternative",
      "vakilsearch legal notice fees",
    ],
    eyebrow: "Comparison",
    h1: "LegalRecovery vs Vakilsearch for a Legal Notice",
    subtitle:
      "Both send a legal notice online. The difference is what the fee covers: one notice, or a sequence of three with a police complaint at the end.",
    breadcrumb: "LegalRecovery vs Vakilsearch",
    lastChecked: LAST_CHECKED,
    lastCheckedIso: LAST_CHECKED_ISO,
    quickAnswer: [
      "Vakilsearch says a legal notice through it generally costs ₹1,499 to ₹2,499 and describes one notice sent by registered post.",
      "LegalRecovery charges ₹999 per opposing party for three notices a week apart, and a police complaint if all three are ignored.",
      "Choose Vakilsearch if you need a notice that is not about money, or a reply to a notice. Choose LegalRecovery if someone owes you money and you expect the first notice to be ignored.",
    ],
    tableTitle: "LegalRecovery vs Vakilsearch at a glance",
    columns: ["LegalRecovery", "Vakilsearch"],
    rows: [
      {
        label: "Price",
        values: [OUR_PRICE, "Generally ₹1,499 to ₹2,499, depending on complexity"],
        refs: [1],
      },
      {
        label: "What the fee covers",
        values: [OUR_COVERS, "One legal notice, drafted to your requirements and sent"],
        refs: [1],
      },
      {
        label: "If the notice is ignored",
        values: [
          "A second and a final notice are already included",
          "Follow-up notices are not listed on its legal notice page",
        ],
        refs: [1],
      },
      {
        label: "How it is sent",
        values: [OUR_DELIVERY, "Registered post, according to the process steps on its page"],
        refs: [1],
      },
      {
        label: "Speed promise",
        values: [OUR_PROMISE, "“Guaranteed 2-day delivery or 100% money-back, T&C apply”"],
        refs: [1],
      },
      {
        label: "Who prepares the notice",
        values: [OUR_DRAFTING, "The draft is created to the client's requirements"],
        refs: [1],
      },
      {
        label: "Kinds of notice",
        values: [
          "Money recovery only",
          "Many kinds of legal notice, and replies to notices you have received",
        ],
        refs: [1],
      },
      {
        label: "Tracking",
        values: [
          "A dashboard showing each notice and the date it was sent",
          "Tracking details and delivery updates",
        ],
        refs: [1],
      },
      {
        label: "Commission on money recovered",
        values: ["None", "None mentioned"],
        refs: [1],
      },
    ],
    tableNote:
      "Vakilsearch figures are taken from its own legal notice page. That page gives a price range, not a single price, so your quote may differ.",
    sections: [
      {
        id: "price",
        title: "Price: one notice or three",
        paragraphs: [
          "Vakilsearch's legal notice page says the cost “generally ranges from ₹1499 to ₹2499, depending on complexity”. Its process steps describe a single notice: a draft is prepared to your requirements and sent to the other party by registered post.",
          "LegalRecovery charges ₹999 for each person or company you are sending notices to. That fee covers three notices, sent a week apart, and a police complaint if all three are ignored. Worked out per notice, that is about ₹333.",
          "The fee is the same whether you are owed ₹10,000 or ₹10 lakh, and there is no commission on what you recover. The full breakdown is on our [legal notice charges](/legal-notice-charges) page.",
        ],
      },
      {
        id: "follow-up",
        title: "What happens when the first notice is ignored",
        paragraphs: [
          "This is the main practical difference. Many people who owe money do not respond to a first notice. They wait to see whether anything else happens.",
          "With a single-notice service, the next step is yours: pay for another notice, hire a lawyer, or file a case. With LegalRecovery, the second notice goes out a week after the first and gives four more days. The final notice follows a week later and gives 72 hours. If there is still no response, a police complaint is prepared and sent.",
          "You do not have to come back and pay again for any of those steps. Our guide on [what to do if a legal notice is ignored](/what-to-do-if-legal-notice-is-ignored-india) explains the options after that.",
        ],
      },
      {
        id: "delivery",
        title: "How the notice reaches the other side",
        paragraphs: [
          "Vakilsearch's page describes sending the notice by registered post. Post gives you a delivery receipt, and it takes a few days to arrive.",
          "LegalRecovery sends every notice by email and WhatsApp, so the other side usually sees it the same day. If you also want a paper copy to reach them, you can add Speed Post at checkout for ₹450 per party, which covers all three notices. It is optional.",
        ],
      },
      {
        id: "refund",
        title: "Speed and refund promises",
        paragraphs: [
          "Vakilsearch advertises “Guaranteed 2-day delivery or 100% money-back, T&C apply”. That is a clear promise, and its terms decide when it applies.",
          "LegalRecovery promises that your first notice is sent within 24 hours of payment and complete case details. If it is not, you can ask for a full refund. If our team cannot verify the facts of your case and no notice is sent, the fee is refunded too. The exact wording is in our [terms and conditions](/terms-and-conditions).",
        ],
      },
      {
        id: "drafting",
        title: "Who prepares the notice",
        paragraphs: [
          "Vakilsearch says the draft is created to the client's requirements. If your dispute is unusual, that kind of drafting can matter.",
          "LegalRecovery works differently, and it is worth being clear about it. Each notice is prepared from an advocate-drafted format for money recovery, filled in with the facts you give us. Our team checks those facts before anything is sent. An advocate does not individually customise each notice. That is what keeps the fee at ₹999 for three notices, and it suits a plain claim: a known person owes you a known amount.",
        ],
      },
    ],
    otherBetter: {
      title: "When Vakilsearch is the better choice",
      points: [
        "Your notice is not about money, for example a property, family or defamation matter.",
        "You have received a legal notice and need a reply drafted.",
        "Your dispute has unusual facts and you want the notice written around them.",
        "You want registered post as the main way the notice is delivered.",
      ],
    },
    oursBetter: {
      title: "When LegalRecovery is the better choice",
      points: [
        "Someone owes you money: a loan to a friend, an unpaid invoice, salary, or a deposit.",
        "You expect the first notice to be ignored and want the follow-ups already paid for.",
        "You want the other side to see the notice the same day, on email and WhatsApp.",
        "You want one fixed fee per party, decided before you start.",
      ],
    },
    faqs: [
      {
        question: "How much does a legal notice cost on Vakilsearch?",
        answer:
          "Vakilsearch's legal notice page says the cost generally ranges from ₹1,499 to ₹2,499, depending on complexity. That was the figure shown when we checked the page on 19 December 2026. It is a range, so confirm your own quote with Vakilsearch.",
      },
      {
        question: "Is LegalRecovery cheaper than Vakilsearch for a legal notice?",
        answer:
          "For money recovery, yes on the listed prices. LegalRecovery charges ₹999 per opposing party for three notices and a police complaint. Vakilsearch lists ₹1,499 to ₹2,499 and describes one notice. If you add Speed Post on LegalRecovery, that is ₹450 more per party.",
      },
      {
        question: "Does Vakilsearch send follow-up notices?",
        answer:
          "Its legal notice page describes one notice and does not list follow-up notices as part of the fee. If you need a second notice, ask Vakilsearch what it would cost.",
      },
      {
        question: "Can LegalRecovery send a notice for a property or family dispute?",
        answer:
          "No. LegalRecovery only handles money recovery: loans, unpaid invoices, salary and dues, deposits and refunds. For other kinds of notice, a general legal platform or a local advocate is the right choice.",
      },
      {
        question: "Which one has the better refund promise?",
        answer:
          "They promise different things. Vakilsearch advertises 2-day delivery or a 100% refund, subject to its terms. LegalRecovery promises that the first notice is sent within 24 hours of payment and complete details, or a full refund. Read both sets of terms before you rely on either.",
      },
    ],
    sources: [
      { label: "Vakilsearch: legal notice page", url: "https://vakilsearch.com/legal-notice" },
    ],
    disclosure: `${DISCLOSURE_BASE} Vakilsearch is a brand of its owner; LegalRecovery is not affiliated with it.`,
  },

  /* ------------------------------------------------------------------ */
  /* 2. LegalRecovery vs LawRato                                         */
  /* ------------------------------------------------------------------ */
  {
    slug: "legalrecovery-vs-lawrato-legal-notice",
    metaTitle: "LegalRecovery vs LawRato: Legal Notice Fees Compared",
    metaDescription:
      "LegalRecovery vs LawRato for a legal notice: a flat ₹999 for 3 notices against a fee set by the advocate. Compare cost, calls, delivery and what comes next.",
    keywords: [
      "legalrecovery vs lawrato",
      "lawrato legal notice fees",
      "lawrato legal notice",
      "lawrato alternative",
      "lawyer fees for legal notice",
    ],
    eyebrow: "Comparison",
    h1: "LegalRecovery vs LawRato for a Legal Notice",
    subtitle:
      "LawRato connects you with an advocate who sets the fee. LegalRecovery charges one flat fee and sends three notices. Here is how the two differ.",
    breadcrumb: "LegalRecovery vs LawRato",
    lastChecked: LAST_CHECKED,
    lastCheckedIso: LAST_CHECKED_ISO,
    quickAnswer: [
      "LawRato is a lawyer marketplace. Its legal notice package includes a 30-minute call with an advocate, a draft for your approval and dispatch by registered post. The package page we checked shows no price.",
      "LegalRecovery charges ₹999 per opposing party for three notices a week apart and a police complaint if all are ignored. No call with an advocate is included.",
      "Choose LawRato if you want to speak to an advocate and have the notice written for your situation. Choose LegalRecovery for a plain money claim where a fixed price and follow-ups matter more.",
    ],
    tableTitle: "LegalRecovery vs LawRato at a glance",
    columns: ["LegalRecovery", "LawRato"],
    rows: [
      {
        label: "Price",
        values: [
          OUR_PRICE,
          "No price on the package page we checked. Advocates on the platform quote their own fees; one public answer quotes ₹3,000 for a money recovery notice",
        ],
        refs: [1, 2],
      },
      {
        label: "What you get",
        values: [OUR_COVERS, "A 30-minute intro call, a draft for your approval, and dispatch of one notice"],
        refs: [1],
      },
      {
        label: "Speaking to an advocate",
        values: [
          "Not included. You can ask our team questions on WhatsApp",
          "Yes, a 30-minute intro call",
        ],
        refs: [1],
      },
      {
        label: "How it is sent",
        values: [OUR_DELIVERY, "Registered post, with the tracking number shared with you"],
        refs: [1],
      },
      {
        label: "Who prepares the notice",
        values: [OUR_DRAFTING, "The advocate you are matched with, finalised after your approval"],
        refs: [1],
      },
      {
        label: "If the notice is ignored",
        values: [
          "A second notice, a final notice and a police complaint are included",
          "Filing any case after the notice is not included in the package",
        ],
        refs: [1],
      },
      {
        label: "Satisfaction promise",
        values: [OUR_PROMISE, "“If you're not 100% happy with the service you purchased, we'll make it right”"],
        refs: [1],
      },
      {
        label: "Kinds of matter",
        values: ["Money recovery only", "Many areas of law, through advocates across India"],
        refs: [1],
      },
    ],
    tableNote:
      "The LawRato package we read is its tenant eviction legal notice service, which sets out what a notice package includes. Fees on a marketplace depend on the advocate, so ask for a quote.",
    sections: [
      {
        id: "how-they-work",
        title: "Two different models",
        paragraphs: [
          "LawRato is a marketplace. You are matched with an independent advocate, you speak to them, and they prepare the notice. Its legal notice package lists three steps: a 30-minute intro call, a draft that you approve, and dispatch by registered post with the tracking number shared with you.",
          "LegalRecovery is a single service with a fixed process. You fill in who owes you, how much and why. Our team verifies the facts, and three notices go out a week apart from an advocate-drafted format. You do not choose or speak to an individual advocate.",
        ],
      },
      {
        id: "fees",
        title: "Fees: quoted by the advocate, or fixed in advance",
        paragraphs: [
          "The LawRato package page we checked does not show a price. On a marketplace, the fee depends on the advocate, the city and the matter. As one public example, an advocate answering a money recovery question on LawRato wrote that his fee to send a legal notice is ₹3,000.",
          "LegalRecovery's fee is ₹999 for each person or company you are sending notices to. It covers all three notices and the police complaint, and it does not change with the amount you are owed. See [legal notice charges](/legal-notice-charges) for the breakdown.",
          "A quoted fee is not a bad thing. You are paying for an advocate's time and judgement on your facts. The point is to know which of the two you are buying.",
        ],
      },
      {
        id: "advice",
        title: "Advice and drafting",
        paragraphs: [
          "If you are unsure whether you have a claim, how strong it is, or what to demand, a call with an advocate is worth paying for. LawRato's package includes that call, and the notice is finalised only after you approve the draft.",
          "LegalRecovery does not include a consultation. It is built for claims that are already clear: a known person or business owes you a known amount and has stopped responding. The notice uses an advocate-drafted format with your facts filled in, and it is not individually customised by an advocate.",
        ],
      },
      {
        id: "after",
        title: "After the first notice",
        paragraphs: [
          "LawRato's package states that filing any case after the notice is not included. If the notice is ignored, you would agree the next step and its fee with the advocate. The advantage is that the same advocate already knows your matter.",
          "LegalRecovery includes the next steps in the same fee: a second notice a week later, a final notice a week after that, and a police complaint if all three are ignored. Court filing is not part of our service. Our guide on [what to do if a legal notice is ignored](/what-to-do-if-legal-notice-is-ignored-india) covers the routes after that.",
        ],
      },
      {
        id: "delivery",
        title: "Delivery",
        paragraphs: [
          "LawRato's package sends the notice by registered post and shares the tracking number. LegalRecovery sends each notice by email and WhatsApp, and you can add Speed Post for all three notices at ₹450 per party if you want a paper copy delivered as well.",
        ],
      },
    ],
    otherBetter: {
      title: "When LawRato is the better choice",
      points: [
        "You want to talk your situation through with an advocate before anything is sent.",
        "Your dispute is complicated, contested, or not about money.",
        "You want the same advocate to be available if the matter goes to court.",
        "You prefer to pick an advocate in your own city.",
      ],
    },
    oursBetter: {
      title: "When LegalRecovery is the better choice",
      points: [
        "Your claim is simple: a known amount owed by a known person or business.",
        "You want to know the full cost before you start.",
        "You want follow-up notices sent automatically if the first is ignored.",
        "You want the first notice out within 24 hours.",
      ],
    },
    faqs: [
      {
        question: "What are LawRato's legal notice fees?",
        answer:
          "The LawRato legal notice package page we checked on 19 December 2026 does not show a price. Advocates on the platform set their own fees. One public answer from an advocate on LawRato quotes ₹3,000 to send a money recovery notice. Ask for a quote for your own matter.",
      },
      {
        question: "Does LegalRecovery include a call with a lawyer?",
        answer:
          "No. The ₹999 fee covers three notices and a police complaint, not a consultation. You can ask our team questions on WhatsApp. If you need legal advice on whether you have a claim, speak to an advocate first.",
      },
      {
        question: "Is a notice from a marketplace advocate stronger than a LegalRecovery notice?",
        answer:
          "A notice written for your exact facts can address points a standard format does not, which helps in a complicated dispute. For a plain money claim, what usually matters more is that the notice is clear, reaches the other side, and is followed up. LegalRecovery's notices come from an advocate-drafted format and are followed by two more.",
      },
      {
        question: "What if the other side ignores the notice?",
        answer:
          "With LawRato's package, filing a case afterwards is not included, so you would agree the next step with your advocate. With LegalRecovery, a second and a final notice and a police complaint are already included in the fee.",
      },
      {
        question: "Can I use both?",
        answer:
          "Yes. Some people start with LegalRecovery's three notices because the cost is low and fixed, and consult an advocate only if the other side still does not pay. The notices and their dates then form part of the record your advocate works from.",
      },
    ],
    sources: [
      {
        label: "LawRato: tenant eviction legal notice package",
        url: "https://lawrato.com/legal-services/tenant-eviction-legal-notice",
      },
      {
        label: "LawRato: advocate's answer on sending a money recovery notice",
        url: "https://lawrato.com/recovery-legal-advice/to-send-a-legal-notice-for-money-recovery-267258",
      },
    ],
    disclosure: `${DISCLOSURE_BASE} LawRato is a brand of its owner; LegalRecovery is not affiliated with it.`,
  },

  /* ------------------------------------------------------------------ */
  /* 3. ₹299 vs ₹999                                                     */
  /* ------------------------------------------------------------------ */
  {
    slug: "cheap-legal-notice-299-vs-999",
    metaTitle: "₹299 Legal Notice vs ₹999: What Each Price Gets You",
    metaDescription:
      "A ₹299 legal notice from eDrafter or LegalPanel buys one notice by email or WhatsApp. ₹999 at LegalRecovery buys 3 notices and a police complaint. Compare.",
    keywords: [
      "₹299 legal notice",
      "cheap legal notice online",
      "cheapest legal notice online india",
      "edrafter legal notice",
      "legalpanel legal notice",
      "legal notice 299",
    ],
    eyebrow: "Price comparison",
    h1: "₹299 Legal Notice vs ₹999: What Do You Get?",
    subtitle:
      "The cheapest legal notices online cost ₹299. They are real, advocate-stamped notices. The question is whether one notice is enough for your case.",
    breadcrumb: "₹299 vs ₹999 legal notice",
    lastChecked: LAST_CHECKED,
    lastCheckedIso: LAST_CHECKED_ISO,
    quickAnswer: [
      "eDrafter's ZAPP notice and LegalPanel's notice both cost ₹299. Each is one notice, stamped by an advocate and sent digitally.",
      "LegalRecovery costs ₹999 per opposing party. That buys three notices a week apart and a police complaint if all three are ignored, which is about ₹333 per notice.",
      "If one notice is likely to settle it, ₹299 is the cheaper choice. If you expect to be ignored, ₹999 buys the whole sequence and a police complaint for about ₹100 more than three separate ₹299 notices, with the follow-up handled for you.",
    ],
    tableTitle: "₹299 notices and the ₹999 plan side by side",
    columns: ["LegalRecovery", "eDrafter ZAPP", "LegalPanel"],
    rows: [
      { label: "Price", values: [OUR_PRICE, "₹299", "₹299"], refs: [1, 2] },
      { label: "Number of notices", values: ["3, a week apart", "1", "1"], refs: [1, 2] },
      { label: "Cost per notice", values: ["About ₹333", "₹299", "₹299"], refs: [1, 2] },
      {
        label: "Who prepares it",
        values: [
          OUR_DRAFTING,
          "You draft it yourself through an automated form; an advocate reviews, seals and stamps it",
          "Drafted by a qualified advocate, stamped, and sent on official letterhead",
        ],
        refs: [1, 2],
      },
      {
        label: "How it is sent",
        values: [OUR_DELIVERY, "Email", "Email and WhatsApp"],
        refs: [1, 2],
      },
      {
        label: "If the notice is ignored",
        values: [
          "Second notice, final notice and a police complaint are included",
          "Follow-up notices are not listed",
          "Follow-up notices are not listed",
        ],
        refs: [1, 2],
      },
      {
        label: "Refund promise",
        values: [
          OUR_PROMISE,
          "No promise on the packages page; its site links a separate refund policy",
          "100% refund if the advocate finds the case legally unfit",
        ],
        refs: [1, 2],
      },
      {
        label: "Speed claimed",
        values: ["First notice within 24 hours", "Draft within 10 minutes", "Notice in 1 hour"],
        refs: [1, 2],
      },
      {
        label: "Other tiers",
        values: [
          "Optional add-ons only: Speed Post (+₹450) and a conciliation video call (+₹699)",
          "₹699 for an AI-drafted notice by email and WhatsApp; ₹2,499 for a customised notice with a free 20-minute consultation, sent by courier, email and WhatsApp",
          "₹199 for documents you submit yourself, such as RTI applications",
        ],
        refs: [1, 2],
      },
    ],
    tableNote:
      "Competitor details are from each provider's own page on the date shown. “Not listed” means the page does not mention it; it does not mean the provider refuses to do it.",
    sections: [
      {
        id: "what-299-buys",
        title: "What a ₹299 legal notice includes",
        paragraphs: [
          "Two providers list a ₹299 legal notice. eDrafter's ZAPP Legal Notice is self-drafted: you fill in an automated form, the draft is ready within about ten minutes, and an advocate reviews, seals and stamps it. It is delivered by email. eDrafter suggests it for low-value cases and quick, straightforward disputes.",
          "LegalPanel's ₹299 notice is drafted by an advocate, stamped, and sent on official letterhead to the recipient by email and WhatsApp. LegalPanel refunds the full payment if the advocate decides the case is legally unfit.",
          "Both are genuine notices at a very low price. Neither page lists a second notice, a paper copy by post at that price, or any step after the notice.",
        ],
      },
      {
        id: "what-999-buys",
        title: "What ₹999 includes at LegalRecovery",
        paragraphs: [
          "LegalRecovery charges ₹999 for each person or company you are sending notices to. The fee covers a sequence, not one document.",
        ],
        bullets: [
          "Day 0: a legal demand notice.",
          "Day 7: a second notice giving four more days.",
          "Day 14: a final notice giving 72 hours.",
          "Day 21: a police complaint, if all three notices are ignored.",
        ],
      },
      {
        id: "per-notice",
        title: "The per-notice maths",
        paragraphs: [
          "₹999 divided by three notices is about ₹333 each, which is ₹34 more per notice than the ₹299 services. Sending three separate ₹299 notices yourself would cost ₹897, so the gap for the whole sequence is about ₹100.",
          "For that difference, the follow-ups are scheduled for you, every notice refers back to the earlier ones, and the police complaint at the end is included. If you buy single notices, you have to come back, fill in the form again and keep track of the dates yourself.",
          "If your first notice works, the ₹299 option wins on cost by ₹700. So the real question is how likely the other side is to pay after one notice.",
        ],
      },
      {
        id: "delivery",
        title: "Delivery: digital only, or with post",
        paragraphs: [
          "At ₹299, both services deliver digitally: eDrafter by email, LegalPanel by email and WhatsApp. LegalRecovery's ₹999 also covers email and WhatsApp.",
          "If you want a paper copy to arrive as well, eDrafter's customised tier at ₹2,499 includes courier and a free 20-minute consultation with an advocate. On LegalRecovery, Speed Post is an optional add-on at ₹450 per party for all three notices.",
        ],
      },
      {
        id: "which",
        title: "How to choose",
        paragraphs: [
          "Think about the person who owes you. Someone who has simply forgotten, or who will be embarrassed by a formal letter, often pays after one notice. Someone who has been dodging your calls for months usually waits to see whether you follow through.",
          "For the first kind, a single ₹299 notice is a sensible start. For the second, a sequence that keeps going without you is usually what changes their mind. You can open a sample of the first notice from the price box further down this page, and the full process is on our [how it works](/how-it-works) page.",
        ],
      },
    ],
    otherBetter: {
      title: "When a ₹299 notice is the better choice",
      points: [
        "The amount is small and you want to spend as little as possible.",
        "You think one formal notice will be enough to get paid.",
        "You are comfortable drafting the notice yourself through a form (eDrafter ZAPP).",
        "Your notice is not about money. LegalRecovery only handles money recovery.",
      ],
    },
    oursBetter: {
      title: "When the ₹999 plan is the better choice",
      points: [
        "The other side has already ignored your calls and messages.",
        "You do not want to come back and pay again for a second notice.",
        "You want a police complaint prepared if the notices are ignored.",
        "You want every notice and its date in one place on a dashboard.",
      ],
    },
    faqs: [
      {
        question: "Is a ₹299 legal notice valid?",
        answer:
          "Yes. A legal notice does not become invalid because it is cheap. Both ₹299 services we checked say an advocate reviews or drafts the notice and stamps it. What differs between services is how the notice is prepared, how it is delivered and what happens afterwards.",
      },
      {
        question: "Which is the cheapest legal notice online in India?",
        answer:
          "Among the providers we checked on 19 December 2026, eDrafter's ZAPP notice and LegalPanel's notice were the cheapest at ₹299 each for a single notice. LegalRecovery is ₹999 per opposing party for three notices, which is about ₹333 per notice.",
      },
      {
        question: "Why does LegalRecovery cost more than ₹299?",
        answer:
          "Because the fee covers three notices sent a week apart and a police complaint if all three are ignored, not one notice. Per notice, the price is close to the ₹299 services.",
      },
      {
        question: "Can I start with a ₹299 notice and move to LegalRecovery later?",
        answer:
          "Yes. If a single notice from another provider is ignored, you can still start the three-notice sequence with LegalRecovery. Mention the earlier notice and its date in your case details.",
      },
      {
        question: "Do the ₹299 notices go by post?",
        answer:
          "Not at that price, on the pages we checked. eDrafter's ₹299 notice is delivered by email, and LegalPanel's by email and WhatsApp. eDrafter's ₹2,499 customised tier includes courier.",
      },
    ],
    sources: [
      { label: "eDrafter: legal notice packages", url: "https://www.edrafter.in/legal-notice/" },
      { label: "LegalPanel: home page and FAQs", url: "https://legalpanel.in/" },
    ],
    disclosure: `${DISCLOSURE_BASE} eDrafter and LegalPanel are brands of their owners; LegalRecovery is not affiliated with either.`,
  },

  /* ------------------------------------------------------------------ */
  /* 4. Flat fee vs success fee                                          */
  /* ------------------------------------------------------------------ */
  {
    slug: "flat-fee-vs-success-fee-money-recovery",
    metaTitle: "Recovery Agency Charges in India: 8% to 30% vs ₹999 Flat",
    metaDescription:
      "Recovery agency charges in India: published rates run from 8% to 30% of the amount recovered. Compare that with a ₹999 flat fee, with worked examples.",
    keywords: [
      "recovery agency charges india",
      "debt recovery agency fees",
      "flat fee vs success fee",
      "no recovery no fee india",
      "money recovery success fee",
      "debt recovery commission india",
    ],
    eyebrow: "Pricing models",
    h1: "Recovery Agency Charges in India: Success Fee vs Flat Fee",
    subtitle:
      "Recovery agencies usually charge a success fee: a share of what you get back. A flat fee costs little but you pay it whatever happens. The right choice depends on the amount.",
    breadcrumb: "Flat fee vs success fee",
    lastChecked: "22 December 2026",
    lastCheckedIso: "2026-12-22",
    quickAnswer: [
      "A flat fee is a fixed price paid upfront. LegalRecovery charges ₹999 per opposing party and takes no share of the money you recover.",
      "A success fee is a percentage paid only if money comes back. The published rates we found for business dues are 8% to 15% at DebtCollectionAgency.co.in (an indicative range) and 30% at FundRaksha Legal, with nothing upfront at either.",
      "On ₹50,000 recovered, 30% is ₹15,000 against ₹999. A success fee makes sense when you cannot risk any money upfront, or when you want an advocate to negotiate and go to court for you.",
    ],
    tableTitle: "Flat fee and success fee compared",
    columns: ["Flat fee (LegalRecovery)", "Success fee (FundRaksha Legal)"],
    rows: [
      { label: "Paid upfront", values: [OUR_PRICE, "₹0"], refs: [1] },
      {
        label: "Paid when money is recovered",
        values: ["Nothing more", "30% of the amount recovered"],
        refs: [1],
      },
      {
        label: "If nothing is recovered",
        values: ["You have spent ₹999", "No success fee is charged"],
        refs: [1],
      },
      {
        label: "Cost if ₹50,000 is recovered",
        values: ["₹999", "₹15,000"],
        refs: [1],
      },
      {
        label: "Cost if ₹5,00,000 is recovered",
        values: ["₹999", "₹1,50,000"],
        refs: [1],
      },
      {
        label: "What is done",
        values: [
          OUR_COVERS,
          "A legal notice within 24 hours, negotiation and settlement, and court if needed",
        ],
        refs: [1],
      },
      {
        label: "Going to court",
        values: [
          "Not part of the service",
          "The same advocate files the case and appears in court",
        ],
        refs: [1],
      },
      {
        label: "Court fees",
        values: ["Not applicable", "Borne by you if a case goes to court"],
        refs: [1],
      },
      {
        label: "Aimed at",
        values: [
          "Individuals and businesses owed money by a person or a company",
          "Businesses with unpaid invoices",
        ],
        refs: [1],
      },
    ],
    tableNote:
      "FundRaksha Legal is used as the example because it publishes one fixed rate. DebtCollectionAgency.co.in lists an indicative 8% to 15% on business dues, with court costs charged separately. Other agencies charge different percentages, so ask for the rate in writing before you sign.",
    sections: [
      {
        id: "how-each-works",
        title: "How each model works",
        paragraphs: [
          "With a flat fee, you pay a fixed amount for a defined piece of work. The provider is paid the same whether or not the other side pays you. LegalRecovery's fee is ₹999 per opposing party for three notices and a police complaint, with no commission on the money you recover.",
          "With a success fee, you pay nothing to start. The provider takes an agreed share of whatever is recovered. FundRaksha Legal states its fee as 30% of the amount recovered, with no retainer, no hourly billing and no fee to start. If a case goes to court, it says court fees are borne by the client.",
        ],
      },
      {
        id: "examples",
        title: "Worked examples",
        paragraphs: [
          "The cost of a success fee grows with the amount. The cost of a flat fee does not. These examples assume the full amount is recovered.",
        ],
        bullets: [
          "₹10,000 recovered: ₹999 flat fee, ₹800 at 8%, or ₹3,000 at 30%.",
          "₹50,000 recovered: ₹999 flat fee, ₹4,000 at 8%, or ₹15,000 at 30%.",
          "₹2,00,000 recovered: ₹999 flat fee, ₹16,000 at 8%, or ₹60,000 at 30%.",
          "₹10,00,000 recovered: ₹999 flat fee, ₹80,000 at 8%, or ₹3,00,000 at 30%.",
        ],
      },
      {
        id: "break-even",
        title: "Where the two cross over",
        paragraphs: [
          "At 30%, a success fee costs the same as ₹999 when the amount recovered is about ₹3,330. At 8%, the crossover is about ₹12,490. Above that, the flat fee is cheaper if you are paid.",
          "The other half of the sum is risk. With a flat fee, you lose ₹999 if nothing comes back. With a success fee, you lose nothing. So the honest comparison is this: are you willing to risk ₹999 to keep the other 30%?",
          "On a ₹50,000 claim, a success fee costs ₹14,001 more than the flat fee when the money is recovered. For most people that is worth a ₹999 risk. On a ₹4,000 claim, the difference is small and the risk-free option may suit you better.",
        ],
      },
      {
        id: "what-you-get",
        title: "The fee is not the only difference",
        paragraphs: [
          "The two models usually buy different amounts of work. A 30% fee at FundRaksha Legal covers a notice, negotiation with the buyer, and the same advocate filing the case and appearing in court if it comes to that. That is a much larger service than three notices.",
          "LegalRecovery's flat fee covers the notice stage only: three notices a week apart and a police complaint. Court is not part of it. Many disputes end at the notice stage, and for those the extra 30% buys nothing. For the ones that do not, you would need an advocate afterwards. Our guide on [what to do if a legal notice is ignored](/what-to-do-if-legal-notice-is-ignored-india) sets out those routes.",
          "A sensible order for many claims is to try the cheap fixed-fee step first, and move to a success-fee or retained advocate only if the notices do not work.",
        ],
      },
      {
        id: "check",
        title: "What to check before agreeing to a success fee",
        paragraphs: ["Ask for these in writing before you sign anything."],
        bullets: [
          "The percentage, and whether it applies to the amount claimed or the amount actually received.",
          "Who pays court fees, travel and other costs, and whether they are owed even if nothing is recovered.",
          "Whether the fee applies if the other side pays you directly after the agent gets involved.",
          "How long the agreement lasts and how you can end it.",
          "Whether the agent's methods are lawful. Recovery must never involve threats or harassment.",
        ],
      },
    ],
    otherBetter: {
      title: "When a success fee is the better choice",
      points: [
        "You cannot afford to lose any money upfront.",
        "The claim is a business invoice and you want someone to negotiate for you.",
        "You expect the matter to need a court case and want one advocate from start to finish.",
        "The amount is very small, close to the ₹3,330 crossover.",
      ],
    },
    oursBetter: {
      title: "When a flat fee is the better choice",
      points: [
        "The amount is more than a few thousand rupees and you want to keep all of it.",
        "You are an individual: a friend, tenant, employee or customer who is owed money.",
        "You want to know the full cost before you start.",
        "You want to try the notice stage first and decide about court later.",
      ],
    },
    faqs: [
      {
        question: "What does “no recovery, no fee” mean?",
        answer:
          "It means the provider charges a fee only if money is recovered, usually as a percentage of the amount. Check whether costs such as court fees are still payable by you. FundRaksha Legal, for example, charges 30% of the amount recovered and says court fees are borne by the client.",
      },
      {
        question: "How much do recovery agencies charge in India?",
        answer:
          "It varies, and many do not publish their rates. The two published rates we found and checked for business dues are an indicative 8% to 15% at DebtCollectionAgency.co.in and 30% at FundRaksha Legal, both taken from the amount recovered with nothing upfront. Court costs are extra at both. Always ask for the percentage and the other costs in writing.",
      },
      {
        question: "Does LegalRecovery take a commission on the money I recover?",
        answer:
          "No. The fee is ₹999 per opposing party and there is no commission, whatever amount you recover. Speed Post and a conciliation video call are optional add-ons with their own fixed prices.",
      },
      {
        question: "Is a flat fee refunded if I do not recover my money?",
        answer:
          "No. A flat fee pays for the work, not the result. LegalRecovery does refund the fee in full if the first notice is not sent within 24 hours of payment and complete details, or if our team cannot verify your case and no notice is sent.",
      },
      {
        question: "Can I use a flat-fee notice first and a success-fee service later?",
        answer:
          "Yes. Starting with three notices costs ₹999 and takes about three weeks. If the other side still does not pay, you can take the matter to a success-fee service or an advocate, and the notices become part of your record.",
      },
    ],
    sources: [
      { label: "FundRaksha Legal: fees and process", url: "https://legal.fundraksha.com/" },
      { label: "DebtCollectionAgency.co.in: pricing", url: "http://debtcollectionagency.co.in/pricing/" },
    ],
    disclosure: `${DISCLOSURE_BASE} FundRaksha and DebtCollectionAgency.co.in are brands of their owners; LegalRecovery is not affiliated with either.`,
    startBlockHeading: "Send a legal notice at a flat fee",
  },

  /* ------------------------------------------------------------------ */
  /* 5. Legal notice vs consumer court                                   */
  /* ------------------------------------------------------------------ */
  {
    slug: "legal-notice-vs-consumer-court-complaint",
    metaTitle: "Legal Notice vs Consumer Court Complaint: Which First?",
    metaDescription:
      "Legal notice vs consumer court complaint: what each costs, how long each takes and which to do first. Consumer court is free up to ₹5 lakh on e-Jagriti.",
    keywords: [
      "legal notice vs consumer court",
      "legal notice or consumer court first",
      "is legal notice necessary before consumer complaint",
      "consumer court complaint fees",
      "e-jagriti complaint fee",
    ],
    eyebrow: "Which route",
    h1: "Legal Notice vs Consumer Court Complaint: Which Comes First?",
    subtitle:
      "A legal notice is a demand. A consumer court complaint is a case. Most people send the notice first, and for good reasons, but it is not always the right order.",
    breadcrumb: "Legal notice vs consumer court",
    lastChecked: LAST_CHECKED,
    lastCheckedIso: LAST_CHECKED_ISO,
    quickAnswer: [
      "A legal notice asks the other side to pay or fix the problem by a deadline. It is quick and can end the matter without a case.",
      "A consumer court complaint asks a Consumer Commission to order a refund or compensation. Filing is free for claims up to ₹5 lakh and can be done online on e-Jagriti.",
      "Send a notice first in most cases. Go straight to the Commission if the two-year time limit is close. Consumer court only covers goods and services you bought, not loans to friends, salary or business invoices.",
    ],
    tableTitle: "Legal notice and consumer court complaint compared",
    columns: ["Legal notice (LegalRecovery)", "Consumer court complaint"],
    rows: [
      {
        label: "What it is",
        values: [
          "A formal written demand sent to the other side",
          "A case filed before a Consumer Commission",
        ],
      },
      {
        label: "Cost",
        values: [
          OUR_PRICE,
          "No filing fee below ₹5 lakh; ₹200 for ₹5 to 10 lakh; ₹400 for ₹10 to 20 lakh; ₹1,000 for ₹20 to 50 lakh",
        ],
        refs: [1],
      },
      {
        label: "Who can use it",
        values: [
          "Anyone owed money, including on loans, salary, deposits and invoices",
          "Consumers only: people who bought goods or services for their own use",
        ],
      },
      {
        label: "How it starts",
        values: [
          "Fill in the facts online; the first notice goes out within 24 hours",
          "File a complaint with documents, online on e-Jagriti or at the Commission",
        ],
        refs: [2],
      },
      {
        label: "How long it takes",
        values: [
          "About three weeks for all three notices",
          "The law aims for three months, or five if testing is needed. Many cases take longer",
        ],
      },
      {
        label: "Can it force payment?",
        values: [
          "No. It is a demand, and it creates a record",
          "Yes. The Commission's order is binding and can be enforced",
        ],
      },
      {
        label: "Time limit",
        values: [
          "None for sending a notice, but court time limits keep running",
          "Two years from the date the problem arose",
        ],
      },
      {
        label: "Do you need a lawyer?",
        values: ["No", "No. You can file and appear yourself"],
      },
    ],
    tableNote:
      "Consumer court fees are the filing fees set under the Consumer Protection Act, 2019. They do not include what you may spend on documents, travel or a lawyer if you choose to hire one.",
    sections: [
      {
        id: "difference",
        title: "The basic difference",
        paragraphs: [
          "A legal notice tells the other side what you are owed, why, and what you will do if they do not pay by a date. Nobody decides anything. Its strength is that it shows you are serious and creates a dated record.",
          "A consumer court complaint is a case. You file it before a District, State or National Consumer Commission, the other side has to respond, and the Commission can order a refund, a replacement, compensation and costs. Its strength is that the order is binding.",
        ],
      },
      {
        id: "is-notice-needed",
        title: "Is a legal notice required before a consumer complaint?",
        paragraphs: [
          "No. The Consumer Protection Act, 2019 does not make a legal notice a condition for filing a consumer complaint. You can file without one.",
          "People still send one first because it helps. Many companies settle when a formal notice arrives, which saves you the case. If they do not, the notice and their silence show the Commission that you gave them a fair chance.",
        ],
      },
      {
        id: "who-can-file",
        title: "Check whether consumer court covers your problem",
        paragraphs: [
          "Consumer Commissions hear disputes between a consumer and a seller or service provider. That covers defective products, refunds not paid, poor service, and unfair practices by companies such as airlines, builders, insurers, banks and online sellers.",
          "It does not cover every money dispute. These usually fall outside it:",
        ],
        bullets: [
          "Money you lent to a friend or relative.",
          "Unpaid salary or full-and-final dues from an employer.",
          "Invoices between two businesses, where the purchase was for commercial use.",
        ],
      },
      {
        id: "cost-and-time",
        title: "Cost and time",
        paragraphs: [
          "Filing in consumer court is cheap. There is no filing fee for claims below ₹5 lakh. The fee is ₹200 for ₹5 to 10 lakh, ₹400 for ₹10 to 20 lakh, ₹1,000 for ₹20 to 50 lakh, and ₹2,000 for ₹50 lakh to ₹1 crore. Complaints can be filed online on the government's e-Jagriti portal. Our [e-Jagriti guide](/e-jagriti-consumer-complaint-guide) walks through it.",
          "Time is the real cost. The Act says the Commission should try to decide a complaint within three months, or five months where goods need testing. In practice many complaints take much longer, with several hearing dates.",
          "A legal notice through LegalRecovery costs ₹999 per opposing party. The first notice goes out within 24 hours, and the full sequence of three notices takes about three weeks.",
        ],
      },
      {
        id: "which-first",
        title: "Which to do first",
        paragraphs: [
          "For most consumer problems, send the notice first. It is quick, and if it works you never need the case. If it does not, you file the complaint with a stronger record. Our guide on [how to file a consumer complaint](/how-to-file-consumer-complaint-india) covers the filing itself.",
          "There is one clear exception. A consumer complaint must be filed within two years of the date the problem arose. If you are close to that limit, file the complaint now. Sending notices does not stop the clock.",
          "If your dispute is not a consumer dispute at all, such as a personal loan or unpaid salary, consumer court is not available. A legal notice is the usual first step there, followed by a civil suit or another route if it is ignored. See [what to do if a legal notice is ignored](/what-to-do-if-legal-notice-is-ignored-india).",
        ],
      },
    ],
    otherBetter: {
      title: "When to go to consumer court directly",
      points: [
        "The two-year time limit is only weeks away.",
        "The company has already refused in writing, so a notice would add nothing.",
        "Your claim is below ₹5 lakh, you have the documents, and you have time for hearings.",
        "You need a binding order, for example for compensation the company will never offer.",
      ],
    },
    oursBetter: {
      title: "When to send a legal notice first",
      points: [
        "You want to give the other side a clear last chance to pay.",
        "The dispute is not a consumer dispute: a loan, salary, a deposit or a business invoice.",
        "You want something to happen this week, not after a hearing date.",
        "You want a dated record of your demand before you file anything.",
      ],
    },
    faqs: [
      {
        question: "Is a legal notice necessary before filing a consumer complaint?",
        answer:
          "No. The Consumer Protection Act, 2019 does not require a legal notice before a consumer complaint. It is still commonly sent, because many companies settle on receiving one, and it shows the Commission that you tried to resolve the matter first.",
      },
      {
        question: "How much does it cost to file a consumer court complaint?",
        answer:
          "There is no filing fee for claims below ₹5 lakh. The fee is ₹200 for ₹5 to 10 lakh, ₹400 for ₹10 to 20 lakh, ₹1,000 for ₹20 to 50 lakh and ₹2,000 for ₹50 lakh to ₹1 crore, rising to ₹7,500 above ₹10 crore.",
      },
      {
        question: "Can I file in consumer court for money I lent to a friend?",
        answer:
          "No. Consumer Commissions hear disputes about goods and services bought by a consumer. A personal loan is not one. The usual route is a legal notice followed by a civil suit for recovery, or a cheque bounce case if a cheque was dishonoured.",
      },
      {
        question: "How long do I have to file a consumer complaint?",
        answer:
          "Two years from the date the cause of action arose, which is usually the date of the defect, the refusal or the missed refund. The Commission can accept a late complaint only if you show sufficient cause for the delay.",
      },
      {
        question: "Can I send a legal notice and file a consumer complaint at the same time?",
        answer:
          "Yes. Nothing stops you doing both. If the time limit is close, file the complaint first and send the notice alongside it. If the company pays after the notice, you can withdraw or settle the complaint.",
      },
    ],
    sources: [
      {
        label: "Nyaaya: fee for making consumer complaints",
        url: "https://nyaaya.org/legal-explainer/fee-for-making-complaints/",
      },
      { label: "e-Jagriti: consumer complaint filing portal", url: "https://e-jagriti.gov.in/" },
    ],
    disclosure:
      "This page is published by LegalRecovery, which sells the legal notice service described here. It is general information, not legal advice for your case. Consumer court fees and rules are set by the government and can change; check the linked sources before you file.",
  },
];

export function getComparisonPage(slug: string): ComparisonPageData {
  const page = COMPARISON_PAGES.find((p) => p.slug === slug);
  if (!page) throw new Error(`Unknown comparison page: ${slug}`);
  return page;
}

export function comparisonMetadata(slug: string): Metadata {
  const page = getComparisonPage(slug);
  const url = `${COMPARISON_SITE}/${page.slug}`;
  const image = `${COMPARISON_SITE}/blog_money_recovery.png`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      type: "article",
      siteName: "LegalRecovery.in",
      locale: "en_IN",
      images: [{ url: image, width: 1200, height: 630, alt: page.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      site: "@legalrecoveryin",
      creator: "@legalrecoveryin",
      images: [image],
    },
  };
}

/** Strips [label](href) links down to their label, for JSON-LD text. */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
}

export function comparisonJsonLd(page: ComparisonPageData) {
  const url = `${COMPARISON_SITE}/${page.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: COMPARISON_SITE },
        {
          "@type": "ListItem",
          position: 2,
          name: "Compare legal notice services",
          item: `${COMPARISON_SITE}${COMPARISON_HUB_PATH}`,
        },
        { "@type": "ListItem", position: 3, name: page.breadcrumb, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.h1,
      description: page.metaDescription,
      mainEntityOfPage: url,
      image: `${COMPARISON_SITE}/blog_money_recovery.png`,
      author: { "@type": "Organization", name: "LegalRecovery", url: COMPARISON_SITE },
      publisher: {
        "@type": "Organization",
        name: "LegalRecovery",
        logo: { "@type": "ImageObject", url: `${COMPARISON_SITE}/logo.png` },
      },
      datePublished: page.lastCheckedIso,
      dateModified: page.lastCheckedIso,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: plainText(faq.answer) },
      })),
    },
  ];
}
