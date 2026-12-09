'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, FormEvent, type CSSProperties } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, Check } from 'lucide-react';
import { useCart } from '@/domains/commerce/provider';
import { getAllProducts } from '@/domains/products/adapter';
import { getProductMedia } from '@/domains/products/media';
import { getProductStudy } from '@/domains/products/presentation';
import { Reveal } from '@/components/animation/reveal';
import { formatPriceMinor } from '@/lib/utils';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotalMinor, clearCart, itemCount } = useCart();
  const products = getAllProducts();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postal, setPostal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitted(true);
    const orderId = `DEMO-${Date.now().toString(36).toUpperCase()}`;
    clearCart();
    router.push(`/confirmation?order=${orderId}`);
  };

  if (items.length === 0 && !submitted) {
    return (
      <div className="checkout">
        <div className="container">
          <div className="empty-state" style={{ gridTemplateColumns: '1fr' }}>
            <h2>Your bag is empty</h2>
            <p>Add products before proceeding to demo checkout.</p>
            <Link className="button button--primary" href="/shop">Shop the collection</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="container">
        <Reveal>
          <div className="demo-banner" role="note" aria-live="polite">
            <AlertTriangle aria-hidden="true" />
            <div>
              <strong>Demonstration only.</strong> No genuine payment, order, or customer data is collected.
              This is a simulated flow for creative evaluation. No external service is contacted.
            </div>
          </div>
        </Reveal>

        <div className="progress-steps" aria-label="Checkout progress">
          <div className="progress-step is-done"><span className="progress-step__num"><Check size={11} /></span>Bag</div>
          <div className="progress-line" aria-hidden="true" />
          <div className="progress-step is-current"><span className="progress-step__num">2</span><span>Details</span></div>
          <div className="progress-line" aria-hidden="true" />
          <div className="progress-step"><span className="progress-step__num">3</span><span>Confirm</span></div>
        </div>

        <div className="checkout__grid">
          <Reveal delay={0.05}>
            <form className="checkout-form" onSubmit={handleSubmit}>
              <div className="checkout-section">
                <div className="checkout-section__head">
                  <h2>Shipping details</h2>
                  <span>Simulated only</span>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="first-name">First name</label>
                    <input id="first-name" className="input" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="Rupam" autoComplete="given-name" />
                  </div>
                  <div className="field">
                    <label htmlFor="last-name">Last name</label>
                    <input id="last-name" className="input" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Dolui" autoComplete="family-name" />
                  </div>
                  <div className="field field--full">
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" />
                  </div>
                </div>
              </div>

              <div className="checkout-section">
                <div className="checkout-section__head">
                  <h2>Address</h2>
                  <span>Not recorded</span>
                </div>
                <div className="form-grid">
                  <div className="field field--full">
                    <label htmlFor="address">Street address</label>
                    <input id="address" className="input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="123 Botanical Lane" autoComplete="street-address" />
                  </div>
                  <div className="field">
                    <label htmlFor="city">City</label>
                    <input id="city" className="input" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Kolkata" autoComplete="address-level2" />
                  </div>
                  <div className="field">
                    <label htmlFor="postal">Postal code</label>
                    <input id="postal" className="input" value={postal} onChange={(e) => setPostal(e.target.value)} placeholder="700001" autoComplete="postal-code" />
                  </div>
                </div>
              </div>

              <div className="checkout-section">
                <div className="checkout-section__head">
                  <h2>Payment</h2>
                  <span>Simulated</span>
                </div>
                <div className="payment-panel">
                  <span className="label">Simulated payment</span>
                  <p>
                    In a real engagement this would call a payment processor. No SDK, no credentials, no
                    external API call. The demo simply confirms the order locally.
                  </p>
                </div>
              </div>

              <div className="checkout-form__actions">
                <button className="button button--primary" type="submit">
                  Confirm demo order
                </button>
                <Link className="button button--outline" href="/cart">
                  Return to bag
                </Link>
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="checkout-summary">
              <h2>Order summary</h2>
              <div className="checkout-summary__lines">
                {items.map((item) => {
                  const product = products[item.productId as keyof typeof products];
                  if (!product) return null;
                  const study = getProductStudy(product.id);
                  const media = getProductMedia(product.id);
                  return (
                    <div key={item.productId} className="checkout-summary__line" style={{ '--item-accent': study.accentHex, '--item-soft': study.softHex } as CSSProperties}>
                      <div className="checkout-summary__thumb relative overflow-hidden">
                        <Image
                          src={media.thumb}
                          alt={media.alt}
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                        <span className="absolute bottom-0.5 right-0.5 h-5 w-4 bg-[#FAF8F4]/92 p-[1px]">
                          <Image src={media.cutout} alt="" fill sizes="18px" className="object-contain" />
                        </span>
                      </div>
                      <div>
                        <span className="checkout-summary__name">{product.displayName}</span>
                        <span className="checkout-summary__meta">×{item.quantity} · {product.packSize.value} {product.packSize.unit}</span>
                      </div>
                      <span className="checkout-summary__price">{formatPriceMinor(product.price.amountMinor * item.quantity)}</span>
                    </div>
                  );
                })}
              </div>
              <div className="summary-row">
                <span>Items</span>
                <strong>{itemCount}</strong>
              </div>
              <div className="summary-total">
                <span>Total (demo)</span>
                <strong>{formatPriceMinor(subtotalMinor)}</strong>
              </div>
              <p className="cart-summary__note">
                Synthetic demonstration values. No genuine order, payment, or customer data is transmitted.
              </p>
            </aside>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
