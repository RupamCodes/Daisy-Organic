import { HeroSection } from '@/components/sections/hero-section';
import { ProductCarouselSection } from '@/components/sections/product-carousel-section';
import { CollectionDiscoverySection } from '@/components/sections/collection-discovery-section';
import { EditorialSection } from '@/components/sections/editorial-section';
import { RitualStorySection } from '@/components/sections/ritual-story-section';

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <ProductCarouselSection />
      <CollectionDiscoverySection />
      <EditorialSection />
      <RitualStorySection />
    </main>
  );
}
