import { Metadata } from "next";
import OnlineLegalNoticeClient from "./OnlineLegalNoticeClient";

export const metadata: Metadata = {
  title: "Online Legal Notice Services in India: Process & Law",
  description: "Online legal notice service in India: send an advocate-drafted notice by WhatsApp and email under Section 63 BSA, with optional Speed Post. Flat ₹999 fee.",
  keywords: [
    "online legal notice",
    "send legal notice online",
    "legal notice online",
    "online notice",
    "how to check legal notice online",
    "online legal notice for recovery of money",
    "WhatsApp legal notice validity",
    "Section 63 BSA certificate",
    "digital legal notice service"
  ],
  alternates: {
    canonical: 'https://www.legalrecovery.in/online-legal-notice',
  },
  openGraph: {
    title: "Online Legal Notice Services in India: Process & Law",
    description: "Online legal notice service in India: send an advocate-drafted notice by WhatsApp and email under Section 63 BSA, with optional Speed Post. Flat ₹999 fee.",
    url: "https://www.legalrecovery.in/online-legal-notice",
    type: "article",
    siteName: "LegalRecovery.in",
    locale: "en_IN",
    images: [
      {
        url: "https://www.legalrecovery.in/blog_money_recovery.png",
        width: 1200,
        height: 630,
        alt: "Online Legal Notice Services in India: Process & Law",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Legal Notice Services in India: Process & Law",
    description: "Online legal notice service in India: send an advocate-drafted notice by WhatsApp and email under Section 63 BSA, with optional Speed Post. Flat ₹999 fee.",
    site: "@legalrecoveryin",
    creator: "@legalrecoveryin",
    images: ["https://www.legalrecovery.in/blog_money_recovery.png"],
  },
};

export default function OnlineLegalNoticePage() {
  return <OnlineLegalNoticeClient />;
}
