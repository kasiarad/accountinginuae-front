import { MessageCircle, Mail, MapPin, Phone, ExternalLink } from "lucide-react";
import { WHATSAPP_URL, CONTACT_EMAIL, PHONE_DISPLAY, ADDRESS, COMPANY_NAME } from "@/lib/constants";

const serviceLinks = [
  "Accounting",
  "Bookkeeping",
  "Corporate Tax Registration",
  "Corporate Tax Return",
  "VAT Registration",
  "VAT Return",
];

const companyLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog & Guides", href: "/blog" },
  { label: "FAQ", href: "#faq" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#0D9488] flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="font-bold text-white text-lg">{COMPANY_NAME}</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              Professional accounting and tax compliance for UAE businesses. FTA-registered. Trusted by 500+ clients.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#25D366] flex items-center justify-center hover:opacity-90 transition-opacity"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-white" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-700 flex items-center justify-center hover:bg-slate-600 transition-colors"
                aria-label="LinkedIn"
              >
                <ExternalLink className="w-4 h-4 text-slate-300" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4">Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-slate-400 hover:text-[#0D9488] transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4">Company</h3>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-sm text-slate-400 hover:text-[#0D9488] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${PHONE_DISPLAY.replace(/\s/g, "")}`}
                  className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-[#0D9488] transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-2.5 text-sm text-slate-400 hover:text-[#0D9488] transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-slate-400">
                <MapPin className="w-4 h-4 shrink-0" />
                {ADDRESS}
              </li>
              <li className="pt-1">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#0D9488] font-medium hover:underline"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {legalLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-[#0D9488] transition-colors"
              >
                {l.label}
              </a>
            ))}
            <span>·</span>
            <span>FTA Registered</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
