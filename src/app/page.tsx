import HeroSection from '@/components/home/hero-section';
import FeaturedServices from '@/components/home/featured-services';
import Testimonials from '@/components/home/testimonials';
import PageTransition from '@/components/animations/page-transition';

export default function Home() {
  return (
    <PageTransition>
      <div className="flex flex-col gap-16 md:gap-24">
        <HeroSection />
        <FeaturedServices />
        <Testimonials />
      </div>
    </PageTransition>
  );
}
