'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MapPin } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

export type Vendor = {
  id: string;
  name: string;
  category: string;
  rating: number;
  reviews: number;
  location: string;
  startingPrice: number;
  imageId: string;
};

type VendorCardProps = {
  vendor: Vendor;
};

export default function VendorCard({ vendor }: VendorCardProps) {
  const image = PlaceHolderImages.find((p) => p.id === vendor.imageId);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Card className="overflow-hidden h-full flex flex-col">
        <div className="relative h-48 w-full">
          {image && (
            <Image
              src={image.imageUrl}
              alt={vendor.name}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          )}
          <Badge variant="secondary" className="absolute top-2 right-2">{vendor.category}</Badge>
        </div>
        <CardHeader>
          <CardTitle>{vendor.name}</CardTitle>
          <div className="flex items-center gap-2 text-sm text-muted-foreground flex-wrap">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span>{vendor.rating.toFixed(1)}</span>
              <span>({vendor.reviews} reviews)</span>
            </div>
            <span className='text-muted-foreground hidden sm:inline'>•</span>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{vendor.location}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <p className="text-sm text-muted-foreground">
            Starting from <span className="font-bold text-foreground">₹{vendor.startingPrice.toLocaleString('en-IN')}</span>
          </p>
        </CardContent>
        <CardFooter>
          <Button asChild className="w-full" style={{ backgroundColor: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}>
            <Link href={`/vendor/${vendor.id}/book`}>Book Now</Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
