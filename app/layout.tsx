import './globals.css';
import type { Metadata } from 'next';
import { PageReady } from '@/components/animation/page-ready';
import { OpeningChoreography } from '@/components/animation/opening-choreography';
import { InterlockProvider } from '@/components/providers/interlock-provider';
import { CartDrawerProvider } from '@/components/providers/cart-drawer-context';
import { DisclosureBanner } from '@/components/ui/disclosure-banner';
import { Footer } from '@/components/ui/footer';
import { Header } from '@/components/ui/header';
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
            <CartDrawerProvider>
              <PageReady />
              <OpeningChoreography />
              <DisclosureBanner />
              <Header />
              {children}
              <Footer />
            </CartDrawerProvider>
          </CartProvider>
        </InterlockProvider>
      </body>
    </html>
  );
}
