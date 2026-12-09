'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, ArrowRight, Heart, GitCompare, Layers } from 'lucide-react';
import { useEffect, useState, type CSSProperties } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { QuantityControl } from '@/components/ui/quantity-control';
import { useCart } from '@/domains/commerce/provider';
import { useWishlist } from '@/domains/commerce/wishlist-provider';
import { useCompare } from '@/domains/commerce/compare-provider';
import { useRecentlyViewed } from '@/domains/commerce/recently-viewed-provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductMedia } from '@/domains/products/media';
import { getProductStudy } from '@/domains/products/presentation';
import type { Product } from '@/domains/products/types';

interface ProductQuickViewProps {
  product: Product;
  className?: string;
  label?: string;
}

export function ProductQuickView({ product, className = '', label = 'Quick view' }: ProductQuickViewProps) {
  const [open, setOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'primary' | 'cutout'>('primary');
  const [qty, setQty] = useState(1);

  const { addToCart, canAddMore } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare } = useCompare();
  const { recordView } = useRecentlyViewed();
  const { showAddToast, openCart } = useCartDrawerCtx();

  const canAdd = canAddMore(product.id, qty);
  const study = getProductStudy(product.id);
  const media = getProductMedia(product.id);
  const saved = isSaved(product.id);
  const comparing = isComparing(product.id);

  useEffect(() => {
    if (open) {
      recordView(product.id);
    }
  }, [open, product.id, recordView]);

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
              Product Details <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <button
              className="button button--primary button--small"
              disabled={!canAdd}
              onClick={handleAdd}
            >
              <ShoppingBag size={14} aria-hidden="true" />
              <span>{canAdd ? 'Add to Bag' : 'Bag limit reached'}</span>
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
          {/* Product Visual with Formulation / Cutout Toggle */}
          <div
            className="relative min-h-[19rem] md:min-h-[27rem] overflow-hidden"
            style={{ backgroundColor: viewMode === 'cutout' ? media.softHex : '#F1EAE1' }}
          >
            <Image
              src={viewMode === 'cutout' ? media.cutout : media.primary}
              alt={viewMode === 'cutout' ? media.cutoutAlt : media.alt}
              fill
              sizes="(max-width: 768px) 92vw, 440px"
              className={
                viewMode === 'cutout'
                  ? 'object-contain p-7 drop-shadow-[0_18px_30px_rgba(36,33,38,0.22)]'
                  : 'object-cover'
              }
            />

            <div className="absolute left-3 top-3 z-[3] flex gap-1 bg-[#FAF8F4]/92 p-0.5 border border-[rgba(36,33,38,0.18)] backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setViewMode('primary')}
                className={`px-2.5 py-1 font-ui text-[0.58rem] font-bold uppercase tracking-[0.11em] ${
                  viewMode === 'primary' ? 'bg-[#242126] text-[#FAF8F4]' : 'text-[#242126]'
                }`}
              >
                Texture Plate
              </button>
              <button
                type="button"
                onClick={() => setViewMode('cutout')}
                className={`inline-flex items-center gap-1 px-2.5 py-1 font-ui text-[0.58rem] font-bold uppercase tracking-[0.11em] ${
                  viewMode === 'cutout' ? 'bg-[#242126] text-[#FAF8F4]' : 'text-[#242126]'
                }`}
              >
                <Layers size={10} aria-hidden="true" /> Pack Form
              </button>
            </div>

            {viewMode === 'primary' && (
              <span className="absolute bottom-11 right-3 h-14 w-11 border border-[rgba(36,33,38,0.18)] bg-[#FAF8F4]/92 p-1 shadow">
                <Image src={media.cutout} alt="" fill sizes="48px" className="object-contain" />
              </span>
            )}

            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#242126]/72 px-3.5 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-[#FAF8F4] backdrop-blur-sm">
              <span>{study.category} · {product.packSize.value} {product.packSize.unit}</span>
              <span>Packshot pending</span>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col items-start gap-3.5 p-5 md:p-7">
            <div className="flex w-full items-center justify-between gap-2">
              <p className="eyebrow text-[#5E5661]">
                <span className="eyebrow__index" style={{ color: study.accentHex }}>{product.id}</span>
                <span>{study.category} · {product.format.listed}</span>
              </p>

              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-pressed={saved}
                  aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                  className="inline-flex h-8 w-8 items-center justify-center border border-[rgba(36,33,38,0.18)] text-[#242126] hover:border-[#A83978]"
                >
                  <Heart size={14} fill={saved ? '#A83978' : 'none'} className={saved ? 'text-[#A83978]' : ''} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(product.id)}
                  aria-pressed={comparing}
                  aria-label={comparing ? 'Remove from compare' : 'Add to compare'}
                  className={`inline-flex h-8 w-8 items-center justify-center border ${
                    comparing
                      ? 'border-[#59376B] bg-[#59376B] text-[#FAF8F4]'
                      : 'border-[rgba(36,33,38,0.18)] text-[#242126] hover:border-[#59376B]'
                  }`}
                >
                  <GitCompare size={13} aria-hidden="true" />
                </button>
              </div>
            </div>

            <h3 className="font-display text-[clamp(1.85rem,3.2vw,2.65rem)] font-light leading-[0.98] tracking-[-0.02em] text-[#242126]">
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
                Unofficial demonstration record. No genuine order or payment can be placed.
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
