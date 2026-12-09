'use client';

import Image from 'next/image';
import Link from 'next/link';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { GitCompare, ShoppingBag, Trash2, X, AlertCircle, ArrowRight } from 'lucide-react';
import { useCompare } from '@/domains/commerce/compare-provider';
import { useCart } from '@/domains/commerce/provider';
import { useCartDrawerCtx } from '@/components/providers/cart-drawer-context';
import { getProductByID } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { formatPriceMinor } from '@/lib/utils';

export function CompareDrawer() {
  const { compareIds, isDrawerOpen, openCompare, closeCompare, removeCompare, clearCompare } = useCompare();
  const { addToCart, canAddMore } = useCart();
  const { showAddToast } = useCartDrawerCtx();

  const products = compareIds
    .map((id) => getProductByID(id))
    .filter((p): p is NonNullable<ReturnType<typeof getProductByID>> => Boolean(p));

  return (
    <>
      {/* Subtle bottom-right dock bar when products are queued for comparison */}
      {products.length > 0 && !isDrawerOpen && (
        <aside
          className="fixed bottom-4 right-4 z-[35] flex max-w-[92vw] items-center gap-3 border border-[rgba(36,33,38,0.28)] bg-[#FAF8F4]/96 px-3.5 py-2.5 shadow-[0_18px_42px_rgba(36,33,38,0.18)] backdrop-blur-md"
          aria-label="Product comparison queue"
        >
          <div className="flex items-center -space-x-1.5">
            {products.map((p) => {
              const m = getProductMedia(p.id);
              return (
                <span
                  key={p.id}
                  className="relative h-9 w-7 overflow-hidden border border-[rgba(36,33,38,0.24)] bg-[#F1EAE1]"
                  title={p.displayName}
                >
                  <Image src={m.thumb} alt={p.displayName} fill sizes="32px" className="object-cover" />
                </span>
              );
            })}
          </div>
          <div className="text-left">
            <span className="block font-ui text-[0.625rem] font-bold uppercase tracking-[0.13em] text-[#59376B]">
              Compare ({products.length}/3)
            </span>
            <span className="hidden sm:block font-ui text-[0.6875rem] text-[#5E5661]">
              Side-by-side verified specification check
            </span>
          </div>
          <button
            type="button"
            className="button button--primary button--small !min-h-[2.1rem] !px-3 !text-[0.625rem]"
            onClick={openCompare}
          >
            <GitCompare size={13} aria-hidden="true" />
            <span>Compare</span>
          </button>
          <button
            type="button"
            className="icon-button !h-8 !w-8 !text-[#5E5661]"
            onClick={clearCompare}
            aria-label="Clear comparison list"
            title="Clear comparison"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </aside>
      )}

      <DialogPrimitive.Root open={isDrawerOpen} onOpenChange={(open) => !open && closeCompare()}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="dialog-overlay" />
          <DialogPrimitive.Content
            className="dialog-content !w-[min(95vw,66rem)] !max-h-[88vh]"
            aria-describedby={undefined}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[rgba(36,33,38,0.16)] bg-[#F1EAE1] px-5 py-4 md:px-7">
              <div>
                <p className="eyebrow !mb-1 text-[#59376B]">Verified specification comparison</p>
                <DialogPrimitive.Title className="font-display text-2xl font-light leading-none text-[#242126]">
                  Compare Formulations ({products.length} of 3)
                </DialogPrimitive.Title>
                <p className="mt-1.5 text-xs text-[#5E5661]">
                  Only seller-listed records and unresolved ambiguities are compared. Clinical efficacy and full INCI remain unconfirmed.
                </p>
              </div>
              <div className="flex items-center gap-2">
                {products.length > 0 && (
                  <button type="button" className="text-link !text-xs" onClick={clearCompare}>
                    Clear all
                  </button>
                )}
                <DialogPrimitive.Close
                  className="icon-button !text-[#242126]"
                  aria-label="Close product comparison"
                >
                  <X size={18} aria-hidden="true" />
                </DialogPrimitive.Close>
              </div>
            </div>

            <div className="overflow-x-auto p-5 md:p-7">
              {products.length === 0 ? (
                <div className="grid place-items-center gap-3 py-12 text-center">
                  <GitCompare size={28} strokeWidth={1.3} className="text-[#59376B]" aria-hidden="true" />
                  <h3 className="font-display text-2xl text-[#242126]">Select up to 3 products to compare</h3>
                  <p className="max-w-[42ch] text-sm text-[#5E5661]">
                    Click Compare on any product card or product detail page to examine format, pack size, and confirmation gaps side by side.
                  </p>
                  <Link href="/shop" className="button button--primary button--small" onClick={closeCompare}>
                    Browse Shop
                  </Link>
                </div>
              ) : (
                <table className="w-full min-w-[36rem] border-collapse text-left font-ui text-xs text-[#242126]">
                  <thead>
                    <tr className="border-b border-[rgba(36,33,38,0.16)] align-top">
                      <th className="w-40 py-3 pr-4 font-semibold uppercase tracking-[0.12em] text-[#5E5661]">
                        Specification
                      </th>
                      {products.map((product) => {
                        const media = getProductMedia(product.id);
                        return (
                          <th key={product.id} className="min-w-[12rem] px-3 pb-4 pt-1 align-top font-normal">
                            <div className="flex items-center justify-between gap-2 pb-2">
                              <span
                                className="px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#FAF8F4]"
                                style={{ backgroundColor: media.accentHex }}
                              >
                                {product.id}
                              </span>
                              <button
                                type="button"
                                className="inline-flex items-center gap-1 text-[0.625rem] uppercase tracking-[0.1em] text-[#5E5661] hover:text-[#9B2C2C]"
                                onClick={() => removeCompare(product.id)}
                                aria-label={`Remove ${product.displayName} from comparison`}
                              >
                                <Trash2 size={12} aria-hidden="true" /> Remove
                              </button>
                            </div>
                            <Link
                              href={`/product/${product.slug}`}
                              onClick={closeCompare}
                              className="group block"
                            >
                              <div className="relative mb-2.5 aspect-[4/3] w-full overflow-hidden border border-[rgba(36,33,38,0.14)] bg-[#F1EAE1]">
                                <Image
                                  src={media.primary}
                                  alt={media.alt}
                                  fill
                                  sizes="220px"
                                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <span className="absolute bottom-1.5 right-1.5 h-10 w-8 border border-[rgba(36,33,38,0.14)] bg-[#FAF8F4]/90 p-0.5">
                                  <Image
                                    src={media.cutout}
                                    alt=""
                                    fill
                                    sizes="36px"
                                    className="object-contain"
                                  />
                                </span>
                              </div>
                              <span className="block font-display text-lg font-medium leading-tight text-[#242126] group-hover:text-[#59376B]">
                                {product.displayName}
                              </span>
                            </Link>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[rgba(36,33,38,0.12)]">
                    <tr>
                      <th className="py-3 pr-4 font-semibold uppercase tracking-[0.1em] text-[#5E5661]">Collection</th>
                      {products.map((p) => (
                        <td key={p.id} className="px-3 py-3 font-medium">
                          {p.category === 'face-treatment' ? 'Face Care' : 'Hair Care'}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 font-semibold uppercase tracking-[0.1em] text-[#5E5661]">Format &amp; Status</th>
                      {products.map((p) => (
                        <td key={p.id} className="px-3 py-3">
                          <span className="font-semibold">{p.format.listed}</span>
                          {p.format.conflict && (
                            <span className="mt-1 flex items-center gap-1 text-[0.6875rem] text-[#8A5A18]">
                              <AlertCircle size={12} aria-hidden="true" />
                              {p.id === 'P003' ? 'Conflict: Cream vs Gel' : 'Conflict: Shampoo vs Oil'}
                            </span>
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 font-semibold uppercase tracking-[0.1em] text-[#5E5661]">Pack Size</th>
                      {products.map((p) => (
                        <td key={p.id} className="px-3 py-3">
                          {p.packSize.value} {p.packSize.unit}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 font-semibold uppercase tracking-[0.1em] text-[#5E5661]">Demo Price</th>
                      {products.map((p) => (
                        <td key={p.id} className="px-3 py-3">
                          <strong className="font-display text-lg font-normal">
                            {formatPriceMinor(p.price.amountMinor)}
                          </strong>
                          <span className="block text-[0.625rem] uppercase tracking-[0.08em] text-[#5E5661]">
                            Synthetic demo value
                          </span>
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 font-semibold uppercase tracking-[0.1em] text-[#5E5661]">Ingredients / INCI</th>
                      {products.map((p) => (
                        <td key={p.id} className="px-3 py-3 text-[#5E5661]">
                          {p.ingredients.sellerReported.length > 0 ? (
                            <>
                              <span className="block text-[#242126]">
                                Seller note: {p.ingredients.sellerReported.slice(0, 3).join(', ')}
                              </span>
                              <span className="mt-0.5 block text-[0.625rem] text-[#8A5A18]">
                                Full INCI unconfirmed
                              </span>
                            </>
                          ) : (
                            <span className="text-[#8A5A18]">Unlisted / Full INCI pending</span>
                          )}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 font-semibold uppercase tracking-[0.1em] text-[#5E5661]">Photography Status</th>
                      {products.map((p) => (
                        <td key={p.id} className="px-3 py-3 text-[#8A5A18]">
                          Authentic packshot pending owner authorization
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th className="py-3 pr-4 font-semibold uppercase tracking-[0.1em] text-[#5E5661]">Actions</th>
                      {products.map((p) => {
                        const canAdd = canAddMore(p.id, 1);
                        return (
                          <td key={p.id} className="px-3 py-3">
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                className="button button--primary button--small !min-h-[2.1rem] !px-3 !text-[0.625rem]"
                                disabled={!canAdd}
                                onClick={() => {
                                  if (!canAdd) return;
                                  addToCart(p.id, 1);
                                  showAddToast(`${p.displayName} added to bag`);
                                }}
                              >
                                <ShoppingBag size={12} aria-hidden="true" />
                                <span>Add to Bag</span>
                              </button>
                              <Link
                                href={`/product/${p.slug}`}
                                className="text-link !text-[0.6875rem]"
                                onClick={closeCompare}
                              >
                                Details <ArrowRight size={11} aria-hidden="true" />
                              </Link>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              )}
            </div>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  );
}
