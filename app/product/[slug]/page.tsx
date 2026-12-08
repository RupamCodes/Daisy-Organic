import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/domains/products/adapter';
import { ProductDetailClient } from './product-detail-client';
import { Product } from '@/domains/products/types';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = [
    'daisy-organic-anti-pimple-cream',
    'daisy-organic-de-pigmentation-cream',
    'daisy-organic-anti-acne-cream',
    'daisy-organic-spot-reducer-face-lotion',
    'daisy-organic-hair-fall-resistance-shampoo',
  ];
  return products.map((slug) => ({ slug }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailClient product={product} />;
}