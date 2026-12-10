import { ServiceCard } from "@/components/shared/service-card";
import { getServiceSummaries } from "@/content/services";

export function ServicesGrid() {
  const services = getServiceSummaries();
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {services.map((service) => (
        <ServiceCard
          key={service.slug}
          service={service}
          variant="compact"
          imageSizes="(min-width: 1280px) 248px, (min-width: 1152px) 342px, (min-width: 1024px) calc((100vw - 128px) / 3), (min-width: 768px) calc((100vw - 96px) / 2), (min-width: 640px) calc((100vw - 80px) / 2), calc(100vw - 48px)"
        />
      ))}
    </div>
  );
}
