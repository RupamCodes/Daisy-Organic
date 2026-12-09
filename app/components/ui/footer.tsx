import Link from 'next/link';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <p className="site-footer__statement">A contemporary botanical study, made for the ordinary ritual.</p>
        <nav className="site-footer__nav" aria-label="Footer">
          <div className="footer-col">
            <span className="label">Collection</span>
            <Link href="/shop">All studies</Link>
            <Link href="/product/daisy-organic-anti-pimple-cream">P001 · Anti Pimple Cream</Link>
            <Link href="/product/daisy-organic-anti-acne-cream">P003 · Anti Acne</Link>
            <Link href="/product/daisy-organic-hair-fall-resistance-shampoo">P005 · Hair</Link>
          </div>
          <div className="footer-col">
            <span className="label">House</span>
            <Link href="/#practice">Our practice</Link>
            <Link href="/#provenance">Provenance</Link>
            <Link href="/#wholesale">Wholesale</Link>
            <Link href="/cart">Demonstration bag</Link>
          </div>
          <div className="footer-col">
            <span className="label">Concept only</span>
            <p>No contact channel is active. No orders, payments or customer information are collected.</p>
            <Link href="/cart">Demonstration bag</Link>
            <Link href="/shop">Collection composition</Link>
          </div>
        </nav>
      </div>
      <div className="site-footer__wordmark" aria-hidden="true"><span>DAISY</span></div>
      <div className="site-footer__legal">
        <p>
          Independent, unofficial concept study. Not affiliated with or authorized by Rupnagar Organics or Daisy
          Organic. The DAISY name and any related marks belong to their respective owners. Product information is
          unverified; imagery is pending authorization. No products are offered for sale and no genuine order or
          payment can be placed.
        </p>
        <div className="legal-meta">
          <span>Concept direction · D02 restoration · 2026</span>
          <span>Five researched records · one everyday practice</span>
        </div>
      </div>
    </footer>
  );
}
