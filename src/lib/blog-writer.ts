import type { BlogWriter } from './blog-site-types';
import { BLOG_SERVICE_PAGES } from '@/data/blog-service-pages';

// What Claude is told about LegalRecovery when it writes a post. Server only.
export const BLOG_WRITER: BlogWriter = {
  about: 'LegalRecovery, an Indian online service that sends legal notices and helps people and businesses recover money they are owed',
  reader: 'The reader is owed money: a salary, a refund, a deposit, an invoice or a loan to a friend. The other side is stalling, and they are reading on a phone. They want to know if they have a case, what to send, and where to complain if that fails.',
  ending: 'End with one short paragraph on when a legal notice is worth sending, linking to /send-a-legal-notice.',
  rules: [
    'LegalRecovery covers unpaid salary and dues, consumer refunds, rental deposits, freelancer and client payments, money lent to friends or relatives, airline and travel refunds, vendor invoices, and builder disputes.',
    'Never write about bank loan settlement, NPAs, one-time settlement, EMI waivers, debt restructuring, SARFAESI or credit card settlement, and never suggest LegalRecovery offers them.',
    'Give the time limit for filing (limitation) whenever the reader could lose their claim by waiting.',
  ],
  researchNotes: [
    'Find the office, portal or court that handles this exact dispute, its money limit and its fee.',
  ],
  officialSites: {
    'https://consumerhelpline.gov.in': 'National Consumer Helpline (Department of Consumer Affairs)',
    'https://e-jagriti.gov.in': 'e-Jagriti portal for consumer cases (Department of Consumer Affairs)',
    'https://samadhaan.msme.gov.in': 'MSME Samadhaan delayed payment portal (Ministry of MSME)',
    'https://odr.msme.gov.in': 'MSME online dispute resolution portal (Ministry of MSME)',
    'https://samadhan.labour.gov.in': 'Samadhan portal for labour disputes (Ministry of Labour and Employment)',
    'https://airsewa.gov.in': 'AirSewa passenger complaint portal (Ministry of Civil Aviation)',
    'https://cybercrime.gov.in': 'National Cyber Crime Reporting Portal (Ministry of Home Affairs)',
    'https://cms.rbi.org.in': 'Complaint portal (Reserve Bank of India)',
    'https://rera.mohua.gov.in': 'Real estate regulators list (Ministry of Housing and Urban Affairs)',
    'https://nalsa.gov.in': 'National Legal Services Authority (NALSA)',
  },
  alwaysLink: ['/send-a-legal-notice', '/contact'],
  servicePages: BLOG_SERVICE_PAGES,
  title: { max: 60 },
  metaTitle: { min: 45, max: 58, note: 'Same subject as the title. Do not add the company name.' },
  metaDescription: { min: 125, max: 155 },
  topicGuard: {
    pattern: /\b(bank\s+loan\s+settlement|loan\s+settlement|npa\s+settlement|one\s+time\s+settlement|ots\s+settlement|emi\s+waiver|emi\s+settlement|debt\s+restructuring|debt\s+settlement|loan\s+waiver|loan\s+write\s*off|npa\s+recovery|sarfaesi|credit\s+card\s+settlement|home\s+loan\s+settlement|personal\s+loan\s+settlement|bank\s+npa|chit\s+fund\s+recovery|nbfc\s+settlement|bank\s+settlement|mortgage\s+settlement|foreclosure\s+settlement|drt\s+recovery|wilful\s+defaulter)\b/i,
    message: "This topic is outside LegalRecovery's service scope. LegalRecovery handles legal notices and recovery for: unpaid salary and employment dues, consumer refunds and complaints, security deposits and rental disputes, freelancer and client payment recovery, personal money recovery from friends or relatives, airline and travel refunds, vendor and invoice recovery, and property or builder disputes. Bank loan settlement, NPA, OTS, EMI waivers, SARFAESI, debt restructuring, and financial product disputes are NOT services offered by LegalRecovery.",
    block: true,
  },
  cover: {
    look: 'Colours: white, very dark navy (#111827) and strong red (#DC2626). Bold and direct, like a news magazine.',
    layouts: {
      dark_left: 'The headline sits on a very dark navy panel with a slanted red edge on the left 50% of the picture, in white and red. The photo fills the right side.',
      light_left: 'The headline sits on a white panel with a thick red bar on its left side, on the left 48% of the picture, in dark navy and red. The photo fills the right side.',
      dark_bottom: 'The photo fills the picture. The headline sits on a very dark navy band across the bottom 42%, in white and red, with a thin red line on top of the band.',
    },
    accent: 'red',
    strip: 'Next to or under the headline, three small red line icons',
    people: 'ordinary Indian people who are owed money, at home, at work or in a shop',
    examples: 'a tenant in an empty flat looking at his phone, a freelancer at a laptop with an unpaid invoice, a traveller at an airport counter',
    avoid: 'No logos, company names, watermarks, scales of justice, gold colours, clutter or distorted faces.',
  },
};
