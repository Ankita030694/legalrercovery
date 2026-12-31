import { Metadata } from "next";
import WrongfulTerminationClient from "./WrongfulTerminationClient";

export const metadata: Metadata = {
  title: "Legal Notice to Employer for Illegal Termination",
  description: "Fired without cause, put on fake PIP, or forced to resign? Send an advocate-drafted legal notice for wrongful termination and claim full severance pay.",
  keywords: [
    "legal notice to employer for illegal termination",
    "legal notice for wrongful termination india",
    "forced resignation legal action india",
    "illegal termination without notice compensation",
    "how to claim severance pay from employer",
    "fake pip termination legal remedy",
    "industrial disputes act retrenchment compensation"
  ],
  alternates: {
    canonical: 'https://www.legalrecovery.in/legal-notice-wrongful-termination-unpaid-notice-period-salary',
  },
  openGraph: {
    title: "Legal Notice to Employer for Illegal Termination",
    description: "Fired suddenly without cause or forced to resign? Serve an Advocate-Drafted Legal Notice for wrongful termination & severance pay.",
    url: "https://www.legalrecovery.in/legal-notice-wrongful-termination-unpaid-notice-period-salary",
    type: "article",
    siteName: "LegalRecovery.in",
    locale: "en_IN",
    images: [
      {
        url: "https://www.legalrecovery.in/blog_money_recovery.png",
        width: 1200,
        height: 630,
        alt: "Legal Notice to Employer for Illegal Termination",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Legal Notice to Employer for Illegal Termination",
    description: "Fired suddenly without cause or forced to resign? Serve an Advocate-Drafted Legal Notice for wrongful termination & severance pay.",
    site: "@legalrecoveryin",
    creator: "@legalrecoveryin",
    images: ["https://www.legalrecovery.in/blog_money_recovery.png"],
  },
};

export default function WrongfulTerminationPage() {
  return <WrongfulTerminationClient />;
}
