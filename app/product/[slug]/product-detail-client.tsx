'use client';

import { useState, useEffect } from 'react';
import { Product } from '@/domains/products/types';
import { Button } from '@/components/ui/button';
import { QuantityControl } from '@/components/ui/quantity-control';
import { Accordion } from '@/components/ui/accordion';
import { Tabs } from '@/components/ui/tabs';
import { useCart } from '@/domains/commerce/provider';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { formatPriceMinor } from '@/lib/utils';

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addToCart, canAddMore, itemCount } = useCart();
  const [quantity, setQuantity] = useState(1);

  const productAccentColor = {
    P001: 'border-petal-magenta',
    P002: 'border-rose',
    P003: 'border-mineral-cyan',
    P004: 'border-deep-orchid',
    P005: 'border-deep-sage',
  } as const;

  const accentColor = productAccentColor[product.id as keyof typeof productAccentColor] || 'border-deep-orchid';

  const handleAddToCart = () => {
    if (canAddMore(product.id, quantity)) {
      addToCart(product.id, quantity);
      setQuantity(1);
    }
  };

  const tabs = [
    {
      id: 'description',
      label: 'Description',
      content: (
        <div className="prose prose-slate max-w-none">
          <p className="text-secondary leading-relaxed">
            {product.listingTitle}
          </p>
        </div>
      ),
    },
    {
      id: 'ingredients',
      label: 'Ingredients',
      content: (
        <div className="prose prose-slate max-w-none">
          <ul className="list-disc list-inside space-y-2">
            {product.ingredients.sellerReported.map((ingredient, index) => (
              <li key={index} className="text-secondary">
                {ingredient}
              </li>
            ))}
            {product.ingredients.fullInci ? (
              <li className="text-secondary font-medium">Full INCI: {product.ingredients.fullInci}</li>
            ) : (
              <li className="text-secondary font-medium text-warning">Full INCI not available</li>
            )}
          </ul>
        </div>
      ),
    },
    {
      id: 'directions',
      label: 'Directions',
      content: (
        <div className="prose prose-slate max-w-none">
          {product.directions ? (
            <p className="text-secondary leading-relaxed">{product.directions}</p>
          ) : (
            <p className="text-secondary font-medium text-warning">Directions not available</p>
          )}
        </div>
      ),
    },
    {
      id: 'concerns',
      label: 'Concerns',
      content: (
        <div className="flex flex-wrap gap-2">
          {product.concernTags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-ui bg-sage-wash text-deep-orchid rounded-none"
            >
              {tag}
            </span>
          ))}
        </div>
      ),
    },
  ];

  const accordionItems = [
    {
      id: 'packaging',
      title: 'Packaging Information',
      content: (
        <div className="prose prose-slate max-w-none">
          <p className="text-secondary">
            Pack size: {product.packSize.value} {product.packSize.unit}
          </p>
          {product.packagingAppearance.description && (
            <p className="text-secondary mt-2">
              Appearance: {product.packagingAppearance.description}
            </p>
          )}
        </div>
      ),
    },
    {
      id: 'sourcing',
      title: 'Sourcing & Verification',
      content: (
        <div className="prose prose-slate max-w-none">
          <p className="text-secondary">
            Source: {product.provenance.sourceId} ({product.provenance.sourceType})
          </p>
          <p className="text-secondary mt-1">
            Research date: {product.researchDate}
          </p>
          <p className="text-secondary mt-1">
            Verification status: {product.verification.ingredients}
          </p>
        </div>
      ),
    },
    {
      id: 'claims',
      title: 'Product Claims',
      content: (
        <ul className="list-disc list-inside space-y-2">
          {product.claims.map((claim, index) => (
            <li key={index} className="text-secondary">
              {claim.text} {claim.verified ? '(Verified)' : '(Unverified)'}
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'disclaimer',
      title: 'Important Disclaimer',
      content: (
        <div className="prose prose-slate max-w-none">
          <p className="text-secondary">
            This is an unofficial private demonstration. Product information is sourced from third-party marketplace
            listings and has not been independently verified. Prices shown are synthetic demonstration prices, not
            consumer MRP. No real products or payments are involved.
          </p>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav className="mb-6" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <a href="/" className="text-secondary hover:text-deep-orchid transition-colors">
                Home
              </a>
            </li>
            <li className="text-secondary">/</li>
            <li>
              <a href="/shop" className="text-secondary hover:text-deep-orchid transition-colors">
                Shop
              </a>
            </li>
            <li className="text-secondary">/</li>
            <li className="text-editorial-ink font-medium" aria-current="page">
              {product.displayName}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Gallery */}
          <div className="relative">
            <div className={`aspect-[4/5] w-full overflow-hidden border-2 ${accentColor} relative`}>
              {product.images[0]?.url && product.images[0].rightsStatus !== 'placeholder' ? (
                <Image
                  src={product.images[0].url}
                  alt={product.images[0].alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-deep-orchid font-display font-light text-2xl">
                    {product.displayName}
                  </span>
                </div>
              )}
            </div>

            {/* Disclosure badge */}
            <div className="absolute bottom-4 right-4 bg-editorial-ink/95 text-porcelain text-xs px-3 py-1">
              Unofficial Demo
            </div>
          </div>

          {/* Product Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Category */}
              <p className="text-petal-magenta text-sm font-ui uppercase tracking-wider mb-2">
                {product.category.replace('-', ' ').toUpperCase()}
              </p>

              {/* Product Name */}
              <h1 className="font-display font-light text-deep-orchid text-display-3 mb-4">
                {product.displayName}
              </h1>

              {/* Pack Size */}
              <p className="text-secondary text-body mb-4">
                {product.packSize.value} {product.packSize.unit}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-deep-orchid font-ui font-medium text-2xl">
                  {formatPriceMinor(product.price.amountMinor)}
                </span>
                <p className="text-secondary text-sm mt-1">
                  Synthetic demonstration price
                </p>
              </div>

              {/* Add to Cart */}
              <div className="mb-8">
                <QuantityControl
                  value={quantity}
                  min={1}
                  max={100}
                  onValueChange={setQuantity}
                  className="mb-4"
                />
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={handleAddToCart}
                  disabled={!canAddMore(product.id, quantity)}
                >
                  {itemCount > 0 ? 'Add to Bag' : 'Add to Bag'}
                </Button>
              </div>

              {/* Disclaimer */}
              <p className="text-secondary text-xs mb-6">
                This is an unofficial private demonstration. Information sourced from marketplace listings and not
                independently verified.
              </p>

              {/* Product Tabs */}
              <Tabs tabs={tabs} />
            </motion.div>

            {/* Accordions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8"
            >
              <Accordion items={accordionItems} />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}