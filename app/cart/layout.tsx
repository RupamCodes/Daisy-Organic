import { PropsWithChildren } from 'react';

export default function CartLayout({ children }: PropsWithChildren) {
  return (
    <main className="min-h-screen bg-porcelain" id="cart-page">
      {children}
    </main>
  );
}