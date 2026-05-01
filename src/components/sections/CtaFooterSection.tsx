import { MessageCircle, Calendar, ArrowRight, ShieldCheck, CheckCircle2, Users } from "lucide-react";
import { WHATSAPP_URL, BOOKING_URL } from "@/lib/constants";

const trustItems = [
  { icon: ShieldCheck, text: "FTA Registered" },
  { icon: CheckCircle2, text: "No Hidden Fees" },
  { icon: Users, text: "UAE-Based Team" },
  { icon: Calendar, text: "2-Hour Response" },
];

export default function CtaFooterSection() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-[#0D9488] via-[#0F766E] to-[#115E59] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white opacity-5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 text-balance">
          Ready to Get Your Finances in Order?
        </h2>
        <p className="text-lg text-[#CCFBF1] mb-10 leading-relaxed max-w-2xl mx-auto">
          Join 500+ UAE businesses who trust us with their accounting, VAT, and corporate tax. Start today — free consultation, no commitment.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-white text-white font-semibold hover:bg-white hover:text-[#0D9488] transition-all duration-150"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </a>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#0F172A] font-semibold hover:bg-slate-100 active:scale-[0.98] transition-all duration-150"
          >
            <Calendar className="w-4 h-4 text-[#0D9488]" />
            Book a Free Call
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          {trustItems.map(({ icon: Icon, text }) => (
            <span key={text} className="flex items-center gap-2 text-sm text-[#CCFBF1]">
              <Icon className="w-4 h-4 text-white" />
              {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
