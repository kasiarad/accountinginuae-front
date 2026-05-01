import SectionHeading from "@/components/common/SectionHeading";
import TestimonialCard from "@/components/common/TestimonialCard";
import { testimonials } from "@/lib/data/testimonials";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Client Stories"
          title="Trusted by 500+ UAE Businesses"
          subtitle="From Dubai startups to Abu Dhabi SMEs — here's what our clients say."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
