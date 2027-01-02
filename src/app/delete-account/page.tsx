import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

const SUPPORT_EMAIL = "support@legalrecovery.in";
const MAIL_SUBJECT = "Delete my Legal Recovery account";
const MAIL_BODY =
  "Please delete my Legal Recovery account.\n\nName:\nMobile number registered with Legal Recovery:\nReason (optional):\n";
const MAILTO = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
  MAIL_SUBJECT
)}&body=${encodeURIComponent(MAIL_BODY)}`;

const TITLE = "Delete Your Account – Legal Recovery India";
const DESCRIPTION =
  "How to delete your Legal Recovery account and data, from the Legal Recovery app or by email, what we delete and what we must keep.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://www.legalrecovery.in/delete-account" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.legalrecovery.in/delete-account",
    siteName: "Legal Recovery India",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Delete your Legal Recovery account",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    site: "@legalrecoveryin",
    creator: "@legalrecoveryin",
    images: ["/opengraph-image.png"],
  },
  robots: { index: true, follow: true },
};

const deleted = [
  "Your profile: name, email address, state and sender address",
  "Your login, so the mobile number can no longer sign in",
  "Drafts and cases that were never sent",
  "Your notification inbox",
  "App and website usage data linked to your account",
];

const kept = [
  {
    what: "Legal notices already sent, and the case details in them (including the other party's name and contact details)",
    why: "They are legal records that were delivered to another person, and may be needed if the dispute goes to court or that person raises a complaint.",
    howLong: "3 years after the case is closed, then deleted",
  },
  {
    what: "Payment records and invoices",
    why: "Indian tax and accounting law requires us to keep them.",
    howLong: "8 years from the payment, then deleted",
  },
  {
    what: "A record that you asked for deletion, with your mobile number",
    why: "So we can show the request was handled.",
    howLong: "3 years, then deleted",
  },
];

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-lg md:text-xl font-extrabold text-[#111827] mb-4">
      {children}
    </h2>
  );
}

export default function DeleteAccountPage() {
  return (
    <div className="bg-[#F8F9FB] min-h-screen">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-14">
          <Breadcrumbs items={[{ label: "Delete Account", href: "/delete-account" }]} />
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#111827] tracking-tight mb-3">
            Delete your Legal Recovery account
          </h1>
          <p className="text-[15px] md:text-base text-[#4B5563] leading-relaxed max-w-2xl">
            This page explains how to delete your account in the Legal Recovery
            app and on legalrecovery.in, run by Legal Recovery. One account is
            used for both, so deleting it removes it from the app and the website.
          </p>
        </div>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-10 md:py-14 pb-20">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-10 space-y-10">
          <section id="in-the-app">
            <H2>Option 1: In the Legal Recovery app</H2>
            <ol className="space-y-2 list-decimal pl-5 marker:text-[#DC2626] marker:font-bold">
              <li className="text-[15px] text-[#4B5563] leading-relaxed pl-1">
                Open the app and sign in with your mobile number.
              </li>
              <li className="text-[15px] text-[#4B5563] leading-relaxed pl-1">
                Tap the <strong className="text-[#111827]">Settings</strong> tab.
              </li>
              <li className="text-[15px] text-[#4B5563] leading-relaxed pl-1">
                Tap <strong className="text-[#111827]">Delete my account</strong> and
                confirm.
              </li>
            </ol>
          </section>

          <section id="by-email">
            <H2>Option 2: By email, without the app</H2>
            <p className="text-[15px] text-[#4B5563] leading-relaxed mb-4">
              Email{" "}
              <a href={MAILTO} className="text-[#DC2626] font-semibold hover:underline">
                {SUPPORT_EMAIL}
              </a>{" "}
              with the subject “{MAIL_SUBJECT}”. Include your name and the mobile
              number you signed up with. We will confirm the request with that
              number before deleting anything, so no one else can delete your
              account.
            </p>
            <a
              href={MAILTO}
              className="inline-flex items-center justify-center rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-bold text-white hover:bg-[#B91C1C] transition-colors"
            >
              Email a deletion request
            </a>
          </section>

          <section id="what-happens">
            <H2>What happens next</H2>
            <ul className="space-y-2 list-disc pl-5 marker:text-[#DC2626]">
              <li className="text-[15px] text-[#4B5563] leading-relaxed pl-1">
                We delete your account within 30 days of your request and tell you
                when it is done.
              </li>
              <li className="text-[15px] text-[#4B5563] leading-relaxed pl-1">
                If you have a case in progress, we will contact you first, because
                deleting the account stops any notices that have not been sent yet.
              </li>
            </ul>
          </section>

          <section id="what-we-delete">
            <H2>What we delete</H2>
            <ul className="space-y-2 list-disc pl-5 marker:text-[#DC2626]">
              {deleted.map((item) => (
                <li key={item} className="text-[15px] text-[#4B5563] leading-relaxed pl-1">
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section id="what-we-keep">
            <H2>What we keep, and for how long</H2>
            <div className="space-y-4">
              {kept.map((row) => (
                <div key={row.what} className="rounded-xl border border-gray-100 bg-[#F8F9FB] p-4 md:p-5">
                  <p className="text-[15px] font-bold text-[#111827] leading-snug">{row.what}</p>
                  <p className="mt-1.5 text-[14px] text-[#4B5563] leading-relaxed">{row.why}</p>
                  <p className="mt-1.5 text-[14px] font-semibold text-[#1E293B]">
                    Kept for: {row.howLong}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[15px] text-[#4B5563] leading-relaxed">
              Kept records are not used for marketing. See our{" "}
              <Link href="/privacy-policy" className="text-[#DC2626] font-semibold hover:underline">
                Privacy Policy
              </Link>{" "}
              for how we handle your data.
            </p>
          </section>
        </div>

        <p className="mt-8 text-center text-sm text-[#6B7280]">
          Questions?{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#DC2626] font-semibold hover:underline">
            {SUPPORT_EMAIL}
          </a>
        </p>
      </article>
    </div>
  );
}
