"use client";

import { useState, useEffect } from "react";
import { Menu, MessageCircle, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { WHATSAPP_URL, COMPANY_NAME } from "@/lib/constants";
import CalButton from "@/components/common/CalButton";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-100 transition-shadow duration-300",
        scrolled ? "shadow-sm" : "shadow-none"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-[#0D9488] flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-[#0F172A] text-lg tracking-tight">
              {COMPANY_NAME}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#475569] hover:text-[#0D9488] transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#0D9488] text-[#0D9488] text-sm font-medium hover:bg-[#CCFBF1] transition-colors duration-150"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
            <CalButton className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0D9488] text-white text-sm font-medium hover:bg-[#0F766E] transition-colors duration-150">
              <Calendar className="w-4 h-4" />
              Book a Call
            </CalButton>
          </div>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger
              className="lg:hidden p-2 rounded-lg text-[#475569] hover:text-[#0D9488] hover:bg-slate-100 transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72 pt-8" showCloseButton={false}>
              <div className="flex items-center justify-between mb-8 px-2">
                <span className="font-bold text-[#0F172A] text-lg">{COMPANY_NAME}</span>
                <SheetClose className="p-1 rounded text-slate-400 hover:text-slate-600 text-sm cursor-pointer">
                  ✕
                </SheetClose>
              </div>
              <nav className="flex flex-col gap-1 mb-8 px-2">
                {navLinks.map((link) => (
                  <SheetClose
                    key={link.href}
                    className="w-full text-left px-3 py-2.5 rounded-lg text-[#475569] font-medium hover:text-[#0D9488] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
                    render={<a href={link.href}>{link.label}</a>}
                  />
                ))}
              </nav>
              <div className="flex flex-col gap-3 px-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#0D9488] text-[#0D9488] font-medium hover:bg-[#CCFBF1] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
                <CalButton className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#0D9488] text-white font-medium hover:bg-[#0F766E] transition-colors">
                  <Calendar className="w-4 h-4" />
                  Book a Call
                </CalButton>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
