'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-porcelain" id="hero-section">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-4 py-24 sm:py-32 lg:py-40 relative z-10">
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Campaign Headline */}
          <h1 className="font-display font-light text-deep-orchid text-display-1 sm:text-display-2 text-center mb-6 sm:mb-8">
            Care, in full bloom.
          </h1>

          {/* Supporting Copy */}
          <p className="text-secondary text-body-large sm:text-body mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
            Pure botanical formulations crafted for everyday beauty care. This demonstration showcases the essence
            of Daisy Organic — nature, care, and attention to detail.
          </p>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          >
            <Button variant="primary" size="lg">
              <a href="/shop">Shop the Collection</a>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-petal-magenta opacity-10" aria-hidden="true" />
      <div className="absolute bottom-20 right-10 w-24 h-24 rounded-full bg-botanical-sage opacity-10" aria-hidden="true" />
    </section>
  );
}