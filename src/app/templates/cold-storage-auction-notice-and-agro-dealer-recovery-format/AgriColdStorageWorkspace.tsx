"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type ActiveTab = "cold-storage" | "agro-dealer" | "deficit-followup";

interface ColdStorageForm {
  presetLabel: string;
  storageName: string;
  storageLicenseNo: string;
  stateActCitation: string;
  storageAddress: string;
  storageEmail: string;
  depositorName: string;
  depositorAddress: string;
  depositorMobileEmail: string;
  lotReceiptNo: string;
  chamberNo: string;
  commodity: string;
  bagCount: number;
  storagePeriod: string;
  rentDue: number;
  surchargeAndHandling: number;
  redemptionDays: number;
  auctionDate: string;
  auctionVenue: string;
  newspaperNames: string;
  includeDeficitClause: boolean;
  includeBankWhrNotice: boolean;
  bankBranchDetails: string;
  noticeRef: string;
  noticeDate: string;
  advocateName: string;
  advocateEnrolment: string;
}

interface AgroDealerForm {
  presetLabel: string;
  companyName: string;
  companyGSTIN: string;
  companyUdyam: string;
  companyAddress: string;
  dealerFirmName: string;
  dealerProprietorOrDirector: string;
  dealerGSTIN: string;
  dealerAddress: string;
  seasonCycle: string;
  ledgerBalance: number;
  contractualInterestRate: number;
  invoiceList: string;
  securityChequeNo: string;
  securityChequeDate: string;
  securityChequeBank: string;
  securityChequeAmount: number;
  paymentDeadlineDays: number;
  includeSeedsLabRebuttal: boolean;
  includeSection20Warning: boolean;
  includeMsmed43Bh: boolean;
  noticeRef: string;
  noticeDate: string;
  advocateName: string;
  advocateEnrolment: string;
}

interface DeficitForm {
  storageName: string;
  depositorName: string;
  lotReceiptNo: string;
  chamberNo: string;
  commodityAndBags: string;
  preAuctionNoticeDate: string;
  auctionDate: string;
  newspaperPublicationDate: string;
  totalRentAndSurcharge: number;
  auctionExpenses: number;
  grossAuctionProceeds: number;
  deficitDeadlineDays: number;
  securityChequeRef: string;
  noticeRef: string;
  noticeDate: string;
}

const COLD_STORAGE_PRESETS: Record<string, ColdStorageForm> = {
  "up-potato": {
    presetLabel: "UP / WB Potato Chambers (10,000 Bags)",
    storageName: "Brajbhoomi Agro Cold Storage Private Limited",
    storageLicenseNo: "UP-CS-AGR-2019-0482 (UP Regulation of Cold Storages Act, 1976)",
    stateActCitation:
      "Uttar Pradesh Regulation of Cold Storages Act, 1976 (Sections 14, 15 & 18) read with Sections 170 & 176 of the Indian Contract Act, 1872",
    storageAddress: "NH-19, Khandauli Cold-Chain Belt, Tehsil Etmadpur, Agra, Uttar Pradesh - 283126",
    storageEmail: "accounts@brajbhoomicold.in",
    depositorName: "M/s Kisan Bandhu Aloo Traders (Prop. Shri Rameshwar Singh)",
    depositorAddress: "Shop No. 47, Naveen Mandi Sthal, Sikandra, Agra, Uttar Pradesh - 282007",
    depositorMobileEmail: "+91-98370-XXXXX | kisanbandhutraders@example.com",
    lotReceiptNo: "LOT/2026/CH3/1408 to LOT/2026/CH3/1422 (15 Signed Bond Receipts)",
    chamberNo: "Chamber No. 3 — Racks B-4 to B-9 (Maintained at 2.5°C – 3.5°C, 90% RH)",
    commodity: "3797 & Chipsona Table-Grade Potato (50 kg Hessian Bags)",
    bagCount: 10000,
    storagePeriod: "04 March 2026 to 31 October 2026 (Over-Season Holdover from 01 November 2026)",
    rentDue: 1200000,
    surchargeAndHandling: 150000,
    redemptionDays: 15,
    auctionDate: "28 December 2026 at 11:00 AM IST",
    auctionVenue: "Main Auction Yard, Brajbhoomi Agro Cold Storage Premises, NH-19 Khandauli, Agra",
    newspaperNames: "Amar Ujala (Hindi Edition, Agra) & The Times of India (English Edition)",
    includeDeficitClause: true,
    includeBankWhrNotice: false,
    bankBranchDetails: "Branch Manager, State Bank of India, Agri-Commercial Branch, Sanjay Place, Agra (WHR Pledge No. WHR/26/889)",
    noticeRef: "LR/IND21/CS-AUC/2026-109",
    noticeDate: "04 December 2026",
    advocateName: "Anuj Anand Malik",
    advocateEnrolment: "D/1842/2014",
  },
  "guntur-chilli": {
    presetLabel: "Guntur Red Chilli / Unjha Spice Bags (4,200 Bags)",
    storageName: "Deccan Spice & Cold Chain Warehousing LLP",
    storageLicenseNo: "AP-CS-GNT-2021-1194 (State Cold Storage & WDRA Norms)",
    stateActCitation:
      "Sections 170, 171 & 176 of the Indian Contract Act, 1872 read with Andhra Pradesh Cold Storage Licensing Conditions & Agreed Bond Receipt Terms",
    storageAddress: "Plot 22, Mirchi Yard Industrial Corridor, Ankireddypalem, Guntur, Andhra Pradesh - 522005",
    storageEmail: "ops@deccanspicecold.in",
    depositorName: "M/s Venkata Sai Spice Exports (Managing Partner: Mr. K. Subba Rao)",
    depositorAddress: "D.No. 14-8-29, Guntur Mirchi Yard, Guntur, Andhra Pradesh - 522004",
    depositorMobileEmail: "+91-98480-XXXXX | venkatasaispices@example.com",
    lotReceiptNo: "DSCW/2026/CH1/0811 to 0819 (9 Negotiable/Non-Negotiable Storage Receipts)",
    chamberNo: "Chamber No. 1 — Floor 2, Zone C (4°C – 6°C Dry Chilli Storage)",
    commodity: "Teja S-17 & Byadgi Dry Red Chilli (40 kg Gunny Bags)",
    bagCount: 4200,
    storagePeriod: "12 February 2026 to 15 November 2026",
    rentDue: 1092000,
    surchargeAndHandling: 118000,
    redemptionDays: 15,
    auctionDate: "26 December 2026 at 10:30 AM IST",
    auctionVenue: "Deccan Spice Cold Storage Gate No. 2, Mirchi Yard Corridor, Guntur",
    newspaperNames: "Eenadu (Telugu Edition, Guntur) & The Hindu (English Edition)",
    includeDeficitClause: true,
    includeBankWhrNotice: true,
    bankBranchDetails: "Branch Manager, Union Bank of India, Mirchi Yard Branch, Guntur (Commodity Pledge Lien Ref. UBI/GNT/2026/404)",
    noticeRef: "LR/IND21/CS-GNT/2026-214",
    noticeDate: "04 December 2026",
    advocateName: "Anuj Anand Malik",
    advocateEnrolment: "D/1842/2014",
  },
};

