import { OneTimeService } from "@/types";

export const oneTimeServices: OneTimeService[] = [
  { name: "Corporate Tax registration", price: "1,000 AED" },
  { name: "Corporate Tax filing", price: "from 499 AED" },
  { name: "VAT registration", price: "499 AED" },
  { name: "VAT deregistration", price: "1,000 AED" },
  { name: "VAT filing", price: "1,499 AED" },
  { name: "AML registration", price: "1,999 AED" },
  { name: "Audit services", price: "from 2,999 AED" },
  { name: "Company liquidation", price: "from 9,999 AED" },
  { name: "Liquidation report", price: "from 2,999 AED" },
  { name: "Tax advisory", price: "999 AED / hour" },
];

export interface FeatureGroup {
  title: string;
  items: string[];
}

export const featureGroups: FeatureGroup[] = [
  {
    title: "Accounting services",
    items: [
      "Monthly P&L, cash flow & balance sheet",
      "Daily transaction recording",
      "Bank reconciliations",
      "Accounts payable & receivable",
      "Year-end financial statements",
      "Payroll processing (up to 10 staff)",
    ],
  },
  {
    title: "Tax services",
    items: [
      "VAT registration & deregistration",
      "Quarterly VAT return filing",
      "Corporate Tax registration",
      "Annual Corporate Tax return",
      "FTA correspondence support",
      "EmaraTax portal management",
    ],
  },
  {
    title: "Operational support",
    items: [
      "Dedicated accountant contact",
      "WhatsApp & email support",
      "2-hour response SLA",
      "Secure cloud records access",
      "Zoho Books setup",
      "Quarterly review call",
    ],
  },
];
