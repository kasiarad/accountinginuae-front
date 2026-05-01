import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { cn } from "@/lib/utils";
import WhatsAppButton from "@/components/common/WhatsAppButton";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "AccountingInUAE | Expert Accounting & Tax for UAE SMEs",
    template: "%s | AccountingInUAE",
  },
  description:
    "FTA-registered accounting firm in Dubai. VAT registration & filing, corporate tax, bookkeeping for UAE SMEs. From AED 10,000/year. 500+ clients. No hidden fees.",
  keywords: [
    "accounting UAE",
    "accounting firm Dubai",
    "VAT registration UAE",
    "VAT registration Dubai",
    "corporate tax UAE",
    "corporate tax registration UAE",
    "bookkeeping Dubai",
    "bookkeeping UAE",
    "FTA compliance",
    "EmaraTax registration",
    "UAE SME accounting",
    "VAT return filing UAE",
    "payroll UAE",
    "outsourced accounting UAE",
  ],
  openGraph: {
    locale: "en_AE",
    type: "website",
    url: "https://accountinginuae.com",
    title: "AccountingInUAE | Expert Accounting & Tax for UAE SMEs",
    description:
      "FTA-registered accounting in Dubai. VAT, corporate tax, bookkeeping for UAE SMEs. From AED 10,000/year. 500+ clients. No hidden fees.",
    siteName: "AccountingInUAE",
  },
  twitter: {
    card: "summary_large_image",
    title: "AccountingInUAE | Expert Accounting & Tax for UAE SMEs",
    description:
      "FTA-registered accounting in Dubai. VAT, corporate tax, bookkeeping for UAE SMEs. From AED 10,000/year.",
  },
  alternates: {
    canonical: "https://accountinginuae.com",
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  name: "AccountingInUAE",
  url: "https://accountinginuae.com",
  logo: "https://accountinginuae.com/icon.png",
  description:
    "FTA-registered accounting firm in Dubai providing VAT registration, corporate tax, bookkeeping and payroll services to UAE SMEs.",
  areaServed: "AE",
  currenciesAccepted: "AED",
  priceRange: "AED 10,000 / year",
  address: {
    "@type": "PostalAddress",
    addressCountry: "AE",
    addressRegion: "Dubai",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: ["English", "Arabic"],
  },
  sameAs: ["https://accountinginuae.com"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn(montserrat.variable)}>
      <body className={cn("antialiased font-sans bg-white text-[#0F172A]")}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
        <WhatsAppButton />
        <Script id="cal-embed" strategy="afterInteractive">{`
          (function(C,A,L){let p=function(a,ar){a.q.push(ar);};let d=C.document;C.Cal=C.Cal||function(){let cal=C.Cal;let ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];d.head.appendChild(d.createElement("script")).src=A;cal.loaded=true;}if(ar[0]===L){const api=function(){p(api,arguments);};const namespace=ar[1];api.q=api.q||[];if(typeof namespace==="string"){cal.ns[namespace]=cal.ns[namespace]||api;p(cal.ns[namespace],ar);p(cal,["initNamespace",namespace]);}else p(cal,ar);return;}p(cal,ar);};})(window,"https://app.cal.com/embed/embed.js","init");
          Cal("init","accounting-in-uae",{origin:"https://app.cal.com"});
          Cal.ns["accounting-in-uae"]("ui",{"hideEventTypeDetails":false,"layout":"month_view"});
        `}</Script>
      </body>
    </html>
  );
}
