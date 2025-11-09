'use client';
import PageTransition from '@/components/animations/page-transition';
import { CATEGORIES } from '@/lib/constants';
import ServiceCard from '@/components/shared/service-card';
import { motion } from 'framer-motion';

export default function CategoriesPage() {
  const sentence = "Find the Perfect Vendor".split("");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.04 * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <PageTransition>
      <div className="container mx-auto max-w-7xl py-12 md:py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h1
            variants={container}
            initial="hidden"
            animate="visible"
            className="text-4xl sm:text-5xl font-headline font-bold flex justify-center"
            style={{ perspective: 1000 }}
          >
            {sentence.map((letter, index) => (
              <motion.span
                key={index}
                variants={child}
                className={letter === " " ? "inline-block w-2" : "inline-block"}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1, ease: 'easeInOut' }}
            className="mt-2 text-lg text-muted-foreground"
          >
            Browse through our wide range of event service categories.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {CATEGORIES.map((category) => (
            <ServiceCard key={category.id} service={category} />
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
