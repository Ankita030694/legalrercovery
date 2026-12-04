export type VerifiedStateCode =
  | "delhi"
  | "maharashtra"
  | "karnataka"
  | "uttar-pradesh"
  | "haryana"
  | "tamil-nadu";

export type StateSelectionCode = VerifiedStateCode | "other";

export type MoneySuitType = "ordinary-civil" | "order-37-summary";

export interface CourtFeeSlabSummary {
  rangeLabel: string;
  rateLabel: string;
}

export interface StateCourtFeeSchedule {
  code: VerifiedStateCode;
  name: string;
  majorCities: string;
  statuteName: string;
  scheduleRef: string;
  sourceName: string;
  sourceUrl: string;
  asOf: string;
  isCapped: boolean;
  maxCap: number | null;
  capSummary: string;
  lowerBoundNote?: string;
  summarySuitNote: string;
  refundProvision: string;
  slabs: CourtFeeSlabSummary[];
  calculateFee: (claimValue: number) => {
    fee: number;
    slabApplied: string;
    isApproximateLowerSlab: boolean;
  };
}

export interface OtherIndianStateOption {
  name: string;
  statuteHint: string;
}

export const OTHER_INDIAN_STATES: OtherIndianStateOption[] = [
  { name: "Gujarat", statuteHint: "Gujarat Court-Fees Act, 2004" },
  { name: "West Bengal", statuteHint: "West Bengal Court-Fees Act, 1970" },
  { name: "Rajasthan", statuteHint: "Rajasthan Court-Fees and Suits Valuation Act, 1961" },
  { name: "Telangana", statuteHint: "Telangana Court-Fees and Suits Valuation Act, 1956" },
  { name: "Andhra Pradesh", statuteHint: "Andhra Pradesh Court-Fees and Suits Valuation Act, 1956" },
  { name: "Kerala", statuteHint: "Kerala Court-Fees and Suits Valuation Act, 1959" },
  { name: "Madhya Pradesh", statuteHint: "Court-Fees Act, 1870 (MP Amendments)" },
  { name: "Punjab", statuteHint: "Court-Fees Act, 1870 (Punjab Amendments)" },
  { name: "Bihar", statuteHint: "Court-Fees Act, 1870 (Bihar Amendments)" },
  { name: "Odisha", statuteHint: "Court-Fees Act, 1870 (Orissa Amendments)" },
  { name: "Assam", statuteHint: "Court-Fees Act, 1870 (Assam Amendments)" },
  { name: "Jharkhand / Chhattisgarh / Uttarakhand / Other UT", statuteHint: "Applicable State Court-Fees Act" },
];

