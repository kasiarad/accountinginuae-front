import { Star } from "lucide-react";
import { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-md transition-shadow duration-200 flex flex-col">
      <div className="flex items-center gap-0.5 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <blockquote className="text-[#475569] text-sm leading-relaxed flex-1 mb-5">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
        <div className="w-10 h-10 rounded-full bg-[#CCFBF1] flex items-center justify-center shrink-0">
          <span className="text-[#0D9488] font-bold text-sm">
            {testimonial.name.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-semibold text-[#0F172A] text-sm">{testimonial.name}</p>
          <p className="text-xs text-[#475569]">
            {testimonial.role}, {testimonial.company}
          </p>
          <p className="text-xs text-[#94A3B8]">{testimonial.location}</p>
        </div>
      </div>
    </div>
  );
}
