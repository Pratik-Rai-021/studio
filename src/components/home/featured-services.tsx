import ServiceCard from '@/components/shared/service-card';
import { SERVICES } from '@/lib/constants';

export default function FeaturedServices() {
  return (
    <section className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-headline">Our Services</h2>
        <p className="mt-2 text-lg text-muted-foreground">
          Everything you need to make your event a success.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
