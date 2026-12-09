'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Rosette } from '@/components/ui/rosette';
import { Reveal } from '@/components/animation/reveal';
import { Check } from 'lucide-react';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order') ?? 'DEMO-UNKNOWN';
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div className="confirmation">
      <Rosette className="confirmation__petal" />
      <Reveal delay={0.1}>
        <div className="confirmation__panel">
          <div
            className="confirmation__mark"
            style={{
              display: 'grid',
              placeItems: 'center',
              width: '5rem',
              height: '5rem',
              color: 'var(--deep-orchid)',
              opacity: animate ? 1 : 0,
              transform: animate ? 'scale(1)' : 'scale(0.8)',
              transition: 'opacity 600ms cubic-bezier(0.22,1,0.36,1), transform 600ms cubic-bezier(0.22,1,0.36,1)',
            }}
          >
            <Check size={48} strokeWidth={1.2} aria-hidden="true" />
          </div>

          <h1>
            Order <em>received.</em>
          </h1>

          <p>
            This is a simulated confirmation. No genuine order, payment, or customer record has been
            created or transmitted. The order reference below is generated locally for demonstration
            purposes only.
          </p>

          <div className="confirmation__meta" aria-label="Order details">
            <span>Order reference: {orderId}</span>
            <span>Channel: Unofficial private demonstration</span>
            <span>Payment: Simulated — no card data collected</span>
          </div>

          <div className="confirmation__actions">
            <Link className="button button--primary" href="/shop">Continue shopping</Link>
            <Link className="button button--outline" href="/">Return to the house</Link>
          </div>

          <p style={{ fontSize: 'var(--text-micro)', color: 'var(--text-secondary)', maxWidth: '50ch', lineHeight: 1.55 }}>
            Daisy Organic is an independent concept study. Product imagery, claims, and availability remain
            pending owner authorization. No products are offered for sale.
          </p>
        </div>
      </Reveal>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="confirmation">
        <div className="container" style={{ opacity: 0.4, padding: '4rem' }}>
          <p>Confirming your demonstration order…</p>
        </div>
      </div>
    }>
      <ConfirmationContent />
    </Suspense>
  );
}
