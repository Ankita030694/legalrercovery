import { Metadata } from "next";
import FriendlyLoanRecoveryClient from "./FriendlyLoanRecoveryClient";

export const metadata: Metadata = {
  title: "Legal Notice to Recover Money from Friend in India",
  description: "Friend or relative not returning money lent via UPI or cash? Send an advocate-drafted legal notice for friendly loan recovery and settle within 15 days.",
  keywords: [
    "legal notice for recovery of money from friend",
    "how to recover money lent to a friend in india",
    "friendly loan recovery legal notice format",
    "friend not returning money legal action india",
    "recover money from friend using upi whatsapp proof"
  ],
  alternates: {
    canonical: "https://www.legalrecovery.in/legal-notice-to-recovery-my-loan-from-friend",
  },
  openGraph: {
    title: "Legal Notice to Recover Money from Friend in India",
    description: "Recover personal loans given to a friend or relative using UPI receipts, WhatsApp chats, and an Advocate Legal Notice.",
    url: "https://www.legalrecovery.in/legal-notice-to-recovery-my-loan-from-friend",
    type: "article",
    siteName: "LegalRecovery.in",
    locale: "en_IN",
    images: [
      {
        url: "https://www.legalrecovery.in/blog_money_recovery.png",
        width: 1200,
        height: 630,
        alt: "Legal Notice to Recover Money from Friend in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Legal Notice to Recover Money from Friend in India",
    description: "Recover personal loans given to a friend or relative using UPI receipts, WhatsApp chats, and an Advocate Legal Notice.",
    site: "@legalrecoveryin",
    creator: "@legalrecoveryin",
    images: ["https://www.legalrecovery.in/blog_money_recovery.png"],
  },
};

export default function FriendlyLoanRecoveryPage() {
  return <FriendlyLoanRecoveryClient />;
}
