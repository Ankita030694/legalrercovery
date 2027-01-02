import Link from 'next/link';

const SOLUTIONS = [
  { href: '/send-a-legal-notice', label: 'Send Legal Notice' },
  { href: '/how-to-file-consumer-complaint-india', label: 'Consumer Complaints' },
  { href: '/flipkart-return-refund-complaint', label: 'E-commerce Fraud' },
  { href: '/services', label: 'All Services' },
];

/** About LegalRecovery, shown under every blog post. */
export default function CompanyProfile() {
  return (
    <section aria-label="About LegalRecovery" className="rounded-3xl border-2 border-[#FBD5D5] bg-white p-6 shadow-sm md:p-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/lrlogo.svg" alt="LegalRecovery" title="LegalRecovery" width={3236} height={601} loading="lazy" className="mb-6 h-8 w-auto object-contain sm:h-10" />
      <p className="mb-8 text-sm leading-relaxed text-slate-600 md:text-base">
        Legal Recovery is India&apos;s trusted consumer protection and legal tech platform. We specialize in holding corporations
        accountable for unfair trade practices, deceptive marketing, and commercial fraud. Our mission is to provide fast,
        out-of-court resolutions by preparing and dispatching advocate-drafted legal notices for immediate action.
      </p>
      <h3 className="mb-4 text-xl font-bold text-slate-900">Our Solutions:</h3>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SOLUTIONS.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center justify-center rounded-xl border-2 border-[#DC2626] bg-white px-4 py-3.5 text-center text-sm font-bold text-[#DC2626] transition-colors hover:bg-[#DC2626] hover:text-white"
          >
            {label}
          </Link>
        ))}
      </div>
    </section>
  );
}
