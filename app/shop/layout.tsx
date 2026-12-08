import { PropsWithChildren } from 'react';

export default function ShopLayout({ children }: PropsWithChildren) {
  return (
    <main className="min-h-screen bg-porcelain" id="shop-page">
      {children}
    </main>
  );
}