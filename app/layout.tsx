import './globals.css';
import { InterlockProvider } from '@/components/providers/interlock-provider';
import { CartProvider } from '@/domains/commerce/provider';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Daisy Organic — Care, in full bloom',
  description: 'Unofficial private demonstration of Daisy Organic beauty products. This is a creative showcase for editorial beauty commerce.',
  keywords: 'cosmetics, beauty, organic, west bengal, india',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body>
        <InterlockProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </InterlockProvider>
      </body>
    </html>
  );
}