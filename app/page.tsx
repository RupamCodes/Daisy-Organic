import { Suspense } from 'react';
import { HeroSection } from '@/components/sections/hero-section';
import { ProductDiscoverySection } from '@/components/sections/product-discovery-section';
import { CollectionDiscoverySection } from '@/components/sections/collection-discovery-section';
import { EditorialSection } from '@/components/sections/editorial-section';
import { ProvenanceSection } from '@/components/sections/provenance-section';
import { WholesaleSection } from '@/components/sections/wholesale-section';
import { Footer } from '@/components/ui/footer';
import { Header } from '@/components/ui/header';
import { DisclosureBanner } from '@/components/ui/disclosure-banner';

export const revalidate = 0;

export default function HomePage() {
  return (
    <>
      <DisclosureBanner />
      <Header />
      <main id="main-content">
        <Suspense fallback={<div>Loading...</div>}>
          <HeroSection />
          <ProductDiscoverySection />
          <CollectionDiscoverySection />
          <EditorialSection />
          <ProvenanceSection />
          <WholesaleSection />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}