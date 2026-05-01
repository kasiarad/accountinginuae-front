import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY_NAME, CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | AccountingInUAE",
  description:
    "Privacy Policy for AccountingInUAE. How we collect, use, and protect your personal data in accordance with UAE data protection regulations.",
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-[#94A3B8] mb-8">
            <Link href="/" className="hover:text-[#0D9488] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#475569]">Privacy Policy</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#94A3B8] mb-10">
            Last updated: 1 January 2024
          </p>

          <div className="space-y-8 text-[#475569] leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                1. Who We Are
              </h2>
              <p>
                {COMPANY_NAME} (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is a UAE-based
                accounting and tax services firm. Our website is{" "}
                <strong>accountinginuae.com</strong>. For any privacy-related
                questions, contact us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#0D9488] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                2. Information We Collect
              </h2>
              <p className="mb-3">
                We collect information you provide directly to us, including:
              </p>
              <ul className="space-y-2 pl-0">
                {[
                  "Name, email address, and phone number when you contact us",
                  "Business name and trade licence details when engaging our services",
                  "Financial and accounting information necessary to provide our services",
                  "Communications via WhatsApp, email, or our website contact form",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3">
                We also automatically collect certain technical information when
                you visit our website, including IP address, browser type,
                pages visited, and referring URLs, through standard server logs
                and analytics tools.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                3. How We Use Your Information
              </h2>
              <ul className="space-y-2 pl-0">
                {[
                  "To provide accounting, tax, and compliance services you have engaged us for",
                  "To respond to your enquiries and schedule consultations",
                  "To send service-related communications (filing reminders, deadline alerts)",
                  "To comply with UAE legal and regulatory obligations (FTA, MOHRE, etc.)",
                  "To improve our website and services",
                  "To send marketing communications if you have opted in",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                4. Sharing Your Information
              </h2>
              <p className="mb-3">
                We do not sell your personal data. We share information only in
                the following circumstances:
              </p>
              <ul className="space-y-2 pl-0">
                {[
                  "With the UAE Federal Tax Authority (FTA) when filing on your behalf",
                  "With the Ministry of Human Resources (MOHRE) for payroll and WPS submissions",
                  "With service providers who help us operate (e.g., cloud storage, accounting software)",
                  "When required by UAE law or a court order",
                  "With your consent for any other purpose",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                5. Data Retention
              </h2>
              <p>
                We retain your personal and financial data for a minimum of 7
                years in compliance with UAE Corporate Tax Law requirements. VAT
                records are retained for at least 5 years. You may request
                deletion of data that is not subject to a legal retention
                obligation.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                6. Data Security
              </h2>
              <p>
                We implement industry-standard security measures including
                encrypted data storage, access controls, and secure cloud
                platforms. Client financial data is stored on UAE-compliant
                cloud infrastructure. We conduct regular security reviews and
                limit access to authorised team members only.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                7. Your Rights
              </h2>
              <p className="mb-3">You have the right to:</p>
              <ul className="space-y-2 pl-0">
                {[
                  "Request access to the personal data we hold about you",
                  "Request correction of inaccurate data",
                  "Request deletion of data not subject to legal retention requirements",
                  "Withdraw consent for marketing communications at any time",
                  "Lodge a complaint with the relevant UAE data protection authority",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                8. Cookies
              </h2>
              <p>
                Our website uses essential cookies to function and analytics
                cookies to understand usage. You can control cookie settings
                through your browser. Disabling analytics cookies does not
                affect your ability to use the website.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                9. Contact Us
              </h2>
              <p>
                For any privacy questions, data requests, or to exercise your
                rights, contact us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#0D9488] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                . We will respond within 10 business days.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
