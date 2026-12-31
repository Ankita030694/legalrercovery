import { Metadata } from "next";
import MSMESamadhaanClient from "./MSMESamadhaanClient";

export const metadata: Metadata = {
  title: "MSME Samadhaan: New Cases Now Go to the ODR Portal",
  description: "New MSME delayed payment cases are filed on odr.msme.gov.in, not Samadhaan. See who can file, what to keep ready and how to check an old Samadhaan case.",
  keywords: [
    "msme samadhaan",
    "msme samadhaan new portal",
    "msme samadhaan application",
    "msme samadhaan procedure",
    "msme odr portal",
    "msme samadhaan case status",
    "documents required for msme samadhaan",
    "msme delayed payment portal"
  ],
  alternates: {
    canonical: 'https://www.legalrecovery.in/recovery/msme-samadhan',
  },
  openGraph: {
    title: "MSME Samadhaan: New Cases Now Go to the ODR Portal",
    description: "New MSME delayed payment cases are filed on odr.msme.gov.in, not Samadhaan. See who can file, what to keep ready and how to check an old Samadhaan case.",
    url: "https://www.legalrecovery.in/recovery/msme-samadhan",
    type: "article",
    siteName: "LegalRecovery.in",
    locale: "en_IN",
    images: [
      {
        url: "https://www.legalrecovery.in/blog_money_recovery.png",
        width: 1200,
        height: 630,
        alt: "MSME Samadhaan: New Cases Now Go to the ODR Portal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MSME Samadhaan: New Cases Now Go to the ODR Portal",
    description: "New MSME delayed payment cases are filed on odr.msme.gov.in, not Samadhaan. See who can file, what to keep ready and how to check an old Samadhaan case.",
    site: "@legalrecoveryin",
    creator: "@legalrecoveryin",
    images: ["https://www.legalrecovery.in/blog_money_recovery.png"],
  },
};

export default function MSMESamadhaanPage() {
  return <MSMESamadhaanClient />;
}
