import { Service } from "@/types";

export const services: Service[] = [
  {
    id: "accounting",
    iconName: "BarChart2",
    title: "Accounting",
    description:
      "Accurate, IFRS-compliant financial statements and management accounts tailored to UAE requirements.",
    features: [
      "Monthly management accounts",
      "P&L and balance sheet",
      "Bank reconciliations",
      "Year-end statements",
    ],
    whatsappMessage: "Accounting",
  },
  {
    id: "bookkeeping",
    iconName: "BookOpen",
    title: "Bookkeeping",
    description:
      "Keep your books clean and current — always know exactly where your business stands financially.",
    features: [
      "Daily transaction recording",
      "Expense categorisation",
      "Invoice management",
      "Cloud records access",
    ],
    whatsappMessage: "Bookkeeping",
  },
  {
    id: "corporate-tax-registration",
    iconName: "FileCheck",
    title: "Corporate Tax Registration",
    description:
      "Register for UAE Corporate Tax in as little as 10 minutes with our guided process. Avoid late penalties.",
    features: [
      "EmaraTax portal registration",
      "Document preparation",
      "TRN certificate delivery",
      "Deadline tracking",
    ],
    whatsappMessage: "Corporate Tax Registration",
  },
  {
    id: "corporate-tax-return",
    iconName: "FileText",
    title: "Corporate Tax Return",
    description:
      "Annual CT return prepared and filed accurately, fully compliant with UAE Ministry of Finance requirements.",
    features: [
      "CT return preparation",
      "Taxable income calculation",
      "Deductions review",
      "EmaraTax filing",
    ],
    whatsappMessage: "Corporate Tax Return",
  },
  {
    id: "vat-registration",
    iconName: "Receipt",
    title: "VAT Registration",
    description:
      "Get VAT-registered with the FTA quickly. We handle all paperwork from day one.",
    features: [
      "FTA VAT application",
      "Document checklist",
      "TRN certificate",
      "Post-registration guide",
    ],
    whatsappMessage: "VAT Registration",
  },
  {
    id: "vat-return",
    iconName: "ArrowLeftRight",
    title: "VAT Return",
    description:
      "Quarterly VAT returns filed on time, every time. We calculate your liability and submit directly to the FTA.",
    features: [
      "Input/output VAT calculation",
      "VAT201 preparation",
      "FTA portal submission",
      "Refund applications",
    ],
    whatsappMessage: "VAT Return",
  },
];
