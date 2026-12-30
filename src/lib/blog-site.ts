import type { BlogSite } from './blog-site-types';

// LegalRecovery's settings for the shared blog system (post page, admin form, infographic).
export const BLOG_SITE: BlogSite = {
  name: 'LegalRecovery',
  domain: 'legalrecovery.in',
  blogPath: '/blog',
  outsideRel: 'nofollow noopener noreferrer',
  disclaimer: 'This article is general information on Indian law, not legal advice for your case. Rules and dates can change, so check the current position before you act.',
  cta: {
    label: 'Send a legal notice',
    title: 'Is someone holding back your money?',
    sideTitle: 'Need your money back?',
    text: 'Tell us who owes you and how much. We draft the legal notice and send it by email, WhatsApp and Speed Post.',
    button: 'Start your notice',
    href: '/send-a-legal-notice',
    second: { label: 'Contact LegalRecovery', href: '/contact' },
  },
  theme: { page: '#F8F9FB', dark: '#111827', accent: '#DC2626', accentDark: '#B91C1C', accentText: '#FFFFFF', tint: '#FEF5F5', line: '#FBD5D5' },
  infographic: { page: '#FEF5F5', header: '#111827', headerText: '#FFFFFF', accent: '#DC2626', accentText: '#FFFFFF', accentDark: '#B91C1C', ink: '#111827', body: '#374151', card: '#FFFFFF', line: '#FBD5D5' },
  coverSize: { width: 1536, height: 864 },
  authors: ['Anuj Anand Malik'],
  topicHint: "Optional: LegalRecovery's view, notes, or a link to the news story",
};
