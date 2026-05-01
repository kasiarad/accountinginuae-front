"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Cal?: any;
  }
}

interface Props {
  triggerClassName?: string;
  triggerLabel?: string;
  triggerIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

export default function CalModal({
  triggerClassName,
  triggerLabel = "Book a Free Consultation",
  triggerIcon,
  trailingIcon,
}: Props) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      // Load embed script (idempotent — won't re-load if already loaded)
      (function (C: Window & typeof globalThis, A: string, L: string) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const p = (a: any, ar: any) => { a.q.push(ar); };
        const d = C.document;
        C.Cal = C.Cal || function (...args: unknown[]) {
          const cal = C.Cal!;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            const s = d.createElement("script");
            s.src = A;
            d.head.appendChild(s);
            cal.loaded = true;
          }
          if (args[0] === L) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const api: any = (...a: unknown[]) => p(api, a);
            const namespace = args[1] as string;
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], args);
              p(cal, ["initNamespace", namespace]);
            } else {
              p(cal, args);
            }
            return;
          }
          p(cal, args);
        };
      })(window, "https://app.cal.com/embed/embed.js", "init");

      window.Cal("init", "accounting-in-uae", { origin: "https://app.cal.com" });

      window.Cal.ns["accounting-in-uae"]("inline", {
        elementOrSelector: "#cal-booking-embed",
        config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
        calLink: "justmovedubai/accounting-in-uae",
      });

      window.Cal.ns["accounting-in-uae"]("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    }, 80);

    return () => clearTimeout(timer);
  }, [open]);

  return (
    <>
      <button onClick={() => setOpen(true)} className={triggerClassName} type="button">
        {triggerIcon}
        {triggerLabel}
        {trailingIcon}
      </button>

      {mounted && open && createPortal(
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col">
            <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-slate-100 shrink-0">
              <div>
                <h2 className="text-xl font-bold text-[#0F172A]">Book a Free Consultation</h2>
                <p className="text-sm text-[#475569] mt-0.5">15-minute call with a UAE accounting specialist. No commitment.</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#475569] hover:bg-slate-100 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-2">
              <div id="cal-booking-embed" style={{ width: "100%", minHeight: 600, overflow: "scroll" }} />
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
