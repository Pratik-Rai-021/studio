'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Service } from '@/lib/constants';
import { Music, Tent, UtensilsCrossed, Camera, Flower2, Mic, Building, Clapperboard, Gem, Bus, Gift, ShieldCheck, Projector, Handshake } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

type ServiceCardProps = {
  service: Service;
};

const iconMap: { [key: string]: React.ElementType } = {
    'venue-decor': Building,
    'entertainment': Clapperboard,
    'catering': UtensilsCrossed,
    'media': Camera,
    'beauty-styling': Gem,
    'logistics': Bus,
    'gifting': Gift,
    'support': ShieldCheck,
    'volunteers': Handshake,
    'corporate': Projector,
    // old ones for safety
    'dj': Music,
    'tent': Tent,
    'photography': Camera,
    'decoration': Flower2,
    'mc': Mic,
};


export default function ServiceCard({ service }: ServiceCardProps) {
  const { title, description, id, imageId } = service;
  const Icon = iconMap[id];
  const image = PlaceHolderImages.find(p => p.id === imageId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Link href={`/categories/${id}`} className="block h-full">
        <Card className="flex flex-col text-center p-0 h-full transition-shadow duration-300 hover:shadow-xl overflow-hidden hover:bg-secondary/50">
          {image && (
               <div className="relative h-48 w-full">
                  <Image
                      src={image.imageUrl}
                      alt={title}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                  />
              </div>
          )}
          <CardHeader className="p-6">
            {Icon && (
              <div className="bg-primary/10 text-primary rounded-full p-3 mb-4 w-12 h-12 mx-auto flex items-center justify-center">
                <Icon className="h-6 w-6" />
              </div>
            )}
            <CardTitle className="font-headline text-xl">{title}</CardTitle>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <CardDescription>{description}</CardDescription>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
