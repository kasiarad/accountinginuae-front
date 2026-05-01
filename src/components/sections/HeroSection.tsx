"use client";

import { ArrowRight, MessageCircle, Star, ShieldCheck, Clock, CheckCircle2 } from "lucide-react";
import AnimatedCounter from "@/components/common/AnimatedCounter";
import { WHATSAPP_URL, BOOKING_URL } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white pt-16">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#CCFBF1] opacity-40 blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-[400px] h-[400px] rounded-full bg-[#CCFBF1] opacity-20 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-[#CCFBF1] text-[#0D9488] text-sm font-medium px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4 fill-[#0D9488]" />
              Trusted by 500+ UAE Businesses
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#0F172A] tracking-tight leading-[1.1] mb-6 text-balance">
              Accounting{" "}
              <span className="text-[#0D9488]">Done Right</span>
              <br />
              for UAE Businesses.
            </h1>

            <p className="text-lg sm:text-xl text-[#475569] leading-relaxed mb-8 max-w-xl">
              From VAT filings to corporate tax returns — we handle the numbers so you can focus on growing your business. FTA-registered. No hidden fees. Results in days, not weeks.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0D9488] text-white font-semibold text-base hover:bg-[#0F766E] active:scale-[0.98] transition-all duration-150 shadow-lg shadow-[#0D9488]/20"
              >
                Book a Free Consultation
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border-2 border-[#0D9488] text-[#0D9488] font-semibold text-base hover:bg-[#CCFBF1] active:scale-[0.98] transition-all duration-150"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us Now
              </a>
            </div>

            {/* Trust micro-copy */}
            <div className="flex flex-wrap gap-5 text-sm text-[#475569]">
              {[
                "Free 15-min consultation",
                "Response within 2 hours",
                "AED-based pricing",
              ].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Stats card */}
          <div className="relative">
            {/* Main card */}
            <div className="bg-[#0F172A] rounded-3xl p-8 lg:p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#0D9488] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
              <p className="text-[#0D9488] font-semibold text-sm uppercase tracking-widest mb-6">
                At a glance
              </p>
              <div className="grid grid-cols-3 gap-6 mb-8">
                {[
                  { value: 500, suffix: "+", label: "UAE Businesses" },
                  { value: 10, suffix: " min", label: "Registration" },
                  { value: 100, suffix: "%", label: "FTA Compliant" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl lg:text-4xl font-extrabold text-white tabular-nums">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-tight">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6 space-y-3">
                {[
                  { icon: ShieldCheck, text: "FTA Registered Firm" },
                  { icon: Clock, text: "2-Hour Response Guarantee" },
                  { icon: CheckCircle2, text: "No Hidden Fees — Ever" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-sm text-slate-300">
                    <Icon className="w-4 h-4 text-[#0D9488] shrink-0" />
                    {text}
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-slate-100 flex items-center gap-3">
              <div className="flex -space-x-2">
                {["#0D9488", "#0F766E", "#115E59"].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-white"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0F172A]">500+ happy clients</p>
                <p className="text-xs text-[#475569]">across the UAE</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
