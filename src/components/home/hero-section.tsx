'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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
        <div className="mt-8 w-full max-w-2xl">
          <div className="flex w-full items-center space-x-2 rounded-lg bg-white p-2 shadow-lg">
            <Input
              type="text"
              placeholder="Search for services like 'DJ', 'Catering'..."
              className="flex-grow border-0 text-base text-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button type="submit" size="icon" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
