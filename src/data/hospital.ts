export type Quality = "supplied" | "estimated" | "verified" | "not assessed";
export interface Hospital {
  id: string;
  name: string;
  address: string;
  imageId: string;
  customUrl: string | null;
  area: number | null;
  employees: { value: number; quality: Quality; source: string } | null;
  buildings: number | null;
  dasStatus: string | null;
  coverageIssues: string[];
  finance: {
    annual: number;
    fiveYear: number;
    withAllowance: number;
    inputs: {
      squareFeet: number;
      staff: number;
      uncoveredShare: number;
      hours: number;
      hourlyWage: number;
      annualPay: number;
      wageArea: string;
    };
    date: string | null;
    modelVersion: string | null;
    assumptionsRef: string;
    quality: Quality;
  };
  sources: string[];
  allowedCases: string[];
  indexable: boolean;
}
export const hospital: Hospital = {
  id: "alexian-brothers",
  name: "Ascension Alexian Brothers Medical Center",
  address: "800 Biesterfield Rd, Elk Grove Village, IL 60007",
  imageId: "hospital-hero",
  customUrl: null,
  area: null,
  employees: null,
  buildings: null,
  dasStatus: null,
  coverageIssues: [],
  finance: {
    annual: 3552189,
    fiveYear: 17760944,
    withAllowance: 5231405,
    // Quiet Financial Loss Calculator run for 800 Biesterfield Rd, Dec 6, 2026.
    inputs: {
      squareFeet: 1100000,
      staff: 1751.59235669,
      uncoveredShare: 1,
      hours: 44,
      hourlyWage: 46.0904,
      annualPay: 95868,
      wageArea: "Cook County",
    },
    date: "2026-12-06",
    modelVersion: "2.0",
    assumptionsRef: "/methodology",
    quality: "supplied",
  },
  sources: ["Quiet Financial Loss Calculator, losscalculator.vercel.app, run December 6, 2026"],
  allowedCases: [],
  indexable: false,
};
export const money = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