export const VERIFIED_COURT_FEE_SCHEDULES: Record<VerifiedStateCode, StateCourtFeeSchedule> = {
  delhi: {
    code: "delhi",
    name: "Delhi (NCT)",
    majorCities: "New Delhi, Saket, Tis Hazari, Rohini, Dwarka",
    statuteName: "Court-Fees Act, 1870 (as applicable to NCT of Delhi)",
    scheduleRef: "Schedule I, Article 1 (2012 Amendment struck down in Oct 2013)",
    sourceName: "India Code — The Court-Fees Act, 1870 (Delhi HC Bar Assn. v. GNCTD)",
    sourceUrl: "https://www.indiacode.nic.in/handle/123456789/2338",
    asOf: "2026-12-04",
    isCapped: false,
    maxCap: null,
    capSummary: "Uncapped (~₹48.80 per ₹5,000 above ₹50,000)",
    lowerBoundNote:
      "Claims up to ₹10,000 follow granular statutory micro-slabs totaling ₹1,126 at ₹10,000; verify exact fractional e-stamp at the Delhi District Court filing counter.",
    summarySuitNote:
      "Order XXXVII summary suits in Delhi attract the exact same Schedule I Article 1 ad-valorem fee as ordinary money suits.",
    refundProvision:
      "100% refund under Section 16 (Court-Fees Act) & Section 21 (Legal Services Authorities Act) on Lok Adalat / s.89 CPC settlement; 50% under Section 16A (Delhi Amendment) on early out-of-court compromise.",
    slabs: [
      { rangeLabel: "Up to ₹10,000", rateLabel: "Progressive micro-slabs (₹1,126 at ₹10,000)" },
      { rangeLabel: "₹10,001 – ₹20,000", rateLabel: "₹1,126 + ₹36.50 per ₹500 (or part)" },
      { rangeLabel: "₹20,001 – ₹30,000", rateLabel: "₹1,856 + ₹48.80 per ₹1,000 (or part)" },
      { rangeLabel: "₹30,001 – ₹50,000", rateLabel: "₹2,344 + ₹48.80 per ₹2,000 (or part)" },
      { rangeLabel: "Above ₹50,000", rateLabel: "₹2,832 + ₹48.80 per ₹5,000 (or part) — uncapped" },
    ],
    calculateFee: (rawValue: number) => {
      const v = Math.max(0, rawValue);
      if (v <= 0) {
        return { fee: 0, slabApplied: "Zero valuation", isApproximateLowerSlab: false };
      }
      if (v <= 10000) {
        // Exact micro-slabs total ₹1,126 at ₹10,000; proportional estimate flagged for lower micro-slab verification
        const fee = Math.max(10, Math.ceil((v / 10000) * 1126));
        return {
          fee,
          slabApplied: "Up to ₹10,000 (micro-slab table up to ₹1,126)",
          isApproximateLowerSlab: v < 10000,
        };
      }
      if (v <= 20000) {
        const blocks = Math.ceil((v - 10000) / 500);
        return {
          fee: Math.ceil(1126 + blocks * 36.5),
          slabApplied: "₹10,001 – ₹20,000 (₹1,126 + ₹36.50 per ₹500)",
          isApproximateLowerSlab: false,
        };
      }
      if (v <= 30000) {
        const blocks = Math.ceil((v - 20000) / 1000);
        return {
          fee: Math.ceil(1856 + blocks * 48.8),
          slabApplied: "₹20,001 – ₹30,000 (₹1,856 + ₹48.80 per ₹1,000)",
          isApproximateLowerSlab: false,
        };
      }
      if (v <= 50000) {
        const blocks = Math.ceil((v - 30000) / 2000);
        return {
          fee: Math.ceil(2344 + blocks * 48.8),
          slabApplied: "₹30,001 – ₹50,000 (₹2,344 + ₹48.80 per ₹2,000)",
          isApproximateLowerSlab: false,
        };
      }
      const blocks = Math.ceil((v - 50000) / 5000);
      return {
        fee: Math.ceil(2832 + blocks * 48.8),
        slabApplied: "Above ₹50,000 (₹2,832 + ₹48.80 per ₹5,000 or part)",
        isApproximateLowerSlab: false,
      };
    },
  },

  maharashtra: {
    code: "maharashtra",
    name: "Maharashtra",
    majorCities: "Mumbai, Pune, Thane, Nagpur, Nashik",
    statuteName: "Maharashtra Court-fees Act, 1959",
    scheduleRef: "Schedule I, Article 1 (Statutory Max Cap ₹3,00,000)",
    sourceName: "India Code — Maharashtra Court-fees Act, 1959",
    sourceUrl: "https://www.indiacode.nic.in/handle/123456789/16058",
    asOf: "2026-12-04",
    isCapped: true,
    maxCap: 300000,
    capSummary: "Capped at ₹3,00,000 (reached at ~₹2.39 Cr)",
    lowerBoundNote:
      "Claims below ₹1,00,000 follow granular Schedule I table steps (₹200 up to ₹1,000; ₹1,505 at ₹10,000; ₹5,080 at ₹50,000; ₹6,430 at ₹1,00,000). Verify exact lower-bracket stamp at the Civil Court registry.",
    summarySuitNote:
      "Summary suits under Order XXXVII CPC (Bombay City Civil Court / High Court / District Courts) carry the full Schedule I Article 1 ad-valorem fee up to the ₹3,00,000 cap.",
    refundProvision:
      "100% refund on Lok Adalat award (s.21 Legal Services Authorities Act) or s.89 CPC mediation settlement; staged refunds also available under Section 43 of the Maharashtra Court-fees Act, 1959.",
    slabs: [
      { rangeLabel: "Up to ₹1,000", rateLabel: "₹200 minimum fee" },
      { rangeLabel: "₹1,001 – ₹10,000", rateLabel: "Graduated slabs reaching ₹1,505 at ₹10,000" },
      { rangeLabel: "₹10,001 – ₹50,000", rateLabel: "Graduated slabs reaching ₹5,080 at ₹50,000" },
      { rangeLabel: "₹50,001 – ₹1,00,000", rateLabel: "Graduated slabs reaching ₹6,430 at ₹1,00,000" },
      { rangeLabel: "₹1,00,001 – ₹11,00,000", rateLabel: "₹6,430 + ₹200 per ₹10,000 (or part)" },
      { rangeLabel: "Above ₹11,00,000", rateLabel: "₹26,430 + ₹1,200 per ₹1,00,000 (or part), max ₹3,00,000" },
    ],
    calculateFee: (rawValue: number) => {
      const v = Math.max(0, rawValue);
      if (v <= 0) {
        return { fee: 0, slabApplied: "Zero valuation", isApproximateLowerSlab: false };
      }
      if (v <= 1000) {
        return {
          fee: 200,
          slabApplied: "Up to ₹1,000 (₹200 minimum)",
          isApproximateLowerSlab: false,
        };
      }
      if (v <= 10000) {
        const fee = Math.round(200 + ((v - 1000) / 9000) * (1505 - 200));
        return {
          fee,
          slabApplied: "₹1,001 – ₹10,000 (table reaches ₹1,505 at ₹10,000)",
          isApproximateLowerSlab: v < 10000,
        };
      }
      if (v <= 50000) {
        const fee = Math.round(1505 + ((v - 10000) / 40000) * (5080 - 1505));
        return {
          fee,
          slabApplied: "₹10,001 – ₹50,000 (table reaches ₹5,080 at ₹50,000)",
          isApproximateLowerSlab: v < 50000,
        };
      }
      if (v <= 100000) {
        const fee = Math.round(5080 + ((v - 50000) / 50000) * (6430 - 5080));
        return {
          fee,
          slabApplied: "₹50,001 – ₹1,00,000 (table reaches ₹6,430 at ₹1,00,000)",
          isApproximateLowerSlab: v < 100000,
        };
      }
      if (v <= 1100000) {
        const blocks = Math.ceil((v - 100000) / 10000);
        return {
          fee: 6430 + blocks * 200,
          slabApplied: "₹1,00,001 – ₹11,00,000 (₹6,430 + ₹200 per ₹10,000 or part)",
          isApproximateLowerSlab: false,
        };
      }
      const blocks = Math.ceil((v - 1100000) / 100000);
      const rawFee = 26430 + blocks * 1200;
      const capped = Math.min(300000, rawFee);
      return {
        fee: capped,
        slabApplied:
          capped >= 300000
            ? "Statutory Maximum Cap Applied (₹3,00,000 ceiling)"
            : "Above ₹11,00,000 (₹26,430 + ₹1,200 per ₹1,00,000 or part, cap ₹3L)",
        isApproximateLowerSlab: false,
      };
    },
  },

  karnataka: {
    code: "karnataka",
    name: "Karnataka",
    majorCities: "Bengaluru, Mysuru, Mangaluru, Hubballi",
    statuteName: "Karnataka Court-Fees and Suits Valuation Act, 1958",
    scheduleRef: "Schedule I, Article 1 (as substituted by Karnataka Act 2 of 1993)",
    sourceName: "India Code — Karnataka Court-Fees and Suits Valuation Act, 1958",
    sourceUrl: "https://www.indiacode.nic.in/handle/123456789/7705",
    asOf: "2026-12-04",
    isCapped: false,
    maxCap: null,
    capSummary: "Uncapped (tiered 7.5% down to 0.5% above ₹80L)",
    summarySuitNote:
      "Both ordinary money recovery plaints and Order XXXVII summary suits in Karnataka courts pay full Schedule I Article 1 ad-valorem fees.",
    refundProvision:
      "100% refund under Section 66 of the Karnataka Court-Fees Act (as amended) on settlement through Lok Adalat (s.21) or Section 89 CPC mediation.",
    slabs: [
      { rangeLabel: "Up to ₹15,000", rateLabel: "2.5% of value" },
      { rangeLabel: "₹15,001 – ₹75,000", rateLabel: "₹375 + 7.5% of excess" },
      { rangeLabel: "₹75,001 – ₹2,50,000", rateLabel: "₹4,875 + 7.0% of excess" },
      { rangeLabel: "₹2,50,001 – ₹5,00,000", rateLabel: "₹17,125 + 6.5% of excess" },
      { rangeLabel: "₹5,00,001 – ₹7,50,000", rateLabel: "₹33,375 + 6.0% of excess" },
      { rangeLabel: "₹7,50,001 – ₹10,00,000", rateLabel: "₹48,375 + 5.5% of excess" },
      { rangeLabel: "₹10,00,001 – ₹15,00,000", rateLabel: "₹62,125 + 5.0% of excess" },
      { rangeLabel: "₹15,00,001 – ₹50,00,000", rateLabel: "Steps down 4.5% -> 2.5% (₹2,02,125 at ₹50L)" },
      { rangeLabel: "₹50,00,001 – ₹80,00,000", rateLabel: "Steps down 2.0% -> 1.0% (₹2,47,125 at ₹80L)" },
      { rangeLabel: "Above ₹80,00,000", rateLabel: "₹2,47,125 + 0.5% of excess — uncapped" },
    ],
    calculateFee: (rawValue: number) => {
      const v = Math.max(0, rawValue);
      if (v <= 0) return { fee: 0, slabApplied: "Zero valuation", isApproximateLowerSlab: false };
      if (v <= 15000) return { fee: Math.round(v * 0.025), slabApplied: "Up to ₹15,000 (2.5%)", isApproximateLowerSlab: false };
      if (v <= 75000) return { fee: Math.round(375 + (v - 15000) * 0.075), slabApplied: "₹15,001 – ₹75,000 (₹375 + 7.5%)", isApproximateLowerSlab: false };
      if (v <= 250000) return { fee: Math.round(4875 + (v - 75000) * 0.07), slabApplied: "₹75,001 – ₹2,50,000 (₹4,875 + 7.0%)", isApproximateLowerSlab: false };
      if (v <= 500000) return { fee: Math.round(17125 + (v - 250000) * 0.065), slabApplied: "₹2,50,001 – ₹5,00,000 (₹17,125 + 6.5%)", isApproximateLowerSlab: false };
      if (v <= 750000) return { fee: Math.round(33375 + (v - 500000) * 0.06), slabApplied: "₹5,00,001 – ₹7,50,000 (₹33,375 + 6.0%)", isApproximateLowerSlab: false };
      if (v <= 1000000) return { fee: Math.round(48375 + (v - 750000) * 0.055), slabApplied: "₹7,50,001 – ₹10,00,000 (₹48,375 + 5.5%)", isApproximateLowerSlab: false };
      if (v <= 1500000) return { fee: Math.round(62125 + (v - 1000000) * 0.05), slabApplied: "₹10,00,001 – ₹15,00,000 (₹62,125 + 5.0%)", isApproximateLowerSlab: false };
      if (v <= 2000000) return { fee: Math.round(87125 + (v - 1500000) * 0.045), slabApplied: "₹15,00,001 – ₹20,00,000 (₹87,125 + 4.5%)", isApproximateLowerSlab: false };
      if (v <= 2500000) return { fee: Math.round(109625 + (v - 2000000) * 0.04), slabApplied: "₹20,00,001 – ₹25,00,000 (₹1,09,625 + 4.0%)", isApproximateLowerSlab: false };
      if (v <= 3000000) return { fee: Math.round(129625 + (v - 2500000) * 0.035), slabApplied: "₹25,00,001 – ₹30,00,000 (₹1,29,625 + 3.5%)", isApproximateLowerSlab: false };
      if (v <= 4000000) return { fee: Math.round(147125 + (v - 3000000) * 0.03), slabApplied: "₹30,00,001 – ₹40,00,000 (₹1,47,125 + 3.0%)", isApproximateLowerSlab: false };
      if (v <= 5000000) return { fee: Math.round(177125 + (v - 4000000) * 0.025), slabApplied: "₹40,00,001 – ₹50,00,000 (₹1,77,125 + 2.5%)", isApproximateLowerSlab: false };
      if (v <= 6000000) return { fee: Math.round(202125 + (v - 5000000) * 0.02), slabApplied: "₹50,00,001 – ₹60,00,000 (₹2,02,125 + 2.0%)", isApproximateLowerSlab: false };
      if (v <= 7000000) return { fee: Math.round(222125 + (v - 6000000) * 0.015), slabApplied: "₹60,00,001 – ₹70,00,000 (₹2,22,125 + 1.5%)", isApproximateLowerSlab: false };
      if (v <= 8000000) return { fee: Math.round(237125 + (v - 7000000) * 0.01), slabApplied: "₹70,00,001 – ₹80,00,000 (₹2,37,125 + 1.0%)", isApproximateLowerSlab: false };
      return {
        fee: Math.round(247125 + (v - 8000000) * 0.005),
        slabApplied: "Above ₹80,00,000 (₹2,47,125 + 0.5% of excess)",
        isApproximateLowerSlab: false,
      };
    },
  },

  "uttar-pradesh": {
    code: "uttar-pradesh",
    name: "Uttar Pradesh",
    majorCities: "Noida, Ghaziabad, Lucknow, Kanpur, Agra",
    statuteName: "Court-Fees Act, 1870 (as amended in Uttar Pradesh)",
    scheduleRef: "Schedule I, Article 1 (₹37.50 per ₹500 above ₹10,000)",
    sourceName: "India Code — Court-Fees Act, 1870 & UP E-Court Fees Rules",
    sourceUrl: "https://www.indiacode.nic.in/handle/123456789/2338",
    asOf: "2026-12-04",
    isCapped: false,
    maxCap: null,
    capSummary: "Uncapped (~7.5% above ₹10,000; ₹37.50 per ₹500)",
    lowerBoundNote:
      "Claims up to ₹10,000 follow UP fractional micro-slabs (₹825 cumulative base at ₹10,000). Verify exact small-value stamp and summons process fee at the local UP civil court filing counter.",
    summarySuitNote:
      "Order XXXVII summary suits in Noida, Ghaziabad, and UP district courts require the full Schedule I Article 1 ad-valorem e-court fee at institution.",
    refundProvision:
      "100% court-fee refund certificate issued under Section 16 (Court-Fees Act) & Section 21 (Legal Services Authorities Act) when settled via Lok Adalat or s.89 CPC mediation.",
    slabs: [
      { rangeLabel: "Up to ₹10,000", rateLabel: "Progressive micro-slabs (₹825 base at ₹10,000)" },
      { rangeLabel: "Above ₹10,000", rateLabel: "₹825 + ₹37.50 per ₹500 (or part) — ~7.5% uncapped" },
    ],
    calculateFee: (rawValue: number) => {
      const v = Math.max(0, rawValue);
      if (v <= 0) return { fee: 0, slabApplied: "Zero valuation", isApproximateLowerSlab: false };
      if (v <= 10000) {
        const fee = Math.max(10, Math.ceil((v / 10000) * 825));
        return {
          fee,
          slabApplied: "Up to ₹10,000 (UP lower micro-slabs up to ₹825)",
          isApproximateLowerSlab: v < 10000,
        };
      }
      const blocks = Math.ceil((v - 10000) / 500);
      return {
        fee: Math.ceil(825 + blocks * 37.5),
        slabApplied: "Above ₹10,000 (₹825 + ₹37.50 per ₹500 or part)",
        isApproximateLowerSlab: false,
      };
    },
  },

  haryana: {
    code: "haryana",
    name: "Haryana",
    majorCities: "Gurugram, Faridabad, Panchkula, Panipat, Sonipat",
    statuteName: "Court-Fees Act, 1870 (Haryana Amendment Act, 2009 — Act 16 of 2009)",
    scheduleRef: "Schedule I, Part A (Ad-Valorem Table of Rates)",
    sourceName: "Punjab & Haryana High Court / Haryana Court Fees Amendment Act, 2009",
    sourceUrl: "https://highcourtchd.gov.in/",
    asOf: "2026-12-04",
    isCapped: false,
    maxCap: null,
    capSummary: "Uncapped (tiered 2.5%–7.5% stepping down to 0.5% above ₹60L)",
    summarySuitNote:
      "Ordinary civil suits and Order XXXVII summary suits in Gurugram, Faridabad, and Haryana district courts pay identical Schedule I Part A ad-valorem fees.",
    refundProvision:
      "100% refund under Section 16 of the Court-Fees Act & Section 21 of the Legal Services Authorities Act when resolved in Lok Adalat or s.89 CPC mediation.",
    slabs: [
      { rangeLabel: "Up to ₹15,000", rateLabel: "2.5% of value" },
      { rangeLabel: "₹15,001 – ₹75,000", rateLabel: "Steps 3.5% -> 7.5% (₹3,675 at ₹75,000)" },
      { rangeLabel: "₹75,001 – ₹5,00,000", rateLabel: "₹3,675 + 6.5% of excess" },
      { rangeLabel: "₹5,00,001 – ₹10,00,000", rateLabel: "₹31,300 + 5.5% of excess" },
      { rangeLabel: "₹10,00,001 – ₹20,00,000", rateLabel: "₹58,800 + 4.5% of excess" },
      { rangeLabel: "₹20,00,001 – ₹30,00,000", rateLabel: "₹1,03,800 + 3.5% of excess" },
      { rangeLabel: "₹30,00,001 – ₹45,00,000", rateLabel: "₹1,38,800 + 2.5% of excess" },
      { rangeLabel: "₹45,00,001 – ₹60,00,000", rateLabel: "₹1,76,300 + 1.5% of excess" },
      { rangeLabel: "Above ₹60,00,000", rateLabel: "₹1,98,800 + 0.5% of excess" },
    ],
    calculateFee: (rawValue: number) => {
      const v = Math.max(0, rawValue);
      if (v <= 0) return { fee: 0, slabApplied: "Zero valuation", isApproximateLowerSlab: false };
      if (v <= 15000) return { fee: Math.round(v * 0.025), slabApplied: "Up to ₹15,000 (2.5%)", isApproximateLowerSlab: false };
      if (v <= 27000) return { fee: Math.round(375 + (v - 15000) * 0.035), slabApplied: "₹15,001 – ₹27,000 (₹375 + 3.5%)", isApproximateLowerSlab: false };
      if (v <= 39000) return { fee: Math.round(795 + (v - 27000) * 0.045), slabApplied: "₹27,001 – ₹39,000 (₹795 + 4.5%)", isApproximateLowerSlab: false };
      if (v <= 51000) return { fee: Math.round(1335 + (v - 39000) * 0.055), slabApplied: "₹39,001 – ₹51,000 (₹1,335 + 5.5%)", isApproximateLowerSlab: false };
      if (v <= 63000) return { fee: Math.round(1995 + (v - 51000) * 0.065), slabApplied: "₹51,001 – ₹63,000 (₹1,995 + 6.5%)", isApproximateLowerSlab: false };
      if (v <= 75000) return { fee: Math.round(2775 + (v - 63000) * 0.075), slabApplied: "₹63,001 – ₹75,000 (₹2,775 + 7.5%)", isApproximateLowerSlab: false };
      if (v <= 500000) return { fee: Math.round(3675 + (v - 75000) * 0.065), slabApplied: "₹75,001 – ₹5,00,000 (₹3,675 + 6.5%)", isApproximateLowerSlab: false };
      if (v <= 1000000) return { fee: Math.round(31300 + (v - 500000) * 0.055), slabApplied: "₹5,00,001 – ₹10,00,000 (₹31,300 + 5.5%)", isApproximateLowerSlab: false };
      if (v <= 2000000) return { fee: Math.round(58800 + (v - 1000000) * 0.045), slabApplied: "₹10,00,001 – ₹20,00,000 (₹58,800 + 4.5%)", isApproximateLowerSlab: false };
      if (v <= 3000000) return { fee: Math.round(103800 + (v - 2000000) * 0.035), slabApplied: "₹20,00,001 – ₹30,00,000 (₹1,03,800 + 3.5%)", isApproximateLowerSlab: false };
      if (v <= 4500000) return { fee: Math.round(138800 + (v - 3000000) * 0.025), slabApplied: "₹30,00,001 – ₹45,00,000 (₹1,38,800 + 2.5%)", isApproximateLowerSlab: false };
      if (v <= 6000000) return { fee: Math.round(176300 + (v - 4500000) * 0.015), slabApplied: "₹45,00,001 – ₹60,00,000 (₹1,76,300 + 1.5%)", isApproximateLowerSlab: false };
      return {
        fee: Math.round(198800 + (v - 6000000) * 0.005),
        slabApplied: "Above ₹60,00,000 (₹1,98,800 + 0.5% of excess)",
        isApproximateLowerSlab: false,
      };
    },
  },

  "tamil-nadu": {
    code: "tamil-nadu",
    name: "Tamil Nadu",
    majorCities: "Chennai, Coimbatore, Madurai, Tiruchirappalli",
    statuteName: "Tamil Nadu Court-Fees and Suits Valuation Act, 1955 (Amended by TN Act 6 of 2017)",
    scheduleRef: "Schedule I, Article 1 (Uniform 3% Ad-Valorem Rate)",
    sourceName: "India Code — Tamil Nadu Court-Fees and Suits Valuation Act, 1955",
    sourceUrl: "https://www.indiacode.nic.in/handle/123456789/13191",
    asOf: "2026-12-04",
    isCapped: false,
    maxCap: null,
    capSummary: "Uncapped (Flat 3.0% ad-valorem)",
    summarySuitNote:
      "Both ordinary money suits and Order XXXVII summary suits in Tamil Nadu courts attract the uniform 3% Schedule I Article 1 ad-valorem fee.",
    refundProvision:
      "Full refund under Section 69-A of the Tamil Nadu Court-Fees Act (and Section 21 Legal Services Authorities Act) when the dispute is settled through Lok Adalat or Section 89 CPC ADR.",
    slabs: [{ rangeLabel: "All Claim Values", rateLabel: "Uniform 3.0% of amount/value in dispute (uncapped)" }],
    calculateFee: (rawValue: number) => {
      const v = Math.max(0, rawValue);
      if (v <= 0) return { fee: 0, slabApplied: "Zero valuation", isApproximateLowerSlab: false };
      return {
        fee: Math.round(v * 0.03),
        slabApplied: "Uniform 3.0% ad-valorem (TN Act 6 of 2017)",
        isApproximateLowerSlab: false,
      };
    },
  },
};

export const VERIFIED_STATE_LIST: StateCourtFeeSchedule[] = [
  VERIFIED_COURT_FEE_SCHEDULES.delhi,
  VERIFIED_COURT_FEE_SCHEDULES.maharashtra,
  VERIFIED_COURT_FEE_SCHEDULES.karnataka,
  VERIFIED_COURT_FEE_SCHEDULES["uttar-pradesh"],
  VERIFIED_COURT_FEE_SCHEDULES.haryana,
  VERIFIED_COURT_FEE_SCHEDULES["tamil-nadu"],
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}
