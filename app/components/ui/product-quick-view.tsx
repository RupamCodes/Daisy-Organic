'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { QuantityControl } from '@/components/ui/quantity-control';
import { useCart } from '@/domains/commerce/provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductStudy } from '@/domains/products/presentation';
import type { Product } from '@/domains/products/types';

interface ProductQuickViewProps {
  product: Product;
  className?: string;
  label?: string;
}

export function ProductQuickView({ product, className = '', label = 'Quick view' }: ProductQuickViewProps) {
  const [open, setOpen] = useState(false);
  const [qty, setQty] = useState(1);
  const { addToCart, canAddMore } = useCart();
  const { showAddToast, openCart } = useCartDrawerCtx();
  const canAdd = canAddMore(product.id, qty);
  const study = getProductStudy(product.id);

  const handleAdd = () => {
    if (!canAdd) return;
    addToCart(product.id, qty);
    showAddToast(`${product.displayName} added to bag`);
    setQty(1);
    setOpen(false);
    openCart();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button type="button" className={className} aria-label={`Quick view ${product.displayName}`}>
          {label}
        </button>
      </DialogTrigger>
      <DialogContent
        title={product.displayName}
        description={`${product.packSize.value} ${product.packSize.unit} · ${product.format.listed}`}
        footer={
          <>
            <Link
              className="button button--outline button--small"
              href={`/product/${product.slug}`}
              onClick={() => setOpen(false)}
            >
              View full study <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <button
              className="button button--primary button--small"
              disabled={!canAdd}
              onClick={handleAdd}
            >
              <ShoppingBag size={14} aria-hidden="true" />
              {canAdd ? 'Add to bag' : 'Bag limit reached'}
            </button>
          </>
        }
        className="quickview"
      >
        <div
          className="grid grid-cols-1 md:grid-cols-[0.95fr_1.05fr] gap-0 min-h-[24rem]"
          data-accent={product.id}
          style={{ '--accent': study.accentHex, '--accent-soft': study.softHex } as CSSProperties}
        >
          {/* Photographic Visual */}
          <div className="relative min-h-[18rem] md:min-h-[26rem] overflow-hidden bg-[#F1EAE1]">
            <Image
              src={study.image}
              alt={study.alt}
              fill
              sizes="(max-width: 768px) 92vw, 440px"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#242126]/65 px-3.5 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] backdrop-blur-sm">
              <span>{product.id} · Concept Study</span>
              <span>Packshot pending</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col items-start gap-3.5 p-5 md:p-7">
            <p className="eyebrow text-[#5E5661]">
              <span className="eyebrow__index" style={{ color: study.accentHex }}>{product.id}</span>
              <span>{study.category} · {product.format.listed}</span>
            </p>

            <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-light leading-[0.96] tracking-[-0.02em] text-[#242126]">
              {product.displayName.replace('Daisy Organic ', '')}
            </h3>

            <p className="text-sm leading-relaxed text-[#5E5661]">
              {study.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {product.concernTags.slice(0, 4).map((concern) => (
                <span className="tag tag--accent" key={concern} style={{ color: study.accentHex }}>
                  {concern}
                </span>
              ))}
            </div>

            <div className="mt-auto grid w-full gap-3 border-t border-[rgba(36,33,38,0.14)] pt-3.5">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <strong className="block font-display text-[1.9rem] font-normal leading-none text-[#242126]">
                    ₹{(product.price.amountMinor / 100).toFixed(2)}
                  </strong>
                  <span className="mt-1 block text-[0.6875rem] tracking-[0.04em] text-[#5E5661]">
                    Synthetic demo value · not consumer MRP
                  </span>
                </div>
                <QuantityControl value={qty} min={1} max={100} onValueChange={setQty} />
              </div>

              <p className="text-[0.6875rem] leading-snug text-[#5E5661]">
                Seller-listed research record. No genuine order or payment can be placed.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
