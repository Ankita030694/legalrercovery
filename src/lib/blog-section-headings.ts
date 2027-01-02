// Shorter section headings for stored blog posts whose headings run past 70 characters or repeat
// word for word on another post. Keyed by post slug, then by the stored heading.

const HEADINGS: Record<string, Record<string, string>> = {
  'international-tour-package-refund-visa-rejection-forfeiture-recovery': {
    '1. Why Tour Operators Illegally Forfeit 100% Package Money on Visa Refusal': '1. Why Tour Operators Illegally Forfeit 100% on Visa Refusal',
  },
  'legal-notice-money-recovery-india-2027': {
    'Best Online Will Drafting Services in India (2026): Compare Websites, Prices and Legal Assistance': 'Best Online Will Drafting Services in India (2026): Compared',
  },
  'absconding-employee-tag-bgv-threat-fnf-recovery-india': {
    'The Manufactured Absconding Trap: How Companies Blackmail Exiting Staff': 'The Absconding Trap: How Companies Blackmail Exiting Staff',
  },
  'employment-training-bond-recovery-legal-notice-defense-fnf': {
    'The Truth About Employment Training Bonds in India (2026 Legal Reality)': 'The Truth About Employment Training Bonds in India (2026)',
  },
  'recover-funds-from-family-friendly-loans': {
    'Evidentiary Essentials and Demand Notice Protocols for Recovering Personal Loans in India': 'Evidence and Demand Notice Rules for Recovering Family Loans',
  },
  'recover-funds-from-fraud-legal-advice': {
    'National Cybercrime Reporting Framework (Helpline 1930) and Bank Chargeback Reversals': 'Cybercrime Helpline 1930 Reporting and Bank Chargeback Reversals',
  },
  'recover-funds-fraudulent-transfer-guide': {
    'National Cybercrime Reporting Framework (Helpline 1930) and Bank Chargeback Reversals': 'Reporting a Fraudulent Transfer: Helpline 1930 and Chargebacks',
    'Legal Recourse Under the Indian Penal Code and Information Technology Act': 'Legal Recourse Under the Indian Penal Code and the IT Act',
  },
  'legal-notice-money-recovery-guide': {
    'Evidentiary Essentials and Demand Notice Protocols for Recovering Personal Loans in India': 'Evidence and Demand Notice Protocols for Personal Loan Recovery',
    'Contractual Enforcement and MSME Samadhan Legal Remedies for Unpaid Client Invoices': 'Contract Enforcement and MSME Samadhan for Unpaid Client Invoices',
  },
  'legal-recovery-maintenance-fees-apartment-owners': {
    'Effective Legal Framework for Recovering Maintenance Fees from Apartment Owners': 'Legal Framework for Recovering Maintenance Fees from Flat Owners',
  },
  'understanding-legal-notice-recovery-money': {
    'Evidentiary Essentials and Demand Notice Protocols for Recovering Personal Loans in India': 'Personal Loan Recovery: Evidence Essentials and Demand Notices',
    'Section 138 NI Act: Mandatory Statutory Demand Notice Protocol and Magistrate Filing Windows': 'Section 138 NI Act: Demand Notice Protocol and Filing Windows',
  },
  'send-legal-notice-yourself-guide': {
    'Drafting and Sending a Legal Notice: Understanding Self-Representation in India': 'Drafting and Sending a Legal Notice Yourself in India',
  },
  'sending-legal-notice-money-recovery': {
    'Evidentiary Essentials and Demand Notice Protocols for Recovering Personal Loans in India': 'What You Need to Prove Before Sending a Loan Recovery Notice',
  },
  'lawyer-assistance-recovery-rent-deposit': {
    'Tenant Protections and Legal Limitations on Unreasonable Landlord Security Deposit Deductions': 'Tenant Protections Against Unfair Security Deposit Deductions',
  },
  'legal-tech-money-recovery': {
    'Use Our Legal Tech to Recover Your Money: Get Legal Notices and Start Your Recovery Journey': 'Use Our Legal Tech to Send Legal Notices and Recover Your Money',
  },
  'legal-recovery-medical-equipment-bills': {
    'Legal Remedies for Non-Payment of Medical Equipment Invoices by Healthcare Providers': 'Legal Remedies for Unpaid Medical Equipment Invoices',
  },
  'legal-recovery-of-money-from-landlord': {
    'Tenant Protections and Legal Limitations on Unreasonable Landlord Security Deposit Deductions': 'Legal Limits on Landlord Deductions From Your Security Deposit',
  },
  'legal-recovery-notice-business-transaction-non-payment': {
    'Contractual Enforcement and MSME Samadhan Legal Remedies for Unpaid Client Invoices': 'Enforcing Business Contracts: Legal Notice and MSME Samadhan',
  },
  'recover-money-online-company': {
    'Consumer Protection Act 2019: Legal Remedies for Consumers Against Online Companies': 'Consumer Protection Act 2019: Remedies Against Online Companies',
  },
  'recover-stuck-b2b-invoices-95-percent-success': {
    'Contractual Enforcement and MSME Samadhan Legal Remedies for Unpaid Client Invoices': 'Stuck B2B Invoices: Contract Enforcement and MSME Samadhan',
  },
  'nbfc-banks-recovery-at-999': {
    'Recovery For NBFCS @ ₹999* With 95% Success Rate (3 Legal Notices and 1 Police Complaint)': 'Recovery for NBFCs @ ₹999*: 3 Legal Notices and 1 Police Complaint',
  },
  'employer-not-paying-fnf-legal-recovery': {
    'Legal Strategies for Enforcing Full and Final Settlement (FNF) Payments': 'Legal Strategies for Enforcing Full and Final Settlement Payments',
  },
  'best-legal-tech-send-legal-notice-recovery': {
    'Navigating Modern Debt Collection: The Best Legal Tech to Send Legal Notice for Recovery in India': 'The Best Legal Tech to Send a Legal Notice for Recovery in India',
  },
  'importance-legal-notice-unpaid-fnf': {
    'The Critical Importance of Legal Notice When Your FNF is Not Being Paid: A Complete Guide to Recovering Your Dues': 'Why a Legal Notice Matters When Your FNF Is Not Being Paid',
    'Understanding Your Full and Final (FNF) Settlement: What Does It Include?': 'Your Full and Final (FNF) Settlement: What Does It Include?',
  },
  'choose-right-lawyer-legal-notice-india': {
    'Professional Guide: Finding the Right Lawyer for Legal Notice in India to Recover Your Dues': 'How to Find the Right Lawyer to Recover Your Dues in India',
  },
  'advocate-near-me-legal-notice-recovery': {
    'Find the Best Advocate Near Me for Legal Notice: The Ultimate Guide to Local Legal Recovery Services': 'Find the Best Advocate Near Me for a Legal Notice: Local Guide',
  },
  'legal-notice-for-cheque-bounce-guide': {
    'Mastering the Legal Notice for Cheque Bounce: Your Comprehensive Recovery Guide Under Section 138 of the NI Act': 'Legal Notice for Cheque Bounce: Section 138 NI Act Recovery Guide',
  },
  'how-to-recover-money-owed-legal-guide': {
    'How to Recover Money Owed: The Definitive Legal Guide to Restitution under Indian Law': 'How to Recover Money Owed: Legal Guide to Restitution in India',
  },
  'recovery-money-employer-contractor-guide': {
    'Recovery of Money From Employer and Contractor: The Definitive Indian Legal Strategy Guide': 'Recovery of Money From Employer and Contractor: Legal Strategy',
  },
  'recovery-money-legal-heirs-guide': {
    'Comprehensive Guide to Recovery of Money from Legal Heirs in India: Legal Provisions, Liability Limits, and Step-by-Step Remedies': 'Recovery of Money From Legal Heirs in India: Law and Remedies',
    'Understanding the Legal Core: Can You Legally Recover Money from Legal Heirs?': 'The Legal Core: Can You Recover Money From Legal Heirs?',
  },
  'recover-money-after-scam-legal-guide': {
    'Can You Get Your Money Back After Being Scammed? The Ultimate Legal and Practical Recovery Guide': 'Can You Get Your Money Back After Being Scammed? Recovery Guide',
    'Understanding the Landscape of Financial Scams and Your Recovery Rights': 'Understanding Financial Scams and Your Recovery Rights',
  },
  'legal-demand-notice-automation': {
    'Mastering the Legal Demand Notice: Legalrecovery.in an Automation Platform to Recover Your Unpaid Claims': 'Legal Demand Notice Automation: Recover Your Unpaid Claims',
  },
  'send-legal-notice-licensed-lawyers-legalrecovery': {
    'Reclaiming Your Dues Confidently: Send Legal Notice via Licensed Lawyers of Legalrecovery.in': 'Send a Legal Notice via Licensed Lawyers of LegalRecovery.in',
  },
  'send-reply-legal-notice-online-india': {
    'The Definitive Guide to Managing Pre-Litigation: Send or Reply Legal Notice Online to Anyone in India': 'Send or Reply to a Legal Notice Online to Anyone in India',
  },
  'send-legal-notice-10-minutes': {
    '1. Fast Pre-Litigation Tools: The Power of 10-Minute Digital Automation': '1. Fast Pre-Litigation Tools: The Power of 10-Minute Automation',
    '2. When to Use the Fast-Track Platform: Solutions Across Key Dispute Categories': '2. When to Use the Fast-Track Platform: Key Dispute Categories',
  },
  'recover-money-legally-in-india': {
    'Recover FNF From Previous Employer in India: Complete Legal Guide for Employees': 'Recover FNF From a Previous Employer: Legal Guide for Employees',
  },
  'mastering-b2b-b2c-debt-recovery-strategies': {
    'Online Legal Recovery in India: The Complete Guide to Reclaiming Your Unpaid Dues': 'Online Legal Recovery in India: Reclaiming Your Unpaid Dues',
    'Understanding Online Legal Recovery: The Digital Shift in Debt Resolution': 'Online Legal Recovery: The Digital Shift in Debt Resolution',
  },
  'whatsapp-legal-notice-solutions-for-recovery': {
    'The Legal Validity of WhatsApp Service in India: Move Past the "Blue Tick" Myth': 'The Legal Validity of WhatsApp Service in India: The Blue Tick Myth',
  },
  'corporate-debt-recovery-services-india': {
    'Understanding the Legal Framework for Debt Recovery in India': 'The Legal Framework for Corporate Debt Recovery in India',
  },
};

// Headings are matched on their letters and digits alone, so quotes, spacing and symbols never matter
const key = (heading: string) => heading.replace(/&[a-z#0-9]+;/gi, '').toLowerCase().replace(/[^a-z0-9]+/g, '');

/** The shorter headings for one post, keyed for lookup, or undefined when the post has none. */
export function sectionHeadingsFor(slug: string): ((heading: string) => string | undefined) | undefined {
  const own = HEADINGS[slug];
  if (!own) return undefined;
  const byKey = new Map(Object.entries(own).map(([stored, shorter]) => [key(stored), shorter]));
  return (heading) => byKey.get(key(heading));
}
