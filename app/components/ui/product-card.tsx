import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/domains/products/types';
import { CartItem } from '@/domains/commerce/types';
import { useCart } from '@/domains/commerce/provider';
import { Button } from './button';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  showQuickView?: boolean;
  animationProps?: object;
}

export function ProductCard({ product, showQuickView = true, animationProps }: ProductCardProps) {
  const { addToCart, canAddMore } = useCart();

  const handleAddToCart = () => {
    addToCart(product.id, 1);
  };

  const productAccentColor = {
    P001: 'bg-petal-magenta',
    P002: 'bg-rose',
    P003: 'bg-mineral-cyan',
    P004: 'bg-deep-orchid',
    P005: 'bg-deep-sage',
  } as const;

  const accentColor = productAccentColor[product.id as keyof typeof productAccentColor] || 'bg-deep-orchid';

  return (
    <motion.div
      className="group relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="bg-porcelain border border-border-subtle rounded-none shadow-sm hover:shadow-md transition-shadow">
        <Link href={`/product/${product.slug}`} className="block">
          <div className="aspect-[4/5] w-full overflow-hidden relative">
            {product.images[0]?.url ? (
              <Image
                src={product.images[0].url}
                alt={product.images[0].alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform group-hover:scale-105"
                priority={false}
              />
            ) : (
              <div
                className={`${accentColor} flex items-center justify-center h-full w-full`}
                style={{ backgroundColor: product.images[0]?.rightsStatus === 'placeholder' ? 'var(--color-petal-magenta)' : undefined }}
              >
                <span className="text-porcelain font-display font-light text-lg">{product.displayName}</span>
              </div>
            )}
          </div>

          <div className="p-4">
            <h3 className="font-display font-light text-deep-orchid text-base sm:text-lg leading-tight mb-1 group-hover:text-petal-magenta transition-colors">
              {product.displayName}
            </h3>

            <p className="text-secondary text-xs font-ui mb-2">{product.packSize.value} {product.packSize.unit}</p>

            <div className="flex items-center justify-between">
              <span className="text-editorial-ink font-ui font-medium text-sm">
                ₹{(product.price.amountMinor / 100).toFixed(2)}
              </span>
              <Button
                variant="primary"
                size="sm"
                onClick={handleAddToCart}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label={`Add ${product.displayName} to bag`}
              >
                <ShoppingBag className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Link>

        {/* Quick View Button */}
        {showQuickView && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="outline"
              size="sm"
              className="bg-porcelain/95 backdrop-blur-sm"
              aria-label={`Quick view ${product.displayName}`}
            >
              Quick View
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}