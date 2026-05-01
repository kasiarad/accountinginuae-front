export interface Service {
  id: string;
  iconName: string;
  title: string;
  description: string;
  features: string[];
  whatsappMessage: string;
}

export interface PricingTier {
  id: string;
  name: string;
  priceYearly: number;
  priceMonthly: number;
  description: string;
  tag: string;
  highlighted: boolean;
  badge?: string;
  features: string[];
  cta: string;
  ctaHref: string;
}

export interface OneTimeService {
  name: string;
  price: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
  iconName: string;
}

export type ArticleBlockType = "h2" | "h3" | "p" | "ul" | "ol" | "callout";

export interface ArticleBlock {
  type: ArticleBlockType;
  text?: string;
  items?: string[];
}

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  excerpt: string;
  content: ArticleBlock[];
}
