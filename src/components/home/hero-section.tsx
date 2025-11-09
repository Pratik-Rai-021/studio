'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

export default function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-banner');

  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 p-4 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-bold font-headline text-shadow-lg">
          Plan Your Perfect Event
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-shadow">
          Find and book the best vendors for your wedding, party, or corporate event.
        </p>
        <div className="mt-8">
            <Button asChild size="lg" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
                <Link href="/categories">Browse Vendors</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
