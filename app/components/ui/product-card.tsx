'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import type { Product } from '@/domains/products/types';
import { useCart } from '@/domains/commerce/provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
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

  const handleAddToCart = () => {
    addToCart(product.id, 1);
    setAdded(true);
    showAddToast(`${product.displayName} added to bag`);
  };

  return (
    <article className="product-card group" data-product-card={product.id}>
      <div className="product-card__visual">
        <Link href={`/product/${product.slug}`} className="product-card__image-link" tabIndex={-1} aria-hidden="true">
          <Image
            src={product.images[0].url}
            alt={product.images[0].alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-103"
            style={{ transform: 'scale(1)' }}
          />
        </Link>
        {showQuickView && (
          <ProductQuickView
            product={product}
            className="button button--outline button--small product-card__quick"
          />
        )}
      </div>

      <div className="product-card__info">
        <Link href={`/product/${product.slug}`} className="product-card__name">
          {product.displayName}
        </Link>
        <p className="product-card__pack">{product.packSize.value} {product.packSize.unit} · {product.format.listed}</p>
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
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="ml-2">{added ? 'Added' : 'Add'}</span>
          </Button>
        </div>
        <span className="sr-only" role="status">{added ? `${product.displayName} added to the demonstration bag.` : ''}</span>
      </div>
    </article>
  );
}
