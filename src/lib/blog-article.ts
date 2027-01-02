// Prepares a stored blog post for the shared post page: fixes old links, gives the headings ids for
// the contents list, and finds the place for the infographic.

// Links in older posts to pages that have moved
const MOVED_PAGES: Record<string, string> = {
  '/services/legal-strategy': '/services',
  '/legal-notice-to-bank-format': '/send-legal-notice-online-india',
  '/how-can-i-send-legal-notice': '/send-legal-notice-online-india',
  '/resources': '/blog',
  '/delayed-payment-interest-calculator': '/tools/msme-delayed-payment-interest-calculator',
  '/amazon-refund-not-received-legal-notice': '/legal-notice-to/amazon',
  '/consumer-court-complaint-drafting-services': '/services/refunds-and-consumer-complaints',
  '/unpaid-invoices-recovery-guide-for-indian-businesses': '/recovery/unpaid-invoices',
  '/commercial-court-summary-suit-recovery-delhi-mumbai-bangalore': '/law/order-37-summary-suit-money-recovery',
  '/msme-delayed-payment-interest-recovery-guide': '/msme-delayed-payment-recovery-samadhan-vs-legal-notice',
  '/send-a-legal-notice/swiggy-refund-not-recieved': '/legal-notice-to/swiggy',
  '/send-a-legal-notice/zomato-refund-not-recieved': '/legal-notice-to/zomato',
  '/send-legal-notice': '/send-legal-notice-online-india',
  '/online-lawyer-to-send-legal-notice': '/send-legal-notice-online-india',
  '/legal-notice-online': '/online-legal-notice',
  '/b2b-vendor-payment-recovery': '/send-a-legal-notice/vendor-not-paying-pending-payment',
  '/failed-upi-transaction-money-stuck-in-bank': '/law/rbi-failed-transaction-tat-compensation',
  '/ecommerce-fraud-refund-legal-notice': '/send-a-legal-notice/online-refund-not-received',
  '/wrong-upi-transfer-money-recovery': '/recovery/wrong-upi-transfer',
  // Every other address that next.config.ts redirects, so posts link straight to the live page
  '/templates/unauthorised-transaction-complaint-letter-bank': '/law/rbi-zero-liability-unauthorised-transaction',
  '/security-cheque-misuse-section-138': '/stop-payment-cheque-bounce-case',
  '/offer-letter-revoked-compensation-india': '/legal-notice-wrongful-termination-unpaid-notice-period-salary',
  '/franchise-fee-refund-legal-notice': '/legal-notice-to-vendor-for-refund-of-advance-payment',
  '/hi/security-deposit-wapas-kaise-le': '/recover-security-deposit-from-landlord-india',
  '/services/consumer-complaints': '/services/refunds-and-consumer-complaints',
  '/services/cheque-bounce': '/recovery/cheque-bounce-amount',
  '/services/corporate-recovery': '/services/vendor-and-invoice-recoveries',
  '/legal-recovery-by-city/gurugram': '/legal-recovery-by-city/gurgaon',
  '/legal-recovery-by-city/bengaluru': '/legal-recovery-by-city/bangalore',
  '/money-recovery-court-case-process-india': '/civil-suit-for-recovery-of-money-india',
  '/services/friendly-loan-recovery': '/services/recovery-of-money-from-a-friend',
  '/how-to-recover-money-lent-to-friend-without-proof': '/how-to-recover-money-without-written-agreement',
  '/legal-notice-for-recovery-of-friendly-loan': '/recovery/friendly-loan-amount',
  '/legal-notice-for-money-recovery': '/legal-notice-for-recovery-of-money',
  '/legal-notice-for-salary-recovery': '/recovery/unpaid-salary',
  '/employer-holding-relieving-letter-and-fnf': '/employer-withholding-relieving-letter-legal-action',
  '/startup-laid-off-without-paying-salary': '/send-a-legal-notice/delayed-salary-startup-company-india',
  '/msme-samadhaan-portal-delayed-payment-recovery': '/recovery/msme-samadhan',
  '/unpaid-invoice-recovery-legal-notice-format': '/recovery/unpaid-invoices',
  '/how-to-send-legal-notice-to-company-for-non-payment': '/send-a-legal-notice/for-business-to-recover-their-unpaid-dues',
  '/cheque-bounce-legal-notice-format': '/cheque-bounce-notice-timeline-section-138',
  '/unpaid-salary-and-pf-not-deposited-legal-notice': '/send-a-legal-notice/employer-not-paying-pf-provident-fund',
  '/wrongful-termination-and-unpaid-salary-legal-notice': '/legal-notice-wrongful-termination-unpaid-notice-period-salary',
  '/summary-suit-for-money-recovery-india': '/law/order-37-summary-suit-money-recovery',
  '/recovery/friendly-loan': '/recovery/friendly-loan-amount',
  '/company-closed-down-without-paying-salary': '/recovery/pending-salary-from-employer',
  '/debtor-not-responding-to-calls-or-messages': '/what-to-do-if-legal-notice-is-ignored-india',
  '/can-legal-notice-be-sent-on-whatsapp-and-email-india': '/is-an-email-or-whatsapp-message-considered-a-valid-legal-notice-in-indian-courts',
  '/tenant-security-deposit-recovery-legal-notice': '/legal-notice-to-landlord-for-security-deposit-refund-india',
  '/legal-recovery-of-money-from-landlord': '/recover-security-deposit-from-landlord-india',
  '/legal-notice-to-recover-my-loan-from-friend': '/legal-notice-to-recovery-my-loan-from-friend',
  '/how-to-send-a-legal-notice': '/how-to-send-a-legal-notice-for-recovery-of-money-in-india',
  '/blog/recover-money-from-transaction-mistake': '/recovery/wrong-upi-transfer',
  '/how-does-the-micro-small-and-medium-enterprises-act-help-freelancers-recover-overdue-payments-in-india': '/msme-act-freelancer-payment-recovery',
  '/what-legal-options-does-a-freelancer-in-india-have-to-recover-unpaid-payments-from-a-client': '/freelancer-payment-recovery-legal-options-india',
  '/what-are-the-legal-steps-to-recover-a-security-deposit-from-a-landlord-who-is-refusing-to-return-it-in-india': '/recover-security-deposit-from-landlord-india',
  '/what-evidence-should-a-freelancer-collect-to-strengthen-a-payment-recovery-case-against-a-client': '/freelancer-evidence-checklist-payment-recovery-india',
  '/how-can-a-freelancer-send-a-legal-notice-to-a-client-who-has-not-paid-for-completed-work-in-india': '/how-freelancer-can-send-legal-notice-to-client-india',
  '/can-i-send-a-legal-notice-to-my-landlord-for-not-refunding-the-security-deposit-after-vacating-the-property': '/legal-notice-to-landlord-for-security-deposit-refund-india',
  '/can-a-freelancer-file-a-case-in-a-consumer-forum-or-civil-court-to-recover-payment-in-india': '/freelancer-consumer-forum-or-civil-court-case-india',
  '/authors/advocate-aman-chawla': '/authors/anuj-anand-malik',
  '/how-to-recover-full-final-settlement-from-employer': '/how-to-recover-full-and-final-settlement-from-employer',
  '/blog/money-recovery-blinkit-wrongful-delivery': '/legal-notice-to/blinkit',
  '/blog/money-recovery-zepto-wrongful-delivery': '/legal-notice-to/zepto',
  '/blog/money-recovery-instamart-wrongful-product-delivery': '/legal-notice-to/swiggy',
  '/blog/understanding-charges-for-legal-notice': '/legal-notice-charges',
  '/airline-flight-cancellation-refund-legal-notice': '/legal-notice-to-airline-travel-agent-refund',
  '/travel-agency-tour-package-refund-legal-notice': '/recovery/tour-package-refund',
  '/hotel-booking-cancellation-refund-legal-notice': '/recovery/hotel-booking-refund',
  '/makemytrip-goibibo-refund-complaint': '/legal-notice-to/makemytrip',
  '/zomato-swiggy-refund-complaint-legal-notice': '/legal-notice-to/zomato',
  '/consumer-court-complaint-for-refund': '/how-to-file-consumer-complaint-india',
  '/consumer-complaint-against-company': '/how-to-file-consumer-complaint-india',
  '/consumer-court-lawyer': '/how-to-file-consumer-complaint-india',
  '/how-to-file-consumer-court-complaint-online': '/e-jagriti-consumer-complaint-guide',
  '/refund-dispute-lawyer': '/services/refunds-and-consumer-complaints',
  '/courier-lost-damaged-parcel-compensation-legal-notice': '/courier-lost-parcel-compensation-india',
  '/landlord-deducting-painting-charges-from-security-deposit': '/legal-notice-landlord-unreasonable-security-deposit-deductions',
  '/byjus-unacademy-edtech-refund-complaint': '/legal-notice-to-coaching-institute-college-fee-refund',
  '/college-coaching-fee-refund-legal-notice': '/legal-notice-to-coaching-institute-college-fee-refund',
  '/gym-club-membership-refund-legal-notice': '/legal-notice-to-gym-subscription-fee-refund',
  '/payment-gateway-holding-funds-legal-notice': '/legal-notice-to-ecommerce-marketplace-seller-payment-recovery',
  '/freelancer-unpaid-invoice-legal-notice': '/how-freelancer-can-send-legal-notice-to-client-india',
  '/software-development-payment-dispute-legal-notice': '/software-uat-sign-off-delay-scope-creep-milestone-payment-recovery',
  '/b2b-invoice-recovery': '/b2b-debt-recovery-india',
};

