"use client";

import {
  BarChart2,
  BookOpen,
  FileCheck,
  FileText,
  Receipt,
  ArrowLeftRight,
  Check,
} from "lucide-react";
import { Service } from "@/types";
import { whatsappUrlForService } from "@/lib/constants";

const iconMap: Record<string, React.ElementType> = {
  BarChart2,
  BookOpen,
  FileCheck,
  FileText,
  Receipt,
  ArrowLeftRight,
};

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.iconName] ?? BarChart2;

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-100 p-6 hover:-translate-y-1 hover:shadow-xl hover:border-[#0D9488]/30 transition-all duration-200 flex flex-col">
      {/* Teal top accent */}
      <div className="absolute top-0 left-6 right-6 h-0.5 bg-gradient-to-r from-[#0D9488] to-[#0D9488]/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

      {/* Icon */}
      <div className="w-11 h-11 rounded-xl bg-[#CCFBF1] flex items-center justify-center mb-4 group-hover:bg-[#0D9488] transition-colors duration-200">
        <Icon className="w-5 h-5 text-[#0D9488] group-hover:text-white transition-colors duration-200" />
      </div>

      <h3 className="text-lg font-semibold text-[#0F172A] mb-2">{service.title}</h3>
      <p className="text-sm text-[#475569] leading-relaxed mb-5 flex-1">
        {service.description}
      </p>

      <ul className="space-y-2 mb-6">
        {service.features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-sm text-[#475569]">
            <Check className="w-4 h-4 text-[#0D9488] mt-0.5 shrink-0" />
            {f}
          </li>
        ))}
      </ul>

      <a
        href={whatsappUrlForService(service.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#0D9488] text-white text-sm font-medium hover:bg-[#0F766E] transition-colors duration-150"
      >
        Get Started
      </a>
    </div>
  );
}
