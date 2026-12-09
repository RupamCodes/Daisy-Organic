'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Rosette } from '@/components/ui/rosette';
import { STOREFRONT_CAMPAIGN_MEDIA } from '@/domains/products/media';

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('order') ?? 'DEMO-UNKNOWN';

  return (
    <div className="confirmation">
      <div className="confirmation__backdrop" aria-hidden="true">
        <Image
          src={STOREFRONT_CAMPAIGN_MEDIA.collections.hairCareDesktop}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
      </div>
      <Rosette className="confirmation__petal" />

      <motion.div
        initial={{ opacity: 0.9, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="confirmation__panel"
      >
        <motion.div
          initial={{ scale: 0.85, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
          className="flex h-16 w-16 items-center justify-center rounded-full border border-[#59376B]/20 bg-[#E8D9F4] text-[#59376B]"
        >
          <Check size={32} strokeWidth={1.4} aria-hidden="true" />
        </motion.div>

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

        <p className="text-[0.6875rem] leading-relaxed text-[#5E5661] max-w-[50ch]">
          Daisy Organic is an independent concept study. Product imagery, claims, and availability remain
          pending owner authorization. No products are offered for sale.
        </p>
      </motion.div>
    </div>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={
      <div className="confirmation">
        <div className="container p-16 opacity-60">
          <p>Confirming your demonstration order…</p>
        </div>
      </div>
    }>
      <ConfirmationContent />
    </Suspense>
  );
}
