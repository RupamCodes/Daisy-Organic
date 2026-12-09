'use client';

import Link from 'next/link';
import { ShoppingBag, Check, Heart, GitCompare } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import type { Product } from '@/domains/products/types';
import { useCart } from '@/domains/commerce/provider';
import { useWishlist } from '@/domains/commerce/wishlist-provider';
import { useCompare } from '@/domains/commerce/compare-provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductStudy } from '@/domains/products/presentation';
import { ProductVisual } from './product-visual';
import { Button } from './button';
import { ProductQuickView } from './product-quick-view';

interface ProductCardProps {
  product: Product;
  showQuickView?: boolean;
  eagerLoading?: boolean;
}

export function ProductCard({ product, showQuickView = true, eagerLoading = false }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const { addToCart, canAddMore } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare } = useCompare();
  const { showAddToast } = useCartDrawerCtx();

  const canAdd = canAddMore(product.id, 1);
  const study = getProductStudy(product.id);
  const saved = isSaved(product.id);
  const comparing = isComparing(product.id);

  const handleAddToCart = () => {
    addToCart(product.id, 1);
    setAdded(true);
    showAddToast(`${product.displayName} added to bag`);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article
      className="product-card group"
      data-product-card={product.id}
      style={{ '--card-accent': study.accentHex, '--card-soft': study.softHex } as CSSProperties}
    >
      <div className="product-card__visual">
        <span className="product-card__bar" aria-hidden="true" />

        <Link
          href={`/product/${product.slug}`}
          className="product-card__image-link"
          aria-label={`View ${product.displayName}`}
        >
          <ProductVisual
            productId={product.id}
            mode="primary"
            hoverRevealDetail
            eagerLoading={eagerLoading}
            showSilhouetteBadge
            badgeText={`${product.packSize.value} ${product.packSize.unit} ref`}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <span className="product-card__scrim" aria-hidden="true" />
        </Link>

        {/* Top Left Collection Label + Format Note (leaves right column clear for Wishlist/Compare) */}
        <div className="product-card__top-meta !right-auto max-w-[calc(100%-3.5rem)] flex-wrap !justify-start gap-1.5">
          <span className="product-card__id">{study.category}</span>
          {product.format.conflict && (
            <span className="product-card__badge !bg-[#8A5A18]/92">
              {product.id === 'P003' ? 'Cream / Gel' : 'Shampoo / Oil'}
            </span>
          )}
        </div>

        {/* Top Right Wishlist & Compare Controls */}
        <div className="absolute right-2.5 top-2.5 z-[4] flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => {
              const nowSaved = toggleWishlist(product.id);
              showAddToast(
                nowSaved
                  ? `${product.displayName} saved to wishlist`
                  : `${product.displayName} removed from wishlist`,
              );
            }}
            aria-label={saved ? `Remove ${product.displayName} from wishlist` : `Save ${product.displayName} to wishlist`}
            aria-pressed={saved}
            className="inline-flex h-8 w-8 items-center justify-center border border-[rgba(36,33,38,0.2)] bg-[#FAF8F4]/92 text-[#242126] backdrop-blur-sm transition-transform hover:scale-105 hover:border-[#A83978]"
          >
            <Heart
              size={14}
              fill={saved ? '#A83978' : 'none'}
              className={saved ? 'text-[#A83978]' : ''}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label={comparing ? `Remove ${product.displayName} from compare` : `Compare ${product.displayName}`}
            aria-pressed={comparing}
            title="Compare specification"
            className={`inline-flex h-8 w-8 items-center justify-center border backdrop-blur-sm transition-all hover:scale-105 ${
              comparing
                ? 'border-[#59376B] bg-[#59376B] text-[#FAF8F4]'
                : 'border-[rgba(36,33,38,0.2)] bg-[#FAF8F4]/92 text-[#242126] hover:border-[#59376B]'
            }`}
          >
            <GitCompare size={13} aria-hidden="true" />
          </button>
        </div>

        {showQuickView && (
          <ProductQuickView
            product={product}
            className="product-card__quick"
          />
        )}
      </div>

      <div className="product-card__info">
        <div className="product-card__header">
          <Link href={`/product/${product.slug}`} className="product-card__name">
            {product.displayName}
          </Link>
          <p className="product-card__pack">
            {product.packSize.value} {product.packSize.unit} · {product.format.listed}
            {product.format.conflict ? ' · format unconfirmed' : ''}
          </p>
        </div>

        <div className="product-card__buy">
          <span className="product-card__price">
            ₹{(product.price.amountMinor / 100).toFixed(2)} <small>demo</small>
          </span>
          <Button
            variant="primary"
            size="sm"
            onClick={handleAddToCart}
            disabled={!canAdd}
            aria-label={`Add ${product.displayName} to bag`}
          >
            {added ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="ml-1.5">{added ? 'Added' : 'Add'}</span>
          </Button>
        </div>
        <span className="sr-only" role="status">
          {added ? `${product.displayName} added to the shopping bag.` : ''}
        </span>
      </div>
    </article>
  );
}
