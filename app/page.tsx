import { Suspense } from 'react';
import { HeroSection } from '@/components/sections/hero-section';
import { ProductDiscoverySection } from '@/components/sections/product-discovery-section';
import { CollectionIndexSection } from '@/components/sections/collection-index-section';
import { EditorialSection } from '@/components/sections/editorial-section';
import { ProvenanceSection } from '@/components/sections/provenance-section';
import { WholesaleSection } from '@/components/sections/wholesale-section';

export const revalidate = 0;

export default function HomePage() {
  return (
    <main id="main-content">
      <Suspense fallback={<div className="container py-16">Loading the collection…</div>}>
        <HeroSection />
        <ProductDiscoverySection />
        <EditorialSection />
        <CollectionIndexSection />
        <ProvenanceSection />
        <WholesaleSection />
      </Suspense>
    </main>
  );
}
