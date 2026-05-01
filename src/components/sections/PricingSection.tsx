"use client";

import { useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import OneTimeServiceRow from "@/components/common/OneTimeServiceRow";
import { featureGroups, oneTimeServices } from "@/lib/data/pricing";
import { WHATSAPP_URL } from "@/lib/constants";
import { cn } from "@/lib/utils";

const PRICE_YEARLY = 10000;
const PRICE_MONTHLY = 1500;

export default function PricingSection() {
  const [yearly, setYearly] = useState(true);

  const price = yearly ? PRICE_YEARLY : PRICE_MONTHLY;
  const period = yearly ? "/ year" : "/ month";

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-[#F8FAFC]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Pricing"
          title="Simple, Transparent Pricing"
          subtitle="One flat rate. Everything included. No hidden fees."
        />

        {/* Toggle */}
        <div className="flex items-center justify-center mb-10">
          <div className="inline-flex items-center bg-slate-100 rounded-xl p-1 gap-1">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200",
                !yearly
                  ? "bg-white text-[#0F172A] shadow-sm"
                  : "text-[#94A3B8] hover:text-[#475569]"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2",
                yearly
                  ? "bg-white text-[#0F172A] shadow-sm"
                  : "text-[#94A3B8] hover:text-[#475569]"
              )}
            >
              Yearly
              <span className="bg-[#CCFBF1] text-[#0D9488] text-xs font-bold px-2 py-0.5 rounded-full">
                Save 30%
              </span>
            </button>
          </div>
        </div>

        {/* Main pricing card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-6">
          {/* Price header */}
          <div className="px-8 pt-8 pb-6 border-b border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-5xl font-extrabold text-[#0F172A] tabular-nums">
                    AED {price.toLocaleString()}
                  </span>
                  <span className="text-lg text-[#475569] mb-1">{period}</span>
                </div>
                <p className="text-sm text-[#94A3B8]">
                  {yearly
                    ? `Billed annually · AED ${Math.round(PRICE_YEARLY / 12).toLocaleString()} / month equivalent`
                    : `Billed monthly · Switch to yearly and save AED ${(PRICE_MONTHLY * 12 - PRICE_YEARLY).toLocaleString()}`}
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0D9488] text-white font-semibold hover:bg-[#0F766E] active:scale-[0.98] transition-all duration-150 shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                Get Started
              </a>
            </div>
          </div>

          {/* Feature groups */}
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {featureGroups.map((group) => (
              <div key={group.title} className="px-6 py-6">
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#0D9488] mb-4">
                  {group.title}
                </h4>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#475569]">
                      <Check className="w-4 h-4 text-[#0D9488] mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <div className="px-8 py-4 bg-[#F8FAFC] border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <p className="text-xs text-[#94A3B8]">
              All prices exclusive of VAT · Cancel with 30 days&apos; notice · No setup fee
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#0D9488] font-medium hover:underline"
            >
              Need something custom? Contact us →
            </a>
          </div>
        </div>

        {/* One-time services */}
        <div className="max-w-2xl mx-auto mt-16">
          <div className="mb-5 text-center">
            <h3 className="text-xl font-bold text-[#0F172A]">One-time services</h3>
            <p className="text-sm text-[#475569] mt-1 italic">
              (available even if you&apos;re not on a package)
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 px-6 py-2">
            {oneTimeServices.map((service) => (
              <OneTimeServiceRow key={service.name} service={service} />
            ))}
          </div>
          <p className="text-center text-xs text-[#94A3B8] mt-3">
            All prices exclusive of VAT.
          </p>
        </div>
      </div>
    </section>
  );
}
