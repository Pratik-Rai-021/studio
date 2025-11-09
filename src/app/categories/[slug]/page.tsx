'use client';
import { useParams } from 'next/navigation';
import PageTransition from '@/components/animations/page-transition';
import VendorCard from '@/components/shared/vendor-card';
import { DEMO_VENDORS } from '@/lib/demo-data';
import { CATEGORIES } from '@/lib/constants';
import { useEffect, useState } from 'react';
import type { Vendor } from '@/components/shared/vendor-card';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [category, setCategory] = useState<{id: string, title: string} | null>(null);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const currentCategory = CATEGORIES.find((cat) => cat.id === slug);
    if (currentCategory) {
      setCategory(currentCategory);
      const filteredVendors = DEMO_VENDORS.filter(
        (vendor) => vendor.category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-') === slug
      );
      setVendors(filteredVendors);
    }
  }, [slug]);

  if (!isMounted) {
    // Render nothing on the server and initial client render
    return null;
  }

  return (
    <PageTransition>
      <div className="container mx-auto max-w-7xl py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        {category ? (
            <div className="text-center mb-12">
                <h1 className="text-3xl sm:text-4xl font-headline font-bold">Vendors for {category.title}</h1>
                <p className="mt-2 text-base md:text-lg text-muted-foreground">Find the best professionals for your event.</p>
            </div>
        ) : (
            <div className="text-center mb-12">
                <h1 className="text-3xl sm:text-4xl font-headline font-bold">Loading...</h1>
            </div>
        )}

        {vendors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {vendors.map((vendor) => (
              <VendorCard key={vendor.id} vendor={vendor} />
            ))}
          </div>
        ) : (
          <div className="text-center text-muted-foreground">
            {category && <p>No vendors found for this category yet. Please check back later!</p>}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
