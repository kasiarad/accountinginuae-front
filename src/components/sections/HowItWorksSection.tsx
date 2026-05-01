import SectionHeading from "@/components/common/SectionHeading";
import StepCard from "@/components/common/StepCard";
import { steps } from "@/lib/data/steps";

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="The Process"
          title="Get Started in 3 Simple Steps"
          subtitle="From first contact to fully compliant — we make the process effortless."
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-4 relative">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} isLast={i === steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
