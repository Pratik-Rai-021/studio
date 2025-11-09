import PageTransition from '@/components/animations/page-transition';
import { CATEGORIES } from '@/lib/constants';
import ServiceCard from '@/components/shared/service-card';
import { Search } from 'lucide-react';

export default function CategoriesPage() {
  return (
    <PageTransition>
      <div className="container mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-headline font-bold">Find the Perfect Vendor</h1>
          <p className="mt-2 text-lg text-muted-foreground">Browse through our wide range of event service categories.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.map((category) => (
            <ServiceCard key={category.id} service={category} />
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
