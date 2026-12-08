'use client';

import { useCart } from '@/domains/commerce/provider';
import { getAllProducts } from '@/domains/products/adapter';
import { Button } from '@/components/ui/button';
import { QuantityControl } from '@/components/ui/quantity-control';
import { formatPriceMinor } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Trash2, ArrowLeft, ShoppingBag, Plus, Minus } from 'lucide-react';

export default function CartPage() {
  const { items, subtotalMinor, updateQuantity, removeFromCart, clearCart } = useCart();
  const products = getAllProducts();

  if (items.length === 0) {
    return (
      <section className="min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-sage-wash">
              <ShoppingBag className="h-8 w-8 text-deep-orchid" />
            </div>
            <h1 className="font-display font-light text-deep-orchid text-display-3 mb-4">
              Your bag is quiet
            </h1>
            <p className="text-secondary text-body-large mb-8 max-w-md mx-auto">
              No products added yet. Start exploring our collection.
            </p>
            <Link href="/shop">
              <Button variant="primary" size="lg">Start Shopping</Button>
            </Link>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-20 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h1 className="font-display font-light text-deep-orchid text-display-3">
              Shopping Bag
            </h1>
            <p className="text-secondary mt-1">{items.length} item{items.length !== 1 ? 's' : ''}</p>
          </div>
          {items.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearCart}>
              Clear Bag
            </Button>
          )}
        </motion.div>

        {/* Cart Items */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          {items.map((item, index) => {
            const product = Object.values(products).find((p) => p.id === item.productId);
            if (!product) return null;

            return (
              <motion.div
                key={item.productId}
                className="flex gap-4 sm:gap-6 p-4 border border-border-subtle bg-porcelain"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 overflow-hidden border-2 border-border-subtle">
                  {product.images[0]?.url && product.images[0].rightsStatus !== 'placeholder' ? (
                    <Image
                      src={product.images[0].url}
                      alt={product.images[0].alt}
                      fill
                      className="object-cover"
                      sizes="128px"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-sage-wash">
                      <span className="text-deep-orchid font-display font-light text-xs">{product.displayName}</span>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h2 className="font-display font-light text-deep-orchid text-lg sm:text-xl mb-1">
                    {product.displayName}
                  </h2>
                  <p className="text-secondary text-sm mb-2">{product.packSize.value} {product.packSize.unit}</p>
                  <p className="text-editorial-ink font-ui font-medium text-base">
                    {formatPriceMinor(product.price.amountMinor)}
                  </p>

                  <div className="flex items-center gap-4 mt-4">
                    <QuantityControl
                      value={item.quantity}
                      min={1}
                      max={100}
                      onValueChange={(qty) => updateQuantity(item.productId, qty)}
                    />
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="flex items-center gap-1 text-secondary hover:text-error transition-colors text-sm font-ui"
                      aria-label={`Remove ${product.displayName} from bag`}
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <p className="text-editorial-ink font-ui font-medium text-lg sm:text-xl">
                    {formatPriceMinor(product.price.amountMinor * item.quantity)}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Cart Summary */}
        <motion.div
          className="mt-8 pt-8 border-t border-border-subtle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className="flex justify-between items-center mb-4">
            <span className="text-editorial-ink font-ui font-medium text-lg">Subtotal</span>
            <span className="text-deep-orchid font-display font-light text-2xl">
              {formatPriceMinor(subtotalMinor)}
            </span>
          </div>

          <p className="text-secondary text-sm mb-6">
            Synthetic demonstration prices. Shipping and taxes calculated at checkout.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/shop">
              <Button variant="secondary" size="lg" className="flex-1">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Continue Shopping
              </Button>
            </Link>
            <Button variant="primary" size="lg" className="flex-1">
              Proceed to Checkout
              <Plus className="h-5 w-5 ml-2" />
            </Button>
          </div>

          <p className="text-secondary text-xs text-center mt-4">
            This is an unofficial private demonstration. No real payments or orders are processed.
          </p>
        </motion.div>
      </div>
    </section>
  );
}