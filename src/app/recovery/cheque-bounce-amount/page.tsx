import { Metadata } from "next";
import ChequeBounceAmountClient from "./ChequeBounceAmountClient";

export const metadata: Metadata = {
  title: "Cheque Bounce Legal Notice Online | LegalRecovery",
  description: "Has a cheque bounced? Check your 30-day deadline to send a legal notice, what a Section 138 notice must say, and what happens after the 15 days to pay.",
  keywords: [
    "cheque bounce legal notice online",
    "recover bounced cheque amount",
    "section 138 ni act cheque bounce",
    "legal notice for cheque bounce timeline",
    "cheque bounce recovery lawyer",
    "order 37 cpc cheque bounce recovery",
    "interim compensation section 143a",
    "magistrate court cheque bounce case",
    "cheque return memo insufficient funds",
    "negotiable instruments act section 138",
    "cheque bounce penalty double amount"
  ],
  alternates: {
    canonical: 'https://www.legalrecovery.in/recovery/cheque-bounce-amount',
  },
  openGraph: {
    title: "Cheque Bounce Legal Notice Online | LegalRecovery",
    description: "Has a cheque bounced? Check your 30-day deadline to send a legal notice, what a Section 138 notice must say, and what happens after the 15 days to pay.",
    url: "https://www.legalrecovery.in/recovery/cheque-bounce-amount",
    type: "article",
    siteName: "LegalRecovery.in",
    locale: "en_IN",
    images: [
      {
        url: "https://www.legalrecovery.in/blog_money_recovery.png",
        width: 1200,
        height: 630,
        alt: "Cheque Bounce Legal Notice Online | LegalRecovery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cheque Bounce Legal Notice Online | LegalRecovery",
    description: "Has a cheque bounced? Check your 30-day deadline to send a legal notice, what a Section 138 notice must say, and what happens after the 15 days to pay.",
    site: "@legalrecoveryin",
    creator: "@legalrecoveryin",
    images: ["https://www.legalrecovery.in/blog_money_recovery.png"],
  },
};

export default function ChequeBounceAmountPage() {
  return <ChequeBounceAmountClient />;
}
