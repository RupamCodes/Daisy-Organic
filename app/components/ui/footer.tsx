export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="bg-porcelain border-t border-border-subtle py-8 sm:py-12"
      role="contentinfo"
    >
      <div className="container mx-auto px-4">
        {/* Wordmark */}
        <div className="mb-6">
          <h2 className="text-deep-orchid font-display text-2xl sm:text-3xl font-light tracking-tightest">
            DAISY
          </h2>
        </div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand Story */}
          <div>
            <h3 className="text-editorial-ink font-ui font-medium text-sm uppercase tracking-wider mb-3">
              About
            </h3>
            <p className="text-secondary text-sm leading-relaxed">
              Daisy Organic is a demonstration project associated with Rupnagar Organics in West Bengal, India.
              This is an unofficial private showcase for editorial beauty commerce.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-editorial-ink font-ui font-medium text-sm uppercase tracking-wider mb-3">
              Navigate
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="/shop" className="text-secondary hover:text-deep-orchid transition-colors text-sm">
                  Shop Products
                </a>
              </li>
              <li>
                <a href="/about" className="text-secondary hover:text-deep-orchid transition-colors text-sm">
                  About This Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-editorial-ink font-ui font-medium text-sm uppercase tracking-wider mb-3">
              Legal
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="/privacy" className="text-secondary hover:text-deep-orchid transition-colors text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-secondary hover:text-deep-orchid transition-colors text-sm">
                  Terms of Use
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-8 border-t border-border-subtle pt-6">
          <p className="text-secondary text-xs leading-relaxed">
            <p>
              © {currentYear} Rupnagar Organics. All rights reserved. Daisy Organic is an unofficial private
              demonstration and does not imply endorsement, authorization or current business operation.
            </p>
            <p className="mt-1">
              This demonstration contains synthetic pricing and placeholder imagery. No real products or payments
              are involved. For genuine Daisy Organic products, visit the authenticated brand source.
            </p>
          </p>
        </div>
      </div>
    </footer>
  );
}