const AGRO_DEALER_PRESETS: Record<string, AgroDealerForm> = {
  "agro-seed": {
    presetLabel: "Agrochemical & Hybrid Seed Dealer (Kharif Ledger)",
    companyName: "HaritKranti Crop Sciences Private Limited",
    companyGSTIN: "27AABCH7741D1Z6",
    companyUdyam: "UDYAM-MH-19-0061290",
    companyAddress: "Plot C-18, MIDC Waluj, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra - 431136",
    dealerFirmName: "M/s Annapurna Krishi Seva Kendra",
    dealerProprietorOrDirector: "Shri Mahesh Kumar Patidar (Proprietor)",
    dealerGSTIN: "23AFXPP4490N1Z1",
    dealerAddress: "Main Krishi Upaj Mandi Road, Dewas, Madhya Pradesh - 455001",
    seasonCycle: "Kharif 2026 Seasonal Credit Cycle (June 2026 – October 2026)",
    ledgerBalance: 1840000,
    contractualInterestRate: 18,
    invoiceList:
      "Inv. HKCS/26-27/0914 dt. 18-Jun-2026 (₹6,45,000 | E-Way 271904418812 | LR #4410); Inv. HKCS/26-27/1182 dt. 09-Jul-2026 (₹7,15,000 | E-Way 271908841205 | LR #5128); Inv. HKCS/26-27/1490 dt. 04-Aug-2026 (₹4,80,000 | E-Way 271912904471 | LR #6019)",
    securityChequeNo: "004819",
    securityChequeDate: "15 December 2026 (Authorized under Dealer Agreement Clause 9 & NI Act s.20)",
    securityChequeBank: "HDFC Bank Ltd., Dewas Main Branch (A/c No. XXXX-4821)",
    securityChequeAmount: 1840000,
    paymentDeadlineDays: 10,
    includeSeedsLabRebuttal: true,
    includeSection20Warning: true,
    includeMsmed43Bh: true,
    noticeRef: "LR/IND21/AGRO/2026-318",
    noticeDate: "04 December 2026",
    advocateName: "Anuj Anand Malik",
    advocateEnrolment: "D/1842/2014",
  },
  "feed-distributor": {
    presetLabel: "Poultry / Cattle / Aqua-Feed Distributor Ledger",
    companyName: "Godavari NutriFeed Mills Private Limited",
    companyGSTIN: "37AABCG5520K1Z3",
    companyUdyam: "UDYAM-AP-04-0029418",
    companyAddress: "Survey 214, Industrial Estate, Bhimavaram, West Godavari, Andhra Pradesh - 534202",
    dealerFirmName: "M/s Sri Sai Aqua & Poultry Feeds Enterprises",
    dealerProprietorOrDirector: "Mr. N. Srinivasa Raju (Managing Partner) & Mrs. N. Padmavathi (Partner)",
    dealerGSTIN: "37AAQFS8129G1Z8",
    dealerAddress: "Plot 9, Bypass Road, Amalapuram, Dr. B.R. Ambedkar Konaseema Dist., AP - 533201",
    seasonCycle: "Summer & Monsoon Culture Cycle 2026 (45-Day Rolling Feed Credit)",
    ledgerBalance: 2675000,
    contractualInterestRate: 19.5,
    invoiceList:
      "Inv. GNFM/26-27/2104 dt. 12-Aug-2026 (₹9,80,000 | 32 MT Floating Aqua Feed | E-Way 371409912301); Inv. GNFM/26-27/2398 dt. 02-Sep-2026 (₹8,95,000 | 28 MT Broiler Finisher | E-Way 371412287619); Inv. GNFM/26-27/2611 dt. 21-Sep-2026 (₹8,00,000 | 25 MT Starter Pellets | E-Way 371415590411)",
    securityChequeNo: "712044",
    securityChequeDate: "18 December 2026 (Post-Dated Security Cheque against Crystallized Feed Ledger)",
    securityChequeBank: "ICICI Bank Ltd., Amalapuram Branch (A/c No. XXXX-9012)",
    securityChequeAmount: 2675000,
    paymentDeadlineDays: 10,
    includeSeedsLabRebuttal: true,
    includeSection20Warning: true,
    includeMsmed43Bh: true,
    noticeRef: "LR/IND21/FEED/2026-402",
    noticeDate: "04 December 2026",
    advocateName: "Anuj Anand Malik",
    advocateEnrolment: "D/1842/2014",
  },
};

