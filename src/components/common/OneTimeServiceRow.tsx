import { OneTimeService } from "@/types";

interface OneTimeServiceRowProps {
  service: OneTimeService;
}

export default function OneTimeServiceRow({ service }: OneTimeServiceRowProps) {
  return (
    <div className="flex items-baseline gap-2 py-2.5 border-b border-slate-100 last:border-0">
      <span className="font-medium text-[#0F172A] shrink-0 text-sm sm:text-base">
        {service.name}
      </span>
      <span className="flex-1 border-b border-dotted border-slate-300 mb-1 min-w-4" />
      <span className="font-semibold text-[#0F172A] shrink-0 tabular-nums text-sm sm:text-base">
        {service.price}
      </span>
    </div>
  );
}
