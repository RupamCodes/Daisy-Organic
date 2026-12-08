import { describe, it, expect } from 'vitest';
import { Product, ProductID, ProductSlug, Category } from '@/domains/products/types';

describe('Product Types', () => {
  describe('ProductID validation', () => {
    it('should have valid product IDs in the format P###', () => {
      const validIds: ProductID[] = ['P001', 'P002', 'P003', 'P004', 'P005'];
      validIds.forEach((id) => {
        expect(id).toMatch(/^P\d{3}$/);
      });
    });

    it('should reject invalid product IDs', () => {
      const invalidIds = ['P00', 'P0000', 'X001', ''];
      invalidIds.forEach((id) => {
        expect(id).not.toMatch(/^P\d{3}$/);
      });
    });
  });

  describe('ProductSlug validation', () => {
    it('should have valid product slugs', () => {
      const validSlugs: ProductSlug[] = [
        'daisy-organic-anti-pimple-cream',
        'daisy-organic-de-pigmentation-cream',
        'daisy-organic-anti-acne-cream',
        'daisy-organic-spot-reducer-face-lotion',
        'daisy-organic-hair-fall-resistance-shampoo',
      ];
      validSlugs.forEach((slug) => {
        expect(slug).toMatch(/^daisy-organic-[a-z0-9-]+$/);
      });
    });
  });

  describe('Category validation', () => {
    it('should accept valid categories', () => {
      const validCategories: Category[] = ['face-treatment', 'hair-care', 'body-care'];
      expect(validCategories).toHaveLength(3);
    });
  });

  describe('Product interface structure', () => {
    it('should have required fields on Product type', () => {
      const product: Product = {
        id: 'P001',
        slug: 'daisy-organic-anti-pimple-cream',
        displayName: 'Daisy Organic Anti Pimple Cream',
        listingTitle: 'Daisy Organic Anti Pimple Cream - 50 Gram Pack Size',
        category: 'face-treatment',
        concernTags: ['pimples', 'acne'],
        format: { listed: 'Cream', conflict: false, note: 'Test' },
        packSize: { value: 50, unit: 'g' },
        price: {
          amountMinor: 23400,
          currency: 'INR',
          type: 'synthetic-demo',
          mrp: null,
          moq: 100,
          moqUnit: 'piece',
          availabilityLabel: 'In Stock',
          availabilityVerified: false,
          priceType: 'synthetic-demo',
          availabilityVerificationStatus: 'demo-price-only',
        },
        supply: {
          supplyAbility: '1000 Per Week',
          deliveryTime: '2 Days',
          mainDomesticMarket: 'West Bengal',
          packagingDetails: 'carton boxes',
          sampleAvailable: true,
        },
        claims: [],
        ingredients: { sellerReported: ['aloe'], verified: false },
        packaging: { colorMeaning: 'test', packagingDetails: 'box' },
        images: [],
        provenance: { sourceId: 'S01', sourceType: 'test', retrieved: '2026-12-08' },
        publishable: false,
        unknowns: [],
        sourceUrl: 'https://example.com',
        researchDate: '2026-12-08',
        conflictingInformation: [],
        researchConfidence: {
          level: 'medium',
          identity: 'medium',
          packSize: 'medium',
          price: 'medium',
          format: 'medium',
          packagingAppearance: 'low',
          formula: 'low',
          rationale: 'test',
        },
        ownerConfirmationRequired: [],
        originalImageUrl: 'https://example.com/img.jpg',
      };

      expect(product.id).toBe('P001');
      expect(product.packSize.value).toBe(50);
      expect(product.price.amountMinor).toBe(23400);
    });
  });
});