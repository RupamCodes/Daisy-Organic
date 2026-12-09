'use client';

import Image from 'next/image';
import Link from 'next/link';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Heart, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlist } from '@/domains/commerce/wishlist-provider';
import { useCart } from '@/domains/commerce/provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductByID } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { BotanicalStem } from '@/components/ui/botanical-ornament';
import { formatPriceMinor } from '@/lib/utils';

export function WishlistDrawer() {
  const { items, count, isDrawerOpen, closeWishlist, removeWishlist, clearWishlist } = useWishlist();
  const { addToCart, canAddMore } = useCart();
  const { showAddToast, openCart } = useCartDrawerCtx();

  return (
    <DialogPrimitive.Root open={isDrawerOpen} onOpenChange={(open) => !open && closeWishlist()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="drawer-overlay is-open" />
        <DialogPrimitive.Content
          className="cart-drawer is-open"
          aria-describedby={undefined}
          aria-label="Saved wishlist"
        >
          <div className="cart-drawer__head">
            <div className="flex items-center gap-2">
              <DialogPrimitive.Title className="cart-drawer__title">
                Your Wishlist
              </DialogPrimitive.Title>
              <span className="font-ui text-[0.6875rem] uppercase tracking-[0.14em] text-[#5E5661]">
                ({count})
              </span>
            </div>
            <DialogPrimitive.Close
              className="icon-button"
              aria-label="Close wishlist drawer"
              style={{ color: 'var(--text-primary)' }}
            >
              <X size={18} aria-hidden="true" />
            </DialogPrimitive.Close>
          </div>

          <div className="cart-drawer__body">
            {items.length === 0 ? (
              <div className="cart-drawer__empty">
                <div className="flex items-center gap-3 text-[#A83978]">
                  <Heart size={24} strokeWidth={1.3} aria-hidden="true" />
                  <BotanicalStem className="h-14 w-10 opacity-45 text-[#59376B]" />
                </div>
                <h3>Nothing saved yet</h3>
                <p>
                  Select the heart icon on any product card or detail page to curate your personal everyday care list.
                </p>
                <Link
                  className="button button--primary button--small"
                  href="/shop"
                  onClick={closeWishlist}
                >
                  Shop the Collection
                </Link>
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {items.map((id) => {
                  const product = getProductByID(id);
                  if (!product) return null;
                  const media = getProductMedia(product.id);
                  const canAdd = canAddMore(product.id, 1);

                  return (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 24 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="line-item border-b border-[rgba(36,33,38,0.12)] py-4"
                    >
                      <Link
                        href={`/product/${product.slug}`}
                        className="line-item__thumb relative overflow-hidden"
                        onClick={closeWishlist}
                      >
                        <Image
                          src={media.thumb}
                          alt={media.alt}
                          fill
                          sizes="72px"
                          className="object-cover"
                        />
                      </Link>

                      <div className="line-item__body">
                        <span className="line-item__name">
                          <Link
                            href={`/product/${product.slug}`}
                            onClick={closeWishlist}
                            style={{ color: 'inherit', textDecoration: 'none' }}
                          >
                            {product.displayName}
                          </Link>
                        </span>
                        <span className="line-item__meta">
                          {product.packSize.value} {product.packSize.unit} · {product.format.listed}
                          {product.format.conflict ? ' (conflict noted)' : ''}
                        </span>
                        <span className="line-item__price">
                          {formatPriceMinor(product.price.amountMinor)}{' '}
                          <span className="font-normal opacity-60">demo</span>
                        </span>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            className="button button--primary button--small !min-h-[2.1rem] !px-3 !text-[0.625rem]"
                            disabled={!canAdd}
                            onClick={() => {
                              if (!canAdd) return;
                              addToCart(product.id, 1);
                              showAddToast(`${product.displayName} added to bag`);
                              closeWishlist();
                              openCart();
                            }}
                          >
                            <ShoppingBag size={12} aria-hidden="true" />
                            <span>Add to Bag</span>
                          </button>
                          <Link
                            href={`/product/${product.slug}`}
                            className="text-link !text-[0.65rem]"
                            onClick={closeWishlist}
                          >
                            Details <ArrowRight size={11} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>

                      <div className="line-item__actions">
                        <button
                          type="button"
                          className="line-item__remove"
                          onClick={() => removeWishlist(product.id)}
                          aria-label={`Remove ${product.displayName} from wishlist`}
                        >
                          <Trash2 size={12} className="inline mr-1" aria-hidden="true" />
                          Remove
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            )}
          </div>

          {items.length > 0 && (
            <div className="cart-drawer__foot">
              <div className="flex items-center justify-between gap-4">
                <span className="font-ui text-[0.6875rem] uppercase tracking-[0.12em] text-[#5E5661]">
                  Stored locally · zero tracking
                </span>
                <button
                  type="button"
                  className="text-link !text-[0.6875rem]"
                  onClick={clearWishlist}
                >
                  Clear wishlist
                </button>
              </div>
              <Link
                href="/shop"
                className="button button--outline w-full justify-center"
                onClick={closeWishlist}
              >
                Continue Exploring Collection
              </Link>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
