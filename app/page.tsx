import { Suspense } from 'react';
import { HeroSection } from '@/components/sections/hero-section';
import { ProductDiscoverySection } from '@/components/sections/product-discovery-section';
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
        </Suspense>
      </main>
      <Footer />
    </>
  );
}