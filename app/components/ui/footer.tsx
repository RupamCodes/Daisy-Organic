import Link from 'next/link';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <p className="site-footer__statement">
          The art of everyday care, in full bloom.
        </p>
        <nav className="site-footer__nav" aria-label="Footer">
          <div className="footer-col">
            <span className="label">Collection</span>
            <Link href="/shop">All products</Link>
            <Link href="/shop?category=face-treatment">Face care</Link>
            <Link href="/shop?category=hair-care">Hair care</Link>
          </div>
          <div className="footer-col">
            <span className="label">The house</span>
            <Link href="/#practice">Our approach</Link>
            <Link href="/#provenance">Provenance</Link>
            <Link href="/#wholesale">Wholesale</Link>
          </div>
          <div className="footer-col">
            <span className="label">Demonstration</span>
            <Link href="/cart">Shopping bag</Link>
            <Link href="/checkout">Demo checkout</Link>
            <p>
              No contact channel is active. No orders, payments or customer information are collected.
            </p>
          </div>
        </nav>
      </div>

      <div className="site-footer__wordmark" aria-hidden="true">
        <span>DAISY</span>
      </div>

      <div className="site-footer__legal">
        <p>
          Independent, unofficial concept study. Not affiliated with or authorized by Rupnagar Organics
          or Daisy Organic. The DAISY name and any related marks belong to their respective owners.
          Product information is unverified; imagery is pending authorization. No products are offered
          for sale and no genuine order or payment can be placed.
        </p>
        <div className="legal-meta">
          <span>Concept direction · 2026</span>
          <span>Five formulations · one everyday practice</span>
        </div>
      </div>
    </footer>
  );
}
