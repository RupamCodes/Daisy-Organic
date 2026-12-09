import { HeroSection } from '@/components/sections/hero-section';
import { ProductCarouselSection } from '@/components/sections/product-carousel-section';
import { EditorialSection } from '@/components/sections/editorial-section';
import { CollectionDiscoverySection } from '@/components/sections/collection-discovery-section';
import { RitualStorySection } from '@/components/sections/ritual-story-section';

export const revalidate = 0;

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <ProductCarouselSection />
      <EditorialSection />
      <CollectionDiscoverySection />
      <RitualStorySection />
    </main>
  );
}
