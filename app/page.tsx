import { HeroSection } from '@/components/sections/hero-section';
import { ProductCarouselSection } from '@/components/sections/product-carousel-section';
import { ProductDiscoverySection } from '@/components/sections/product-discovery-section';
import { ShopTheLookSection } from '@/components/sections/shop-the-look-section';
import { CollectionIndexSection } from '@/components/sections/collection-index-section';
import { EditorialSection } from '@/components/sections/editorial-section';
import { ProvenanceSection } from '@/components/sections/provenance-section';
import { WholesaleSection } from '@/components/sections/wholesale-section';
import { RecentlyViewedSection } from '@/components/sections/recently-viewed-section';

export const revalidate = 0;

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <ProductCarouselSection />
      <ProductDiscoverySection />
      <ShopTheLookSection />
      <EditorialSection />
      <CollectionIndexSection />
      <ProvenanceSection />
      <WholesaleSection />
      <RecentlyViewedSection />
    </main>
  );
}