const DEFAULT_DEFICIT_FORM: DeficitForm = {
  storageName: "Brajbhoomi Agro Cold Storage Private Limited",
  depositorName: "M/s Kisan Bandhu Aloo Traders (Prop. Shri Rameshwar Singh)",
  lotReceiptNo: "LOT/2026/CH3/1408 to LOT/2026/CH3/1422",
  chamberNo: "Chamber No. 3 — Racks B-4 to B-9",
  commodityAndBags: "10,000 Bags of 3797 & Chipsona Potato (50 kg each)",
  preAuctionNoticeDate: "04 December 2026 (RPAD Track #EU894211045IN)",
  auctionDate: "28 December 2026 (Videographed Open Public Auction with 5 Registered Bidders)",
  newspaperPublicationDate: "18 December 2026 (Amar Ujala & Times of India)",
  totalRentAndSurcharge: 1350000,
  auctionExpenses: 45000,
  grossAuctionProceeds: 850000,
  deficitDeadlineDays: 7,
  securityChequeRef: "Cheque No. 331094 (Bank of Baroda, Agra) held towards seasonal storage rent security",
  noticeRef: "LR/IND21/CS-DEF/2026-511",
  noticeDate: "02 January 2027",
};

function formatINR(value: number): string {
  const safe = Number.isFinite(value) ? Math.max(0, value) : 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(safe);
}

