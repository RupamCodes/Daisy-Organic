import { Product } from '@/domains/products/types';
import { ProductCard } from '@/components/ui/product-card';
import { getAllProducts } from '@/domains/products/adapter';
import { motion } from 'framer-motion';

export const revalidate = 0;

export default function ShopPage() {
  const products = Object.values(getAllProducts()) as Product[];

  return (
    <section className="py-16 sm:py-24" id="shop-section">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display font-light text-deep-orchid text-display-2 sm:text-display-3 mb-4">
            Shop
          </h1>
          <p className="text-secondary text-body max-w-2xl mx-auto">
            Browse our curated collection of organic skincare products.
          </p>
        </motion.div>

        {/* Product Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}