import { Check } from "lucide-react";
import { PricingTier } from "@/types";
import { cn } from "@/lib/utils";
import { whatsappUrlForService } from "@/lib/constants";

interface PricingCardProps {
  tier: PricingTier;
  yearly: boolean;
}

export default function PricingCard({ tier, yearly }: PricingCardProps) {
  const price = yearly ? tier.priceYearly : tier.priceMonthly;
  const period = yearly ? "/ year" : "/ month";

  return (
    <div
      className={cn(
        "relative rounded-2xl p-8 flex flex-col transition-all duration-200",
        tier.highlighted
          ? "bg-[#0F172A] text-white shadow-2xl scale-[1.03] border-2 border-[#0D9488]"
          : "bg-white border border-slate-200 hover:shadow-lg hover:-translate-y-1"
      )}
    >
      {tier.badge && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="inline-block bg-[#0D9488] text-white text-xs font-semibold px-4 py-1.5 rounded-full shadow">
            {tier.badge}
          </span>
        </div>
      )}

      <div className="mb-6">
        <h3
          className={cn(
            "text-xl font-bold mb-1",
            tier.highlighted ? "text-white" : "text-[#0F172A]"
          )}
        >
          {tier.name}
        </h3>
        <p
          className={cn(
            "text-xs font-medium uppercase tracking-wider",
            tier.highlighted ? "text-[#0D9488]" : "text-[#0D9488]"
          )}
        >
          {tier.tag}
        </p>
      </div>

      <div className="mb-6">
        <div className="flex items-end gap-1">
          <span
            className={cn(
              "text-4xl font-extrabold tabular-nums",
              tier.highlighted ? "text-white" : "text-[#0F172A]"
            )}
          >
            AED {price.toLocaleString()}
          </span>
          <span
            className={cn(
              "text-sm mb-1.5",
              tier.highlighted ? "text-slate-400" : "text-[#475569]"
            )}
          >
            {period}
          </span>
        </div>
        {yearly && (
          <p
            className={cn(
              "text-xs mt-1",
              tier.highlighted ? "text-slate-400" : "text-slate-400"
            )}
          >
            ~AED {tier.priceMonthly.toLocaleString()} / month
          </p>
        )}
        <p
          className={cn(
            "text-sm mt-3 leading-relaxed",
            tier.highlighted ? "text-slate-300" : "text-[#475569]"
          )}
        >
          {tier.description}
        </p>
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {tier.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm">
            <Check
              className={cn(
                "w-4 h-4 mt-0.5 shrink-0",
                tier.highlighted ? "text-[#0D9488]" : "text-[#0D9488]"
              )}
            />
            <span className={tier.highlighted ? "text-slate-200" : "text-[#475569]"}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      <a
        href={tier.id === "enterprise" ? "#contact" : whatsappUrlForService(tier.name + " package")}
        target={tier.id !== "enterprise" ? "_blank" : undefined}
        rel={tier.id !== "enterprise" ? "noopener noreferrer" : undefined}
        className={cn(
          "w-full py-3 rounded-xl font-semibold text-sm text-center transition-all duration-150",
          tier.highlighted
            ? "bg-[#0D9488] text-white hover:bg-[#0F766E]"
            : "bg-[#0F172A] text-white hover:bg-[#1e293b]"
        )}
      >
        {tier.cta}
      </a>
    </div>
  );
}