export default function AgriColdStorageWorkspace() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("cold-storage");
  const [csForm, setCsForm] = useState<ColdStorageForm>(COLD_STORAGE_PRESETS["up-potato"]);
  const [agroForm, setAgroForm] = useState<AgroDealerForm>(AGRO_DEALER_PRESETS["agro-seed"]);
  const [deficitForm, setDeficitForm] = useState<DeficitForm>(DEFAULT_DEFICIT_FORM);
  const [copied, setCopied] = useState(false);

  const csTotalDues = (csForm.rentDue || 0) + (csForm.surchargeAndHandling || 0);
  const deficitNetRealization = Math.max(
    0,
    (deficitForm.grossAuctionProceeds || 0) - (deficitForm.auctionExpenses || 0)
  );
  const deficitRecoverable = Math.max(
    0,
    (deficitForm.totalRentAndSurcharge || 0) - deficitNetRealization
  );

  const generatedText = useMemo(() => {
    if (activeTab === "cold-storage") {
      return `BY REGISTERED POST A.D. (RPAD) / SPEED POST / EMAIL / WHATSAPP
====================================================================
Ref. No.: ${csForm.noticeRef}
Date: ${csForm.noticeDate}

STATUTORY PRE-AUCTION & RENT REDEMPTION NOTICE
[Under ${csForm.stateActCitation}]

TO,
${csForm.depositorName}
${csForm.depositorAddress}
Contact / Electronic Service: ${csForm.depositorMobileEmail}
${
  csForm.includeBankWhrNotice
    ? `\nCOPY TO (PLEDGEE BANK / WHR HOLDER — MANDATORY LIEN INTIMATION):\n${csForm.bankBranchDetails}\n`
    : ""
}
FROM,
${csForm.advocateName}, Advocate (Enrolment No. ${csForm.advocateEnrolment})
On behalf of & under instructions from:
${csForm.storageName}
License / Registration: ${csForm.storageLicenseNo}
Premises: ${csForm.storageAddress} | Email: ${csForm.storageEmail}

SUBJECT: FINAL STATUTORY ${csForm.redemptionDays}-DAY REGISTERED NOTICE FOR PAYMENT OF OVERDUE COLD-STORAGE RENT (${formatINR(csTotalDues)}) AND MANDATORY PRE-AUCTION INTIMATION FOR ${csForm.bagCount.toLocaleString("en-IN")} BAGS (${csForm.commodity}) UNDER LOT RECEIPT(S) ${csForm.lotReceiptNo} — CHAMBER: ${csForm.chamberNo}.

Sir / Madam,

Under instructions from and on behalf of my client, ${csForm.storageName} ("the Cold Storage / Bailee"), I serve upon you this formal Statutory Pre-Auction Notice as under:

1. STORAGE BAILMENT & LOT PARTICULARS:
   That you deposited the following agricultural produce at my client's licensed cold storage facility under signed Lot/Bond Receipts whose printed terms and conditions are binding upon you:
   - Lot / Bond Receipt No.(s) : ${csForm.lotReceiptNo}
   - Storage Chamber & Racks   : ${csForm.chamberNo}
   - Stored Commodity          : ${csForm.commodity}
   - Total Deposited Quantity  : ${csForm.bagCount.toLocaleString("en-IN")} Bags
   - Contracted Storage Period : ${csForm.storagePeriod}

2. CONTINUOUS THERMAL PRESERVATION & ACCRUED DUES:
   That my client has duly preserved the aforesaid stock at stipulated temperature and relative humidity with uninterrupted grid power and DG-set backup (supported by hourly SCADA/digital temperature logs preserved with a BSA 2023 s.63 certificate). Despite expiry of the agreed storage season and repeated oral/electronic reminders, you have failed to lift the commodity or discharge accrued rent:
   - Base Cold Storage Rent Accrued          : ${formatINR(csForm.rentDue)}
   - Unloading, Grading & Over-Season Power  : ${formatINR(csForm.surchargeAndHandling)}
   - TOTAL CRYSTALLIZED DUES PAYABLE         : ${formatINR(csTotalDues)} (exclusive of running daily holdover charges)

3. STATUTORY BAILEE LIEN & ${csForm.redemptionDays}-DAY REDEMPTION WINDOW:
   Take notice that my client holds a statutory bailee's particular lien and right of sale under ${csForm.stateActCitation}. You are hereby granted a final, non-extendable statutory redemption window of ${csForm.redemptionDays} (Fifteen) days from the receipt of this notice to remit ${formatINR(csTotalDues)} via RTGS/NEFT/DD and physically clear all ${csForm.bagCount.toLocaleString("en-IN")} bags from ${csForm.chamberNo}.

4. SCHEDULED PUBLIC AUCTION & NEWSPAPER PUBLICATION:
   Should you fail to redeem and remove the aforesaid lots within ${csForm.redemptionDays} days, my client shall—without any further reference to you—proceed to sell the stock by transparent, videographed public auction strictly in accordance with Section 176 of the Indian Contract Act and applicable State Cold Storage Rules:
   - Proposed Auction Date & Time : ${csForm.auctionDate}
   - Proposed Auction Venue       : ${csForm.auctionVenue}
   - Public Advertisement Dailies : ${csForm.newspaperNames}
   - Safeguards                   : Open bidding before minimum 3 independent bidders, signed Panchnama, and APMC Mandi prevailing rate verification.
${
  csForm.includeBankWhrNotice
    ? `\n5. PLEDGEE BANK / WAREHOUSE RECEIPT LIEN PRIORITY:\n   Copy hereof is simultaneously marked to ${csForm.bankBranchDetails}. Under Section 170 of the Indian Contract Act, preservation and cooling charges take operational priority over pledgee claims. The Bank may discharge accrued rent of ${formatINR(csTotalDues)} within ${csForm.redemptionDays} days or depute an officer to witness the scheduled public auction.\n`
    : ""
}${
  csForm.includeDeficitClause
    ? `\n${csForm.includeBankWhrNotice ? "6" : "5"}. POST-AUCTION DEFICIT RECOVERY RESERVATION (CONTRACT ACT s.176):\n   Take express notice that under Section 176 of the Indian Contract Act, 1872, if the net proceeds realized from the public auction (after deducting newspaper advertisement, RPAD dispatch, auction labour, and panchnama expenses) fall short of the crystallized rent dues of ${formatINR(csTotalDues)}, you shall remain personally and jointly liable to pay the entire deficit shortfall together with interest @ 18% p.a. My client expressly reserves the right to institute a Commercial Suit / Order XXXVII CPC Summary Suit and/or present any held rent security cheque under Section 138 of the NI Act for the unpaid deficit balance.\n`
    : ""
}
${
  csForm.includeBankWhrNotice && csForm.includeDeficitClause
    ? "7"
    : csForm.includeBankWhrNotice || csForm.includeDeficitClause
      ? "6"
      : "5"
}. BAR ON FRIVOLOUS CONSUMER COURT / QUALITY CLAIMS:
   That you have never raised any written inspection complaint during the storage cycle. Any belated allegation of spoilage or unauthorized sale after your deliberate abandonment of stock beyond ${csForm.storagePeriod} shall be contested at your sole risk, cost, and liability for malicious prosecution.

Copy retained in my office for record and court production.

Yours faithfully,
${csForm.advocateName}
Advocate (Enrolment No. ${csForm.advocateEnrolment})
Counsel for ${csForm.storageName}`;
    }

    if (activeTab === "agro-dealer") {
      return `BY REGISTERED POST A.D. (RPAD) / SPEED POST / EMAIL / WHATSAPP
====================================================================
Ref. No.: ${agroForm.noticeRef}
Date: ${agroForm.noticeDate}

LEGAL DEMAND NOTICE FOR OVERDUE AGRO-INPUT / FEED DEALER LEDGER
[Under NI Act ss.20, 138 & 141 | Sale of Goods Act s.42 | Indian Contract Act s.73]

TO,
${agroForm.dealerFirmName}
Through: ${agroForm.dealerProprietorOrDirector}
GSTIN: ${agroForm.dealerGSTIN}
Address: ${agroForm.dealerAddress}

FROM,
${agroForm.advocateName}, Advocate (Enrolment No. ${agroForm.advocateEnrolment})
On behalf of:
${agroForm.companyName}
GSTIN: ${agroForm.companyGSTIN}${agroForm.includeMsmed43Bh ? ` | Udyam Reg.: ${agroForm.companyUdyam}` : ""}
Registered Office: ${agroForm.companyAddress}

SUBJECT: FINAL LEGAL DEMAND NOTICE FOR PAYMENT OF OVERDUE SEASONAL DEALER LEDGER OF ${formatINR(agroForm.ledgerBalance)} (${agroForm.seasonCycle}) & INTIMATION OF SECURITY CHEQUE PRESENTATION U/S 20 & 138 OF THE NEGOTIABLE INSTRUMENTS ACT, 1881.

Sir / Madam,

Under instructions from my client, ${agroForm.companyName}, I serve upon you this formal Commercial Legal Demand Notice:

1. DEALERSHIP & SEASONAL CREDIT SUPPLIES:
   That pursuant to your Dealer Appointment Agreement and purchase orders for ${agroForm.seasonCycle}, my client supplied agricultural inputs / feed consignments strictly against valid GST Tax Invoices, E-Way Bills, and signed Lorry Receipts (LRs), all duly received without demur and reflected in your GSTR-2B input tax credit:
   - Overdue Invoice & Dispatch Schedule:
     ${agroForm.invoiceList}
   - Running Confirmed Principal Ledger Balance: ${formatINR(agroForm.ledgerBalance)}
   - Agreed Overdue Commercial Interest Rate  : ${agroForm.contractualInterestRate}% p.a.
${
  agroForm.includeSeedsLabRebuttal
    ? `\n2. STATUTORY BAR AGAINST POST-HARVEST 'GERMINATION / EFFICACY / FCR' EXCUSES:\n   That you accepted all batches without any protest within the inspection window (Sale of Goods Act, 1930 Section 42) and sold the stock onward to farmers/growers. Under the Seeds Act, 1966, the Insecticides Act, 1968, and feed quality testing protocols, any claim of low germination, pesticide efficacy, or batch mycotoxin/FCR variance is legally untenable unless backed by statutory sealed sampling by a notified Agriculture/Feed Inspector and an accredited Government Laboratory Failure Report. My client holds batch-wise Quality Control Certificates of Analysis (COAs) and retention samples proving 100% standard compliance; oral post-harvest farmer excuses raised solely to withhold ${formatINR(agroForm.ledgerBalance)} carry zero evidentiary value.\n`
    : ""
}${
  agroForm.includeSection20Warning
    ? `\n${agroForm.includeSeedsLabRebuttal ? "3" : "2"}. INTIMATION OF SECURITY CHEQUE PRESENTATION (NI ACT s.20 & s.138):\n   Take notice that as security towards your crystallized seasonal credit ledger, you handed over Cheque No. ${agroForm.securityChequeNo} drawn on ${agroForm.securityChequeBank} (authorized for completion against crystallized dues under Section 20 of the NI Act, 1881 and settled law in Sripati Singh v. State of Jharkhand). Unless you remit ${formatINR(agroForm.ledgerBalance)} within ${agroForm.paymentDeadlineDays} days, my client shall present Cheque No. ${agroForm.securityChequeNo} dated ${agroForm.securityChequeDate} for ${formatINR(agroForm.securityChequeAmount)}. Any dishonour ('Funds Insufficient' / 'Payment Stopped by Drawer') shall trigger criminal prosecution under Sections 138 & 141 of the NI Act alongside up to 20% interim compensation under Section 143A.\n`
    : ""
}${
  agroForm.includeMsmed43Bh
    ? `\n${agroForm.includeSeedsLabRebuttal && agroForm.includeSection20Warning ? "4" : agroForm.includeSeedsLabRebuttal || agroForm.includeSection20Warning ? "3" : "2"}. MSMED ACT s.16 COMPOUND INTEREST & INCOME TAX SECTION 43B(h) ALERT:\n   My client holds valid Micro/Small Udyam Registration (${agroForm.companyUdyam}). Non-payment beyond the statutory 45-day ceiling attracts monthly compound interest at 3 times the RBI Bank Rate under Section 16 of the MSMED Act, 2006, MSEFC arbitration filing on MSME Samadhaan, and mandatory disallowance of your entire unpaid purchase expenditure under Section 43B(h) of the Income-tax Act, 1961 in your Form 3CD tax audit.\n`
    : ""
}
FINAL PAYMENT DEADLINE (${agroForm.paymentDeadlineDays} DAYS):
You are hereby called upon to clear the entire principal sum of ${formatINR(agroForm.ledgerBalance)} together with accrued interest within ${agroForm.paymentDeadlineDays} days of receipt of this notice via RTGS/NEFT, failing which my client shall initiate concurrent proceedings under NI Act s.138, Order XXXVII CPC / Commercial Courts Act, and Order XXXVIII Rule 5 attachment before judgment solely at your cost and peril.

Yours faithfully,
${agroForm.advocateName}
Advocate (Enrolment No. ${agroForm.advocateEnrolment})
Counsel for ${agroForm.companyName}`;
    }

    // Tab 3: Post-Auction Deficit Recovery Follow-Up Notice
    return `BY REGISTERED POST A.D. (RPAD) / SPEED POST / EMAIL / WHATSAPP
====================================================================
Ref. No.: ${deficitForm.noticeRef}
Date: ${deficitForm.noticeDate}

POST-AUCTION FINAL STATEMENT OF ACCOUNT & DEFICIT-RENT DEMAND NOTICE
[Under Section 176 of the Indian Contract Act, 1872 & Order XXXVII CPC / Commercial Courts Act]

TO,
${deficitForm.depositorName}

FROM,
${deficitForm.storageName} (Through Authorized Legal Counsel)

SUBJECT: FINAL ACCOUNT OF PUBLIC AUCTION HELD ON ${deficitForm.auctionDate} FOR ${deficitForm.commodityAndBags} (LOT ${deficitForm.lotReceiptNo}) AND ${deficitForm.deficitDeadlineDays}-DAY DEMAND FOR RECOVERABLE DEFICIT BALANCE OF ${formatINR(deficitRecoverable)}.

Sir / Madam,

1. LAWFUL EXECUTION OF PUBLIC AUCTION:
   Consequent to your failure to redeem ${deficitForm.commodityAndBags} stored in ${deficitForm.chamberNo} despite our Statutory Pre-Auction Registered Notice dated ${deficitForm.preAuctionNoticeDate} and public newspaper advertisement published on ${deficitForm.newspaperPublicationDate}, the abandoned commodity was lawfully auctioned on ${deficitForm.auctionDate} in full compliance with Section 176 of the Indian Contract Act and State Cold Storage Rules. Continuous video recording, signed 3-bidder Panchnama, and APMC prevailing mandi rate certificates are preserved on record.

2. CERTIFIED POST-AUCTION STATEMENT OF ACCOUNT:
   (A) Total Crystallized Storage Rent & Over-Season Charges : ${formatINR(deficitForm.totalRentAndSurcharge)}
   (B) Gross Public Auction Realization Proceeds             : ${formatINR(deficitForm.grossAuctionProceeds)}
   (C) Less: Advertisement, RPAD, Labour & Panchnama Costs   : (-) ${formatINR(deficitForm.auctionExpenses)}
   (D) Net Auction Proceeds Credited to Your Ledger (B - C)  : ${formatINR(deficitNetRealization)}
   --------------------------------------------------------------------
   (E) NET RECOVERABLE DEFICIT BALANCE DUE (A - D)           : ${formatINR(deficitRecoverable)}

3. STATUTORY RIGHT TO RECOVER SHORTFALL (INDIAN CONTRACT ACT s.176):
   Under the express mandate of Section 176 of the Indian Contract Act, 1872, "if the proceeds of such sale are less than the amount due in respect of the debt or promise, the pawnor/bailor is still liable to pay the balance." You are accordingly called upon to remit the deficit balance of ${formatINR(deficitRecoverable)} within ${deficitForm.deficitDeadlineDays} days of receipt of this Final Statement.

4. ESCALATION UPON NON-PAYMENT:
   Failing payment within ${deficitForm.deficitDeadlineDays} days, my client shall:
   (i) Present ${deficitForm.securityChequeRef} for the crystallized deficit balance of ${formatINR(deficitRecoverable)} and initiate NI Act s.138 proceedings upon dishonour; and/or
   (ii) Institute a Summary Suit under Order XXXVII CPC / Commercial Court recovery action (alongside Order XXXVIII Rule 5 attachment before judgment) claiming ${formatINR(deficitRecoverable)} + 18% p.a. commercial interest and full litigation costs.

Yours faithfully,
Authorized Legal Counsel for ${deficitForm.storageName}`;
  }, [activeTab, csForm, csTotalDues, agroForm, deficitForm, deficitNetRealization, deficitRecoverable]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadDoc = () => {
    const filename =
      activeTab === "cold-storage"
        ? "Cold-Storage-Pre-Auction-Registered-Notice.doc"
        : activeTab === "agro-dealer"
          ? "Agro-Input-Feed-Dealer-Ledger-Demand-Notice.doc"
          : "Post-Auction-Deficit-Rent-Recovery-Notice.doc";

    const escaped = generatedText
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\n/g, "<br/>");

    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${filename}</title></head><body style="font-family: 'Times New Roman', serif; font-size: 12pt; line-height: 1.5; color: #111;">${escaped}</body></html>`;
    const blob = new Blob([html], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const win = window.open("", "_blank", "width=850,height=900");
    if (!win) return;
    const escaped = generatedText
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    win.document.write(
      `<!DOCTYPE html><html><head><title>Legal Notice Draft — LegalRecovery.in</title><style>body{font-family:Georgia,serif;padding:36px;line-height:1.55;font-size:13px;color:#111;}pre{white-space:pre-wrap;font-family:inherit;}</style></head><body><pre>${escaped}</pre></body></html>`
    );
    win.document.close();
    win.focus();
    win.print();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Top Mode Switcher Bar */}
      <div className="bg-slate-900 text-white p-4 sm:p-5 border-b border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-red-400">
              Live Editable Commercial Notice Pack (IND-21)
            </span>
            <p className="text-sm sm:text-base font-bold text-white mt-0.5">
              Switch Between Pre-Auction Notice, Agro-Dealer Ledger Demand &amp; Post-Auction Deficit Clause
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold text-emerald-300">
            Word (.doc) &middot; Copy &middot; Print Ready
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("cold-storage")}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold text-left transition-all cursor-pointer border ${
              activeTab === "cold-storage"
                ? "bg-[#DC2626] text-white border-[#DC2626] shadow-md"
                : "bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className="block text-[10px] uppercase tracking-wider opacity-80">Template 1</span>
            Cold Storage Pre-Auction RPAD Notice
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("agro-dealer")}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold text-left transition-all cursor-pointer border ${
              activeTab === "agro-dealer"
                ? "bg-[#DC2626] text-white border-[#DC2626] shadow-md"
                : "bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className="block text-[10px] uppercase tracking-wider opacity-80">Template 2</span>
            Agro-Input &amp; Feed Dealer Ledger Notice
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("deficit-followup")}
            className={`px-3.5 py-2.5 rounded-xl text-xs font-bold text-left transition-all cursor-pointer border ${
              activeTab === "deficit-followup"
                ? "bg-[#DC2626] text-white border-[#DC2626] shadow-md"
                : "bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span className="block text-[10px] uppercase tracking-wider opacity-80">Follow-Up Clause</span>
            Post-Auction Deficit-Rent Notice (s.176)
          </button>
        </div>
      </div>

      {/* Split Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-12 divide-y xl:divide-y-0 xl:divide-x divide-slate-200">
        {/* Left: Editable Form Controls */}
        <div className="xl:col-span-5 p-4 sm:p-5 bg-slate-50/70 space-y-4">
          {activeTab === "cold-storage" && (
            <>
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Load Cold-Chain Preset
                </span>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(COLD_STORAGE_PRESETS).map(([key, preset]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCsForm(preset)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                        csForm.presetLabel === preset.presetLabel
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-300 hover:border-[#DC2626]"
                      }`}
                    >
                      {preset.presetLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block sm:col-span-2">
                  <span className="text-[11px] font-semibold text-slate-700">Cold Storage Name</span>
                  <input
                    type="text"
                    value={csForm.storageName}
                    onChange={(e) => setCsForm({ ...csForm, storageName: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[11px] font-semibold text-slate-700">Depositor / Trader Name</span>
                  <input
                    type="text"
                    value={csForm.depositorName}
                    onChange={(e) => setCsForm({ ...csForm, depositorName: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Lot / Bond Receipt No.</span>
                  <input
                    type="text"
                    value={csForm.lotReceiptNo}
                    onChange={(e) => setCsForm({ ...csForm, lotReceiptNo: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Chamber No. &amp; Racks</span>
                  <input
                    type="text"
                    value={csForm.chamberNo}
                    onChange={(e) => setCsForm({ ...csForm, chamberNo: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[11px] font-semibold text-slate-700">Commodity &amp; Packaging</span>
                  <input
                    type="text"
                    value={csForm.commodity}
                    onChange={(e) => setCsForm({ ...csForm, commodity: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Bag Count</span>
                  <input
                    type="number"
                    value={csForm.bagCount}
                    onChange={(e) => setCsForm({ ...csForm, bagCount: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Redemption Window (Days)</span>
                  <input
                    type="number"
                    value={csForm.redemptionDays}
                    onChange={(e) => setCsForm({ ...csForm, redemptionDays: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[11px] font-semibold text-slate-700">Storage Period</span>
                  <input
                    type="text"
                    value={csForm.storagePeriod}
                    onChange={(e) => setCsForm({ ...csForm, storagePeriod: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Accrued Rent Due (&#8377;)</span>
                  <input
                    type="number"
                    value={csForm.rentDue}
                    onChange={(e) => setCsForm({ ...csForm, rentDue: Number(e.target.value) })}
                    className="mt-1 w-full rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Power / Handling Surcharge (&#8377;)</span>
                  <input
                    type="number"
                    value={csForm.surchargeAndHandling}
                    onChange={(e) =>
                      setCsForm({ ...csForm, surchargeAndHandling: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Proposed Auction Date</span>
                  <input
                    type="text"
                    value={csForm.auctionDate}
                    onChange={(e) => setCsForm({ ...csForm, auctionDate: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Auction Venue</span>
                  <input
                    type="text"
                    value={csForm.auctionVenue}
                    onChange={(e) => setCsForm({ ...csForm, auctionVenue: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                <label className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={csForm.includeDeficitClause}
                    onChange={(e) => setCsForm({ ...csForm, includeDeficitClause: e.target.checked })}
                    className="accent-[#DC2626]"
                  />
                  <span className="font-semibold text-slate-800">s.176 Deficit Reservation</span>
                </label>
                <label className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={csForm.includeBankWhrNotice}
                    onChange={(e) => setCsForm({ ...csForm, includeBankWhrNotice: e.target.checked })}
                    className="accent-[#DC2626]"
                  />
                  <span className="font-semibold text-slate-800">CC Pledgee Bank (WHR)</span>
                </label>
              </div>
            </>
          )}

          {activeTab === "agro-dealer" && (
            <>
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Load Agro / Feed Preset
                </span>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(AGRO_DEALER_PRESETS).map(([key, preset]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setAgroForm(preset)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                        agroForm.presetLabel === preset.presetLabel
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-300 hover:border-[#DC2626]"
                      }`}
                    >
                      {preset.presetLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block sm:col-span-2">
                  <span className="text-[11px] font-semibold text-slate-700">Creditor Company / Mill Name</span>
                  <input
                    type="text"
                    value={agroForm.companyName}
                    onChange={(e) => setAgroForm({ ...agroForm, companyName: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[11px] font-semibold text-slate-700">Defaulting Dealer / Krishi Kendra Name</span>
                  <input
                    type="text"
                    value={agroForm.dealerFirmName}
                    onChange={(e) => setAgroForm({ ...agroForm, dealerFirmName: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Ledger Balance (&#8377;)</span>
                  <input
                    type="number"
                    value={agroForm.ledgerBalance}
                    onChange={(e) =>
                      setAgroForm({
                        ...agroForm,
                        ledgerBalance: Number(e.target.value),
                        securityChequeAmount: Number(e.target.value),
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Payment Deadline (Days)</span>
                  <input
                    type="number"
                    value={agroForm.paymentDeadlineDays}
                    onChange={(e) =>
                      setAgroForm({ ...agroForm, paymentDeadlineDays: Number(e.target.value) })
                    }
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-[11px] font-semibold text-slate-700">Overdue Invoice &amp; E-Way / LR List</span>
                  <textarea
                    rows={3}
                    value={agroForm.invoiceList}
                    onChange={(e) => setAgroForm({ ...agroForm, invoiceList: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Security Cheque No.</span>
                  <input
                    type="text"
                    value={agroForm.securityChequeNo}
                    onChange={(e) => setAgroForm({ ...agroForm, securityChequeNo: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-slate-700">Drawee Bank &amp; Branch</span>
                  <input
                    type="text"
                    value={agroForm.securityChequeBank}
                    onChange={(e) => setAgroForm({ ...agroForm, securityChequeBank: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-[11px]">
                <label className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2.5 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agroForm.includeSeedsLabRebuttal}
                    onChange={(e) =>
                      setAgroForm({ ...agroForm, includeSeedsLabRebuttal: e.target.checked })
                    }
                    className="accent-[#DC2626]"
                  />
                  <span className="font-semibold text-slate-800">Lab COA Bar</span>
                </label>
                <label className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2.5 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agroForm.includeSection20Warning}
                    onChange={(e) =>
                      setAgroForm({ ...agroForm, includeSection20Warning: e.target.checked })
                    }
                    className="accent-[#DC2626]"
                  />
                  <span className="font-semibold text-slate-800">NI s.20/138 PDC</span>
                </label>
                <label className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2.5 py-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agroForm.includeMsmed43Bh}
                    onChange={(e) =>
                      setAgroForm({ ...agroForm, includeMsmed43Bh: e.target.checked })
                    }
                    className="accent-[#DC2626]"
                  />
                  <span className="font-semibold text-slate-800">s.16 &amp; 43B(h)</span>
                </label>
              </div>
            </>
          )}

          {activeTab === "deficit-followup" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block sm:col-span-2">
                <span className="text-[11px] font-semibold text-slate-700">Cold Storage Entity</span>
                <input
                  type="text"
                  value={deficitForm.storageName}
                  onChange={(e) => setDeficitForm({ ...deficitForm, storageName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[11px] font-semibold text-slate-700">Defaulting Trader / Depositor</span>
                <input
                  type="text"
                  value={deficitForm.depositorName}
                  onChange={(e) => setDeficitForm({ ...deficitForm, depositorName: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-semibold text-slate-700">Total Rent &amp; Charges (&#8377;)</span>
                <input
                  type="number"
                  value={deficitForm.totalRentAndSurcharge}
                  onChange={(e) =>
                    setDeficitForm({ ...deficitForm, totalRentAndSurcharge: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-semibold text-slate-700">Gross Auction Proceeds (&#8377;)</span>
                <input
                  type="number"
                  value={deficitForm.grossAuctionProceeds}
                  onChange={(e) =>
                    setDeficitForm({ ...deficitForm, grossAuctionProceeds: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-emerald-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-semibold text-slate-700">Auction &amp; Ad Expenses (&#8377;)</span>
                <input
                  type="number"
                  value={deficitForm.auctionExpenses}
                  onChange={(e) =>
                    setDeficitForm({ ...deficitForm, auctionExpenses: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11px] font-semibold text-slate-700">Final Payment Window (Days)</span>
                <input
                  type="number"
                  value={deficitForm.deficitDeadlineDays}
                  onChange={(e) =>
                    setDeficitForm({ ...deficitForm, deficitDeadlineDays: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[11px] font-semibold text-slate-700">Held Security Cheque Reference</span>
                <input
                  type="text"
                  value={deficitForm.securityChequeRef}
                  onChange={(e) =>
                    setDeficitForm({ ...deficitForm, securityChequeRef: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#DC2626] focus:outline-none"
                />
              </label>

              <div className="sm:col-span-2 rounded-xl bg-slate-900 text-white p-3.5 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">Net Auction Credit (Proceeds &minus; Costs):</span>
                  <span className="font-bold text-emerald-400">{formatINR(deficitNetRealization)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-700 pt-1.5">
                  <span className="font-bold text-white">Recoverable Deficit Claim (s.176):</span>
                  <span className="font-black text-red-400">{formatINR(deficitRecoverable)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Live Statutory Draft Output */}
        <div className="xl:col-span-7 p-4 sm:p-5 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {activeTab === "cold-storage"
                ? `Template 1 Preview (${csForm.noticeRef})`
                : activeTab === "agro-dealer"
                  ? `Template 2 Preview (${agroForm.noticeRef})`
                  : `Post-Auction Deficit Follow-Up (${deficitForm.noticeRef})`}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {copied ? "Copied!" : "Copy Notice"}
              </button>
              <button
                type="button"
                onClick={handleDownloadDoc}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors cursor-pointer"
              >
                Download Word (.doc)
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-300 transition-colors cursor-pointer"
              >
                Print / PDF
              </button>
            </div>
          </div>

          <pre className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 text-[11px] sm:text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed max-h-[540px] overflow-y-auto">
            {generatedText}
          </pre>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
            <span>
              {activeTab === "cold-storage" && (
                <>
                  Crystallized Rent Claim: <strong className="text-slate-900">{formatINR(csTotalDues)}</strong> &middot; {csForm.redemptionDays}-Day Redemption Window
                </>
              )}
              {activeTab === "agro-dealer" && (
                <>
                  Dealer Ledger Claim: <strong className="text-slate-900">{formatINR(agroForm.ledgerBalance)}</strong> &middot; NI s.20/138 Ready
                </>
              )}
              {activeTab === "deficit-followup" && (
                <>
                  Post-Auction Deficit Balance: <strong className="text-slate-900">{formatINR(deficitRecoverable)}</strong> under Contract Act s.176
                </>
              )}
            </span>
            <Link href="/user/new-recovery" className="text-[#DC2626] font-bold hover:underline">
              Serve on Advocate Letterhead &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
