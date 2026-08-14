import { values } from "@/data/values";
import { ValueCard } from "./ValueCard";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export function ValuesGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {values.map((value, i) => (
        <AnimatedSection key={value.id} delay={i * 70}>
          <ValueCard value={value} compact={compact} />
        </AnimatedSection>
      ))}
    </div>
  );
}
