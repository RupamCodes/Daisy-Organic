'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useCart } from '@/domains/commerce/provider';
import type { Product } from '@/domains/products/types';

interface ProductQuickViewProps {
  product: Product;
  className?: string;
  label?: string;
}

export function ProductQuickView({ product, className = '', label = 'Quick view' }: ProductQuickViewProps) {
  const [open, setOpen] = useState(false);
  const { addToCart, canAddMore } = useCart();
  const canAdd = canAddMore(product.id, 1);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className={className}
          aria-label={`Quick view ${product.displayName}`}
        >
          {label}
        </button>
      </DialogTrigger>
      <DialogContent
        title={product.displayName}
        description={`${product.packSize.value} ${product.packSize.unit} · ${product.format.listed}`}
        footer={
          <>
            <Link className="button button--outline button--small" href={`/product/${product.slug}`} onClick={() => setOpen(false)}>
              View the study
            </Link>
            <Button
              size="sm"
              disabled={!canAdd}
              onClick={() => addToCart(product.id, 1)}
            >
              <ShoppingBag className="mr-2 h-4 w-4" aria-hidden="true" />
              {canAdd ? 'Add to demonstration bag' : 'Bag limit reached'}
            </Button>
          </>
        }
      >
        <div className="quick-view-details">
          <div className="quick-view-price">
            <strong>₹{(product.price.amountMinor / 100).toFixed(2)}</strong>
            <span>Synthetic demonstration value · not consumer MRP</span>
          </div>
          <div className="detail-tags">
            {product.concernTags.slice(0, 4).map((concern) => (
              <span className="tag tag--accent" key={concern}>{concern}</span>
            ))}
          </div>
          <p>
            Seller-listed research record. Ingredients, directions, certification, availability and current packaging
            remain unverified. No genuine order or payment can be placed.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
