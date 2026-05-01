import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { articles, getArticleBySlug, getRelatedArticles } from "@/lib/data/articles";
import { ArticleBlock } from "@/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { WHATSAPP_URL } from "@/lib/constants";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  return {
    title: article.metaTitle,
    description: article.metaDescription,
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      url: `https://accountinginuae.com/blog/${article.slug}`,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
    alternates: {
      canonical: `https://accountinginuae.com/blog/${article.slug}`,
    },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-AE", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const categoryColors: Record<string, string> = {
  VAT: "bg-blue-50 text-blue-700",
  "Corporate Tax": "bg-purple-50 text-purple-700",
  Accounting: "bg-teal-50 text-teal-700",
  Payroll: "bg-orange-50 text-orange-700",
  Compliance: "bg-red-50 text-red-700",
};

function renderBlock(block: ArticleBlock, idx: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2
          key={idx}
          className="text-2xl font-bold text-[#0F172A] mt-10 mb-4 first:mt-0"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 key={idx} className="text-xl font-bold text-[#0F172A] mt-8 mb-3">
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p key={idx} className="text-[#475569] leading-relaxed mb-5">
          {block.text}
        </p>
      );
    case "ul":
      return (
        <ul key={idx} className="space-y-2 mb-6 pl-0">
          {block.items?.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-[#475569]">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0D9488] shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={idx} className="space-y-2.5 mb-6 pl-0">
          {block.items?.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-[#475569]">
              <span className="shrink-0 w-6 h-6 rounded-full bg-[#CCFBF1] text-[#0D9488] text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              {item}
            </li>
          ))}
        </ol>
      );
    case "callout":
      return (
        <div
          key={idx}
          className="bg-[#CCFBF1] border-l-4 border-[#0D9488] rounded-r-xl px-5 py-4 mb-6"
        >
          <p className="text-[#0F172A] text-sm leading-relaxed font-medium">
            {block.text}
          </p>
        </div>
      );
    default:
      return null;
  }
}

export default function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.slug, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: {
      "@type": "Organization",
      name: "AccountingInUAE",
      url: "https://accountinginuae.com",
    },
    publisher: {
      "@type": "Organization",
      name: "AccountingInUAE",
      url: "https://accountinginuae.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://accountinginuae.com/blog/${article.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="bg-white pt-24 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-[#94A3B8] mb-8">
            <Link href="/" className="hover:text-[#0D9488] transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link
              href="/blog"
              className="hover:text-[#0D9488] transition-colors"
            >
              Blog
            </Link>
            <span>/</span>
            <span className="text-[#475569] truncate max-w-xs">
              {article.title}
            </span>
          </nav>

          {/* Article header */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-5">
              <span
                className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                  categoryColors[article.category] ??
                  "bg-slate-100 text-slate-600"
                }`}
              >
                {article.category}
              </span>
              <span className="flex items-center gap-1.5 text-[#94A3B8] text-sm">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTime} min read
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight mb-4">
              {article.title}
            </h1>
            <p className="text-[#475569] text-lg leading-relaxed mb-5">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-4 text-sm text-[#94A3B8] pb-8 border-b border-slate-100">
              <span>
                Published {formatDate(article.publishedAt)}
              </span>
              {article.updatedAt && article.updatedAt !== article.publishedAt && (
                <span>· Updated {formatDate(article.updatedAt)}</span>
              )}
              <span>· AccountingInUAE</span>
            </div>
          </header>

          {/* Article body */}
          <article className="prose-custom">
            {article.content.map((block, idx) => renderBlock(block, idx))}
          </article>

          {/* CTA box */}
          <div className="mt-12 bg-[#0F172A] rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold text-white mb-2">
              Need help with {article.category}?
            </h3>
            <p className="text-slate-400 text-sm mb-5">
              Our FTA-registered team handles everything. Free 15-minute
              consultation, no commitment.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0D9488] text-white font-semibold hover:bg-[#0F766E] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us Now
            </a>
          </div>

          {/* Back to blog */}
          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-[#0D9488] font-medium hover:underline"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all guides
            </Link>
          </div>
        </div>

        {/* Related articles */}
        {related.length > 0 && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-10 border-t border-slate-100">
            <h2 className="text-xl font-bold text-[#0F172A] mb-6">
              Related Guides
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="group flex flex-col bg-white rounded-2xl border border-slate-200 p-5 hover:border-[#0D9488] hover:shadow-md transition-all duration-200"
                >
                  <span
                    className={`self-start text-xs font-bold px-2.5 py-1 rounded-full mb-3 ${
                      categoryColors[rel.category] ??
                      "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {rel.category}
                  </span>
                  <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#0D9488] transition-colors leading-snug mb-2">
                    {rel.title}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1 text-xs text-[#0D9488] font-medium">
                    Read guide <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