const OWN_SITE = /^https?:\/\/(?:www\.)?legalrecovery\.in(?=\/|$)/i;

const plainText = (html: string) =>
  html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').trim();

function fixLinks(html: string) {
  return html
    .replace(/https?:\/\/(?:www\.)?amalegalsolutions\.com/gi, '')
    .replace(/\bhref=["']([^"']*)["']/gi, (link, address: string) => {
      const moved = MOVED_PAGES[address.replace(OWN_SITE, '').replace(/\/$/, '').toLowerCase()];
      if (moved) return `href="${moved}"`;
      // Our own pages are linked by path, whatever address the post was written with
      return OWN_SITE.test(address) ? `href="${address.replace(OWN_SITE, '') || '/'}"` : link;
    })
    // Links to our own pages must not carry nofollow; links to other sites always do
    .replace(/<a\s([^>]*?)>/gi, (link, attrs: string) => {
      const address = attrs.match(/href=["']([^"']*)["']/i)?.[1] || '';
      if (!address.startsWith('/') && !OWN_SITE.test(address)) {
        if (!/^https?:\/\//i.test(address)) return link;
        const rel = attrs.match(/\brel=["']([^"']*)["']/i)?.[1] || '';
        const words = new Set([...rel.split(/\s+/).filter(Boolean), 'noopener', 'noreferrer', 'nofollow']);
        return `<a ${attrs.replace(/\s*\brel=["'][^"']*["']/gi, '')} rel="${[...words].join(' ')}">`;
      }
      return `<a ${attrs.replace(/\s*\brel=["']([^"']*)["']/gi, (_, rel: string) => {
        const kept = rel.split(/\s+/).filter((word) => word && word.toLowerCase() !== 'nofollow').join(' ');
        return kept ? ` rel="${kept}"` : '';
      })}>`;
    })
    .replace(/The Fake Quality Dispute Trap: Why Clients Invent Post-Delivery Defects/gi, 'The Fake Quality Dispute Trap: Why Clients Invent Defects')
    .replace(/Section 42 Sale of Goods Act: How Deemed Acceptance Kills Bogus Excuses/gi, 'Section 42 Sale of Goods Act: How Deemed Acceptance Works');
}

// shorterHeading gives a replacement for a stored heading that is too long or repeats on another post
export function prepareArticle(raw: string, title: string, shorterHeading?: (heading: string) => string | undefined) {
  // The post's title is the page's only h1
  const html = fixLinks(raw).replace(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/gi, (_, attrs: string, text: string) =>
    plainText(text).toLowerCase() === title.trim().toLowerCase() ? '' : `<h2${attrs}>${text}</h2>`);

  const headings: { id: string; title: string; main: boolean }[] = [];
  const used = new Set<string>();
  const body = html
    .replace(/<(h[23])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (heading, tag: string, attrs: string, stored: string) => {
      const storedLabel = plainText(stored);
      if (!storedLabel) return '';
      const shorter = shorterHeading?.(storedLabel);
      const label = shorter || storedLabel;
      const text = shorter ? shorter.replace(/&/g, '&amp;').replace(/</g, '&lt;') : stored;
      const existing = attrs.match(/\bid=["']([^"']+)["']/i)?.[1];
      const base = existing || label.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      headings.push({ id, title: label, main: tag.toLowerCase() === 'h2' });
      return existing === id && !shorter ? heading : `<${tag} id="${id}"${attrs.replace(/\s*\bid=["'][^"']*["']/i, '')}>${text}</${tag}>`;
    })
    // Sizes keep the page from jumping while pictures load
    .replace(/<img\b([^>]*?)\/?>/gi, (_, attrs: string) =>
      `<img${attrs}${/\bwidth\s*=/i.test(attrs) ? '' : ' width="1200"'}${/\bheight\s*=/i.test(attrs) ? '' : ' height="675"'}>`)
    .replace(/<table\b/gi, '<div class="blog-table"><table')
    .replace(/<\/table>/gi, '</table></div>');

  // The infographic goes before the middle section
  const main = headings.filter((heading) => heading.main);
  const sections = main.length > 2 ? main : headings;
  let split = body.length;
  if (sections.length > 1) {
    const middle = body.indexOf(`id="${sections[Math.floor(sections.length / 2)].id}"`);
    if (middle !== -1) split = body.lastIndexOf('<h', middle);
  }

  return {
    html: { first: body.slice(0, split), second: body.slice(split) },
    sections: sections.map(({ id, title: text }) => ({ id, title: text })),
  };
}
