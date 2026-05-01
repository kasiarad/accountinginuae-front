import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY_NAME, CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms & Conditions | AccountingInUAE",
  description:
    "Terms and Conditions for AccountingInUAE accounting and tax services. Service scope, payment terms, liability, and client obligations.",
  robots: { index: true, follow: true },
};

export default function TermsPage() {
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
            <span className="text-[#475569]">Terms & Conditions</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-2">
            Terms & Conditions
          </h1>
          <p className="text-sm text-[#94A3B8] mb-10">
            Last updated: 1 January 2024
          </p>

          <div className="space-y-8 text-[#475569] leading-relaxed">
            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                1. About These Terms
              </h2>
              <p>
                These Terms & Conditions govern your use of{" "}
                <strong>accountinginuae.com</strong> and any services provided
                by {COMPANY_NAME} (&quot;we&quot;, &quot;our&quot;, &quot;the Firm&quot;). By engaging
                our services or using our website, you agree to these terms. If
                you do not agree, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                2. Services
              </h2>
              <p className="mb-3">
                We provide accounting, bookkeeping, VAT compliance, Corporate
                Tax compliance, payroll, and related advisory services to UAE
                businesses. Our services are:
              </p>
              <ul className="space-y-2 pl-0">
                {[
                  "Confirmed in a written engagement letter or service agreement prior to commencement",
                  "Subject to receipt of all required documents and information from the client",
                  "Limited to the scope defined in the engagement letter",
                  "Provided in accordance with UAE professional accounting standards",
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
                3. Client Obligations
              </h2>
              <p className="mb-3">
                To enable us to provide our services, you agree to:
              </p>
              <ul className="space-y-2 pl-0">
                {[
                  "Provide accurate, complete, and timely information and documents",
                  "Notify us promptly of any changes to your business activities, ownership, or financial circumstances",
                  "Review and approve all tax filings and financial statements before submission",
                  "Respond to our requests within agreed timeframes (typically 3 business days)",
                  "Retain copies of all documents provided to us and filed on your behalf",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3">
                Delays in providing information may result in missed filing
                deadlines. We are not liable for FTA penalties arising from
                client delays.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                4. Fees and Payment
              </h2>
              <ul className="space-y-2 pl-0">
                {[
                  "Fees are as set out in your engagement letter or on our website pricing page",
                  "Annual packages are billed on commencement and are non-refundable after 14 days",
                  "Monthly packages are billed at the start of each month",
                  "One-time services require 50% payment upfront; balance on completion",
                  "Invoices are payable within 7 days of issue",
                  "Overdue invoices accrue interest at 2% per month",
                  "All fees are exclusive of UAE VAT, which will be added where applicable",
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
                5. Cancellation and Termination
              </h2>
              <p>
                Either party may terminate an ongoing service agreement with 30
                days&apos; written notice. Upon termination, we will provide all
                client documents and records within 10 business days. Fees for
                services rendered up to the termination date remain payable.
                We reserve the right to suspend services for non-payment of
                invoices overdue by more than 30 days.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                6. Confidentiality
              </h2>
              <p>
                We maintain strict confidentiality of all client information.
                We do not disclose client data to third parties except as
                required to provide our services (e.g., filing with the FTA or
                MOHRE) or as required by UAE law. Our team members are bound by
                confidentiality obligations. Please refer to our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#0D9488] hover:underline"
                >
                  Privacy Policy
                </Link>{" "}
                for full details.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                7. Limitation of Liability
              </h2>
              <p className="mb-3">
                Our liability to you in connection with any service is limited
                to the fees paid by you for that specific service. We are not
                liable for:
              </p>
              <ul className="space-y-2 pl-0">
                {[
                  "FTA penalties or interest arising from inaccurate information provided by you",
                  "Delays caused by incomplete or late document submission by you",
                  "Losses arising from changes in UAE tax law after we have provided advice",
                  "Indirect, consequential, or special losses of any kind",
                  "Business decisions made by you based on our reports or advice",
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
                8. Intellectual Property
              </h2>
              <p>
                All content on accountinginuae.com — including guides, articles,
                and templates — is the intellectual property of {COMPANY_NAME}.
                You may not reproduce, distribute, or use our content for
                commercial purposes without written permission.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                9. Governing Law
              </h2>
              <p>
                These Terms are governed by the laws of the United Arab Emirates.
                Any disputes shall be subject to the exclusive jurisdiction of
                the courts of Dubai, UAE. We encourage resolving disputes
                amicably — please contact us first at{" "}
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
                10. Changes to These Terms
              </h2>
              <p>
                We may update these Terms from time to time. Significant changes
                will be communicated to active clients by email. Continued use
                of our services after changes are published constitutes
                acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0F172A] mb-3">
                11. Contact
              </h2>
              <p>
                Questions about these Terms? Email us at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-[#0D9488] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
