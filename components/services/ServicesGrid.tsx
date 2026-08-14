import { services } from "@/data/services";
import { ServiceCard } from "./ServiceCard";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export function ServicesGrid({ limit }: { limit?: number }) {
  const items = limit ? services.slice(0, limit) : services;

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((service, i) => (
        <AnimatedSection key={service.id} delay={i * 80}>
          <ServiceCard service={service} />
        </AnimatedSection>
      ))}
    </div>
  );
}
