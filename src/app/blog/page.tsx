import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { articles } from "@/lib/data/articles";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "UAE Accounting & Tax Blog | Guides for UAE Businesses",
  description:
    "Expert guides on UAE VAT, Corporate Tax, bookkeeping, payroll, and FTA compliance. Practical advice for UAE SMEs from FTA-registered accountants.",
  openGraph: {
    title: "UAE Accounting & Tax Blog | AccountingInUAE",
    description:
      "Expert guides on UAE VAT, Corporate Tax, bookkeeping, and FTA compliance for UAE businesses.",
    url: "https://accountinginuae.com/blog",
  },
};

const categoryColors: Record<string, string> = {
  VAT: "bg-blue-50 text-blue-700",
  "Corporate Tax": "bg-purple-50 text-purple-700",
  Accounting: "bg-teal-50 text-teal-700",
  Payroll: "bg-orange-50 text-orange-700",
  Compliance: "bg-red-50 text-red-700",
};

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-AE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const featured = articles[0];
  const rest = articles.slice(1);

  return (
    <>
      <Navbar />
      <main className="bg-white pt-24 pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-14">
            <span className="inline-block bg-[#CCFBF1] text-[#0D9488] text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              Knowledge Base
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight mb-4">
              UAE Accounting & Tax Guides
            </h1>
            <p className="text-lg text-[#475569] max-w-2xl mx-auto">
              Practical guides on VAT, Corporate Tax, bookkeeping, and FTA
              compliance — written by UAE-based accountants.
            </p>
          </div>

          {/* Featured article */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group block bg-[#0F172A] rounded-3xl overflow-hidden mb-10 hover:opacity-95 transition-opacity"
          >
            <div className="p-8 sm:p-10">
              <div className="flex items-center gap-3 mb-5">
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                    categoryColors[featured.category] ??
                    "bg-slate-100 text-slate-600"
                  }`}
                >
                  {featured.category}
                </span>
                <span className="flex items-center gap-1.5 text-slate-400 text-xs">
                  <Clock className="w-3.5 h-3.5" />
                  {featured.readingTime} min read
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-[#0D9488] transition-colors">
                {featured.title}
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6 max-w-3xl">
                {featured.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-slate-500 text-sm">
                  {formatDate(featured.updatedAt ?? featured.publishedAt)}
                </span>
                <span className="inline-flex items-center gap-2 text-[#0D9488] text-sm font-semibold">
                  Read guide <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>

          {/* Article grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="group flex flex-col bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-[#0D9488] hover:shadow-md transition-all duration-200"
              >
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-4">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                        categoryColors[article.category] ??
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400 text-xs">
                      <Clock className="w-3 h-3" />
                      {article.readingTime} min
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-[#0F172A] mb-2 group-hover:text-[#0D9488] transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-[#475569] leading-relaxed flex-1 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      {formatDate(article.updatedAt ?? article.publishedAt)}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#0D9488] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
