import type { Metadata } from 'next';
import type { PropsWithChildren } from 'react';

export const metadata: Metadata = {
  title: 'About This Demo & Product Information — Daisy Organic',
  description:
    'Unofficial private demonstration details, sourcing provenance, photography authorization status, and product-specific confirmations for Daisy Organic.',
};

export default function AboutLayout({ children }: PropsWithChildren) {
  return (
    <main className="min-h-screen bg-[#FAF8F4]" id="about-page">
      {children}
    </main>
  );
}
