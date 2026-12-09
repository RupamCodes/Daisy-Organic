import './globals.css';
import type { Metadata } from 'next';
import { PageReady } from '@/components/animation/page-ready';
import { OpeningChoreography } from '@/components/animation/opening-choreography';
import { InterlockProvider } from '@/components/providers/interlock-provider';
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
      <body>
        <InterlockProvider>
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
        </InterlockProvider>
      </body>
    </html>
  );
}
