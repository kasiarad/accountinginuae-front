import { Calendar, ClipboardList, TrendingUp } from "lucide-react";
import { Step } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  Calendar,
  ClipboardList,
  TrendingUp,
};

interface StepCardProps {
  step: Step;
  isLast?: boolean;
}

export default function StepCard({ step, isLast }: StepCardProps) {
  const Icon = iconMap[step.iconName] ?? Calendar;

  return (
    <div className="relative flex flex-col items-center text-center px-4">
      {/* Number */}
      <div className="relative mb-5">
        <div className="w-16 h-16 rounded-2xl bg-[#CCFBF1] flex items-center justify-center">
          <Icon className="w-7 h-7 text-[#0D9488]" />
        </div>
        <span className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-[#0D9488] text-white text-xs font-bold flex items-center justify-center">
          {step.number}
        </span>
      </div>

      {/* Connector line (hidden on last item) */}
      {!isLast && (
        <div className="absolute top-8 left-[calc(50%+2rem)] right-0 hidden lg:block">
          <div className="w-full border-t-2 border-dashed border-[#0D9488]/30" />
        </div>
      )}

      <h3 className="text-lg font-semibold text-[#0F172A] mb-2">{step.title}</h3>
      <p className="text-sm text-[#475569] leading-relaxed max-w-xs">{step.description}</p>
    </div>
  );
}
