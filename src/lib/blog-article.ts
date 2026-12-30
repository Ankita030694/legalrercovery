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
      return moved ? `href="${moved}"` : link;
    })
    // Links to our own pages must not carry nofollow
    .replace(/<a\s([^>]*?)>/gi, (link, attrs: string) => {
      const address = attrs.match(/href=["']([^"']*)["']/i)?.[1] || '';
      if (!address.startsWith('/') && !OWN_SITE.test(address)) return link;
      return `<a ${attrs.replace(/\s*\brel=["']([^"']*)["']/gi, (_, rel: string) => {
        const kept = rel.split(/\s+/).filter((word) => word && word.toLowerCase() !== 'nofollow').join(' ');
        return kept ? ` rel="${kept}"` : '';
      })}>`;
    })
    .replace(/The Fake Quality Dispute Trap: Why Clients Invent Post-Delivery Defects/gi, 'The Fake Quality Dispute Trap: Why Clients Invent Defects')
    .replace(/Section 42 Sale of Goods Act: How Deemed Acceptance Kills Bogus Excuses/gi, 'Section 42 Sale of Goods Act: How Deemed Acceptance Works');
}

export function prepareArticle(raw: string, title: string) {
  // The post's title is the page's only h1
  const html = fixLinks(raw).replace(/<h1\b([^>]*)>([\s\S]*?)<\/h1>/gi, (_, attrs: string, text: string) =>
    plainText(text).toLowerCase() === title.trim().toLowerCase() ? '' : `<h2${attrs}>${text}</h2>`);

  const headings: { id: string; title: string; main: boolean }[] = [];
  const used = new Set<string>();
  const body = html
    .replace(/<(h[23])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (heading, tag: string, attrs: string, text: string) => {
      const label = plainText(text);
      if (!label) return '';
      const existing = attrs.match(/\bid=["']([^"']+)["']/i)?.[1];
      const base = existing || label.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      headings.push({ id, title: label, main: tag.toLowerCase() === 'h2' });
      return existing === id ? heading : `<${tag} id="${id}"${attrs.replace(/\s*\bid=["'][^"']*["']/i, '')}>${text}</${tag}>`;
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
