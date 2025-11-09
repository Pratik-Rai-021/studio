'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { Service } from '@/lib/constants';
import { Music, Tent, UtensilsCrossed, Camera, Flower2, Mic, type Icon } from 'lucide-react';

type ServiceCardProps = {
  service: Service;
};

const iconMap: { [key: string]: Icon } = {
  dj: Music,
  tent: Tent,
  catering: UtensilsCrossed,
  photography: Camera,
  decoration: Flower2,
  mc: Mic,
};

export default function ServiceCard({ service }: ServiceCardProps) {
  const { title, description, id } = service;
  const Icon = iconMap[id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      className="h-full"
    >
      <Card className="flex flex-col items-center justify-center text-center p-6 h-full transition-shadow duration-300 hover:shadow-xl">
        <CardHeader className="p-0">
          {Icon && (
            <div className="bg-primary/10 text-primary rounded-full p-4 mb-4">
              <Icon className="h-8 w-8" />
            </div>
          )}
          <CardTitle className="font-headline text-xl">{title}</CardTitle>
        </CardHeader>
        <CardContent className="p-0 mt-2">
          <CardDescription>{description}</CardDescription>
        </CardContent>
      </Card>
    </motion.div>
  );
}
