'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Check } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import type { Product } from '@/domains/products/types';
import { useCart } from '@/domains/commerce/provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductStudy } from '@/domains/products/presentation';
import { Button } from './button';
import { ProductQuickView } from './product-quick-view';

interface ProductCardProps {
  product: Product;
  showQuickView?: boolean;
}

export function ProductCard({ product, showQuickView = true }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const { addToCart, canAddMore } = useCart();
  const { showAddToast } = useCartDrawerCtx();
  const canAdd = canAddMore(product.id, 1);
  const study = getProductStudy(product.id);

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
        <Link href={`/product/${product.slug}`} className="product-card__image-link" aria-label={`Inspect ${product.displayName}`}>
          <Image
            src={product.images[0].url}
            alt={product.images[0].alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="product-card__scrim" aria-hidden="true" />
        </Link>

        <div className="product-card__top-meta">
          <span className="product-card__id">{product.id}</span>
          <span className="product-card__badge">Concept study</span>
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
            {product.format.conflict ? ' (conflict noted)' : ''}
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
          {added ? `${product.displayName} added to the demonstration bag.` : ''}
        </span>
      </div>
    </article>
  );
}
