import { useScroll } from 'framer-motion';
import { useRef } from 'react';
import HeroSection from '@/react-app/components/HeroSection';

import NavigationMenu from '@/react-app/components/NavigationMenu';
import GallerySection from '@/react-app/components/GallerySection';
import CreativeJourney from '@/react-app/components/CreativeJourney';
import ScrollGallery from '@/react-app/components/ScrollGallery';
import PricingSection from '@/react-app/components/PricingSection';
import FAQSection from '@/react-app/components/FAQSection';
import FooterSection from '@/react-app/components/FooterSection';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  return (
    <div ref={containerRef} className="bg-black min-h-screen text-white">
      <NavigationMenu />
      <div id="home">
        <HeroSection scrollProgress={scrollYProgress} />
      </div>
      <ScrollGallery />
      <GallerySection id="gallery" />
      <CreativeJourney />
      
      <PricingSection id="pricing" />
      <FAQSection id="faq" />
      <FooterSection />
    </div>
  );
}
