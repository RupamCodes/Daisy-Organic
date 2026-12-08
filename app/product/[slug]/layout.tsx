import { PropsWithChildren } from 'react';

export default function ProductLayout({ children }: PropsWithChildren) {
  return (
    <main className="min-h-screen bg-porcelain" id="product-page">
      {children}
    </main>
  );
}