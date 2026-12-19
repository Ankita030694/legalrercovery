// Blog posts that compete in search with one of our main pages. Each post shows a short
// pointer to that page above the article, so the main page gets the internal link and
// Google sees which URL owns the topic. Nothing is redirected or removed.
export interface PillarLink {
  href: string;
  anchor: string;
  lead: string;
}

const RECOVERY_OF_MONEY: PillarLink = {
  href: "/legal-notice-for-recovery-of-money",
  anchor: "legal notice for recovery of money",
  lead: "Want to send one now? See our main page on the",
};

const BLOG_PILLAR_LINKS: Record<string, PillarLink> = {
  "legal-notice-essentials-comprehensive-guide": RECOVERY_OF_MONEY,
  "legal-notice-money-recovery-guide": RECOVERY_OF_MONEY,
  "legal-notice-recovery-money-format-guide": RECOVERY_OF_MONEY,
  "money-recovery-legal-notice-india": RECOVERY_OF_MONEY,
  "send-legal-notice-10-minutes": {
    href: "/online-legal-notice",
    anchor: "online legal notice service",
    lead: "Ready to send yours? See what is included in our",
  },
};

export function pillarLinkForBlog(slug: string): PillarLink | null {
  return BLOG_PILLAR_LINKS[slug] ?? null;
}
