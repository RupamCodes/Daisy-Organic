export function Footer() {
  return (
    <footer className="bg-porcelain border-t border-border-subtle" role="contentinfo">
      <div className="container mx-auto px-4">
        {/* Footer Top Content */}
        <div className="pt-12 pb-8">
          <h3 className="font-display font-light text-deep-orchid text-h3 mb-4">Signature</h3>
          <p className="text-secondary text-sm leading-relaxed mb-6">
            A contemporary botanical study, made for the ordinary ritual.
          </p>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Collection */}
            <div>
              <span className="text-xs text-secondary font-ui mb-3 block">Collection</span>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/shop"
                    className="text-editorial-ink text-sm font-ui hover:text-deep-orchid transition-colors"
                  >
                    All studies
                  </a>
                </li>
                <li>
                  <a
                    href="/product/anti-pimple-cream"
                    className="text-editorial-ink text-sm font-ui hover:text-deep-orchid transition-colors"
                  >
                    P001 · Anti Pimple Cream
                  </a>
                </li>
                <li>
                  <a
                    href="/product/anti-acne-cream"
                    className="text-editorial-ink text-sm font-ui hover:text-deep-orchid transition-colors"
                  >
                    P003 · Anti Acne
                  </a>
                </li>
                <li>
                  <a
                    href="/product/hair-fall-resistance-shampoo"
                    className="text-editorial-ink text-sm font-ui hover:text-deep-orchid transition-colors"
                  >
                    P005 · Hair
                  </a>
                </li>
              </ul>
            </div>

            {/* House */}
            <div>
              <span className="text-xs text-secondary font-ui mb-3 block">House</span>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#practice"
                    className="text-editorial-ink text-sm font-ui hover:text-deep-orchid transition-colors"
                  >
                    Our practice
                  </a>
                </li>
                <li>
                  <a
                    href="#provenance"
                    className="text-editorial-ink text-sm font-ui hover:text-deep-orchid transition-colors"
                  >
                    Provenance
                  </a>
                </li>
                <li>
                  <a
                    href="#wholesale"
                    className="text-editorial-ink text-sm font-ui hover:text-deep-orchid transition-colors"
                  >
                    Wholesale
                  </a>
                </li>
                <li>
                  <a
                    href="/cart"
                    className="text-editorial-ink text-sm font-ui hover:text-deep-orchid transition-colors"
                  >
                    Demonstration bag
                  </a>
                </li>
              </ul>
            </div>

            {/* Concept */}
            <div>
              <span className="text-xs text-secondary font-ui mb-3 block">Concept only</span>
              <p className="text-secondary text-xs leading-relaxed mb-3">
                Independent concept study. Not an official store. No products are for sale.
              </p>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/cart"
                    className="text-editorial-ink text-sm font-ui hover:text-deep-orchid transition-colors"
                  >
                    Demonstration bag
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Signature Wordmark */}
        <div className="text-center py-8 mb-4" aria-hidden="true">
          <h2
            className="font-display font-light"
            style={{
              fontSize: 'clamp(2rem, 8vw, 8rem)',
              lineHeight: 1,
              letterSpacing: 'var(--tracking-tightest)',
            }}
          >
            DAISY
          </h2>
        </div>

        {/* Legal */}
        <div className="border-t border-border-subtle pt-6">
          <p className="text-secondary text-xs leading-relaxed mb-2">
            Independent, unofficial concept study. Not affiliated with or authorized by Rupnagar Organics or Daisy
            Organic. The DAISY name and any related marks belong to their respective owners. Product information is
            unverified; imagery is pending authorization. No products are offered for sale and no genuine order or
            payment can be placed.
          </p>
          <p className="text-secondary text-xs leading-relaxed">
            Concept direction · Synthetic demos · 2026
          </p>
        </div>
      </div>
    </footer>
  );
}