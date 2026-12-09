import './globals.css';
import type { Metadata } from 'next';
import { PageReady } from '@/components/animation/page-ready';
import { OpeningChoreography } from '@/components/animation/opening-choreography';
import { InterlockProvider } from '@/components/providers/interlock-provider';
import { BloomExperienceProvider } from '@/components/providers/bloom-experience-context';
import { CartDrawerProvider } from '@/components/providers/cart-drawer-context';
import { WishlistProvider } from '@/domains/commerce/wishlist-provider';
import { RecentlyViewedProvider } from '@/domains/commerce/recently-viewed-provider';
import { CompareProvider } from '@/domains/commerce/compare-provider';
import { DisclosureBanner } from '@/components/ui/disclosure-banner';
import { Footer } from '@/components/ui/footer';
import { Header } from '@/components/ui/header';
import { WishlistDrawer } from '@/components/ui/wishlist-drawer';
import { CompareDrawer } from '@/components/ui/compare-drawer';
import { CartProvider } from '@/domains/commerce/provider';

export const metadata: Metadata = {
  title: 'Daisy Organic — Care, in full bloom',
  description: 'Unofficial private demonstration of Daisy Organic beauty products. This is a creative showcase for editorial beauty commerce.',
  keywords: 'cosmetics, beauty, organic, west bengal, india',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(window.location.pathname==='/'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&sessionStorage.getItem('daisy-opening-played')!=='1'){var d=document.documentElement;d.classList.add('is-bloom-opening');var cancel=function(){window.__daisyIntroSkipped=true;d.classList.remove('is-bloom-opening');try{sessionStorage.setItem('daisy-opening-played','1');}catch(e){}window.removeEventListener('keydown',onKey,true);window.removeEventListener('wheel',cancel,true);window.removeEventListener('touchstart',cancel,true);window.removeEventListener('pointerdown',cancel,true);};var onKey=function(e){if(e.key==='Escape')cancel();};window.addEventListener('keydown',onKey,true);window.addEventListener('wheel',cancel,{once:true,capture:true,passive:true});window.addEventListener('touchstart',cancel,{once:true,capture:true,passive:true});window.addEventListener('pointerdown',cancel,{once:true,capture:true,passive:true});window.setTimeout(function(){d.classList.remove('is-bloom-opening');},2200);}}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        <div className="daisy-boot-curtain" aria-hidden="true">
          <div className="daisy-boot-curtain__center">
            <span className="daisy-boot-curtain__word">DAISY</span>
            <span className="daisy-boot-curtain__sub">Organic · The Bloom Experience</span>
          </div>
        </div>
        <InterlockProvider>
          <BloomExperienceProvider>
            <CartProvider>
              <WishlistProvider>
                <RecentlyViewedProvider>
                  <CompareProvider>
                    <CartDrawerProvider>
                      <PageReady />
                      <OpeningChoreography />
                      <DisclosureBanner />
                      <Header />
                      {children}
                      <Footer />
                      <WishlistDrawer />
                      <CompareDrawer />
                    </CartDrawerProvider>
                  </CompareProvider>
                </RecentlyViewedProvider>
              </WishlistProvider>
            </CartProvider>
          </BloomExperienceProvider>
        </InterlockProvider>
      </body>
    </html>
  );
}
