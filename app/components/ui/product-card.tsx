'use client';

import Link from 'next/link';
import { ShoppingBag, Check, Heart } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { motion } from 'framer-motion';
import type { Product } from '@/domains/products/types';
import { useCart } from '@/domains/commerce/provider';
import { useWishlist } from '@/domains/commerce/wishlist-provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductStudy } from '@/domains/products/presentation';
import { ProductVisual } from './product-visual';
import { Button } from './button';
import { ProductQuickView } from './product-quick-view';
import { formatPriceMinor } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  showQuickView?: boolean;
  eagerLoading?: boolean;
}

export function ProductCard({ product, showQuickView = true, eagerLoading = false }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const { addToCart, canAddMore } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const { showAddToast } = useCartDrawerCtx();

  const canAdd = canAddMore(product.id, 1);
  const study = getProductStudy(product.id);
  const saved = isSaved(product.id);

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
            showPackStatus
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <span className="product-card__scrim" aria-hidden="true" />
        </Link>

        {/* Subtle Wishlist Heart Control with spring micro-feedback */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.88 }}
          animate={saved ? { scale: [1, 1.2, 1] } : { scale: 1 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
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
          className="absolute right-3.5 top-3.5 z-[4] inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F4]/92 text-[#242126] shadow-sm backdrop-blur-sm transition-transform hover:scale-110"
        >
          <Heart
            size={14}
            strokeWidth={1.6}
            fill={saved ? '#A83978' : 'none'}
            className={saved ? 'text-[#A83978]' : ''}
            aria-hidden="true"
          />
        </motion.button>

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
            {product.format.conflict ? ' (unconfirmed)' : ''}
          </p>
        </div>

        <div className="product-card__buy">
          <span className="product-card__price">
            {formatPriceMinor(product.price.amountMinor)} <small>demo</small>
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
            <span className="ml-1.5">{added ? 'Added' : 'Add to Bag'}</span>
          </Button>
        </div>
        <span className="sr-only" role="status">
          {added ? `${product.displayName} added to the shopping bag.` : ''}
        </span>
      </div>
    </article>
  );
}
