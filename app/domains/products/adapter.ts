import type { Product, ProductSlug, Category } from './types';
import { ProductSchema } from './types';

const PRODUCT_CATALOGUE_DATA = {
  P001: {
    id: 'P001',
    slug: 'daisy-organic-anti-pimple-cream',
    displayName: 'Daisy Organic Anti Pimple Cream',
    listingTitle: 'Daisy Organic Anti Pimple Cream - 50 Gram Pack Size, Clary Sage Based Formula For All Skin Types, Non-greasy And Oil-free Solution To Reduce Acne, Pimples, Blackheads And Whiteheads',
    category: 'face-treatment' as const,
    concernTags: ['pimples', 'blackheads', 'whiteheads', 'breakouts'],
    format: { listed: 'Cream', conflict: false, note: 'Listing specification and description both say Cream.' },
    packSize: { value: 50, unit: 'g' as const },
    price: {
      amountMinor: 23400,
      currency: 'INR' as const,
      type: 'synthetic-demo' as const,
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
    claims: [
      { text: 'Helps remove pimples on face and body and prevent future breakouts.', type: 'efficacy', verified: false },
      { text: 'Helps remove blackheads and whiteheads.', type: 'efficacy', verified: false },
      { text: 'Clary sage based, oil free, non-greasy and non-irritating.', type: 'formula-and-sensory', verified: false },
    ],
    ingredients: {
      sellerReported: ['clary sage'],
      fullInci: null,
      verified: false,
    },
    directions: null,
    certifications: null,
    shelfLife: '1 Years',
    packaging: { colorField: 'white', colorCode: 'white', colorMeaning: 'Seller specification; may describe product or pack; not visually verified.', packagingDetails: 'carton boxes' },
    images: [
      {
        url: '/assets/products/p001/primary-v4.webp',
        alt: 'Daisy Organic Anti Pimple Cream — smooth whipped cream texture swirl in sunlit studio tone (official packshot pending)',
        rightsStatus: 'authorized-photography-pending' as const,
        inspectionStatus: 'allowed' as const,
      },
    ],
    provenance: { sourceId: 'S02', sourceType: 'third-party-marketplace', retrieved: '2026-12-08' },
    publishable: false,
    unknowns: ['Full INCI', 'Directions for use', 'Consumer MRP', 'Stock quantity', 'Batch data', 'Certifications', 'Manufacturer identity', 'Image licence'],
    sourceUrl: 'https://www.tradeindia.com/products/daisy-organic-anti-pimple-cream-use-for-remove-pimple-for-face-pack-of-50gm-7758986.html',
    researchDate: '2026-12-08',
    observedPackagingName: null,
    packagingAppearance: { description: '50 g white tube with purple-magenta graphics', source: 'D01 brief (prior observation)', verified: false, note: 'Not re-inspected on 2026-12-08; supplier image host failed TLS verification.' },
    verification: { ingredients: 'seller-reported-unverified', directions: 'unknown', claims: 'seller-reported-unverified', availability: 'marketplace-label-unverified', packagingAppearance: 'prior-observation-unverified', imageRights: 'unlicensed' },
    conflictingInformation: [],
    researchConfidence: { level: 'medium', identity: 'medium', packSize: 'medium', price: 'medium', format: 'medium', packagingAppearance: 'low', formula: 'low', rationale: 'Listing and prior pack observation establish identity, pack and price; images, full INCI, directions and claims are unverified.' },
    ownerConfirmationRequired: ['Current pack/label and image rights', 'Full INCI and directions', 'Approved claims', 'Consumer MRP versus wholesale price'],
    originalImageUrl: 'https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-organic-anti-pimple-cream-for-all-skin-type--986.jpg',
  },
  P002: {
    id: 'P002',
    slug: 'daisy-organic-de-pigmentation-cream',
    displayName: 'Daisy Organic De Pigmentation Cream',
    listingTitle: 'De Pigmentation Organic Cream Ingredients: Minerals',
    category: 'face-treatment' as const,
    concernTags: ['pigmentation', 'dark-spots', 'uneven-tone'],
    format: { listed: 'Cream', conflict: false, note: 'Specification field and description say Cream.' },
    packSize: { value: 50, unit: 'g' as const },
    price: {
      amountMinor: 26000,
      currency: 'INR' as const,
      type: 'synthetic-demo' as const,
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
    claims: [
      { text: 'Can be used as a day cream, night cream or under make-up.', type: 'usage', verified: false },
      { text: 'Lightens skin tone and makes the face look fairer and radiant.', type: 'efficacy-and-complexion', verified: false },
      { text: 'Contains a high percentage of Vitamin C and supports collagen synthesis.', type: 'formula', verified: false },
      { text: 'Fades or completely removes dark spots and has no side effects.', type: 'efficacy-and-safety', verified: false },
    ],
    ingredients: {
      sellerReported: ['minerals', 'Vitamin C (narrative claim; percentage not stated)'],
      fullInci: null,
      verified: false,
      conflictNote: 'Specification says Minerals while the description claims a high percentage of Vitamin C; neither is a complete declaration.',
    },
    directions: null,
    certifications: null,
    shelfLife: '1 Years',
    packaging: { colorField: null, colorCode: null, colorMeaning: 'No colour field observed in the listing.', packagingDetails: 'carton boxes' },
    images: [
      {
        url: '/assets/products/p002/primary.webp',
        alt: 'Daisy Organic De Pigmentation Cream — luminous pearl cream ribbon and rose quartz on marble (authorized packshot pending)',
        rightsStatus: 'authorized-photography-pending' as const,
        inspectionStatus: 'allowed' as const,
      },
    ],
    provenance: { sourceId: 'S03', sourceType: 'third-party-marketplace', retrieved: '2026-12-08' },
    publishable: false,
    unknowns: ['Full INCI', 'Vitamin C concentration', 'Directions for use', 'Consumer MRP', 'Stock quantity', 'Batch data', 'Certifications', 'Manufacturer identity', 'Image licence'],
    sourceUrl: 'https://www.tradeindia.com/products/de-pigmentation-organic-cream-use-for-all-skin-type-pack-of-50gm-7758668.html',
    researchDate: '2026-12-08',
    observedPackagingName: null,
    packagingAppearance: { description: '50 g white tube with pink butterfly graphics', source: 'D01 brief (prior observation)', verified: false, note: 'Not re-inspected on 2026-12-08; supplier image host failed TLS verification.' },
    verification: { ingredients: 'seller-reported-unverified', directions: 'unknown', claims: 'seller-reported-unverified', availability: 'marketplace-label-unverified', packagingAppearance: 'prior-observation-unverified', imageRights: 'unlicensed' },
    conflictingInformation: ['Specification field says Minerals while the description claims a high percentage of Vitamin C; neither is a complete ingredient declaration.'],
    researchConfidence: { level: 'medium', identity: 'medium', packSize: 'medium', price: 'medium', format: 'medium', packagingAppearance: 'low', formula: 'low', rationale: 'Listing and prior pack observation establish identity, pack and price; the formula and image are unresolved.' },
    ownerConfirmationRequired: ['Current pack/label and image rights', 'Full INCI including Vitamin C concentration', 'Directions', 'Approved claims and removal of fairness/safety claims', 'Consumer MRP versus wholesale price'],
    originalImageUrl: 'https://tiimg.tistatic.com/fp/1/007/758/daisy-organic-de-pigmentation-cream-for-all-skin-type--668.jpg',
  },
  P003: {
    id: 'P003',
    slug: 'daisy-organic-anti-acne-cream',
    displayName: 'Daisy Organic Anti Acne Cream',
    listingTitle: 'Daisy Organic Anti Acne Cream Use For All Skin Type With 1 Year Shelf Life Color Code: Black',
    category: 'face-treatment' as const,
    concernTags: ['acne', 'spots', 'redness', 'oiliness'],
    format: { listed: 'Cream', observed: 'Gel', conflict: true, note: 'Do not silently choose Cream or Gel. Owner must confirm the product identity; the listing title/specification and the supplied image do not agree.' },
    packSize: { value: 50, unit: 'g' as const },
    price: {
      amountMinor: 10800,
      currency: 'INR' as const,
      type: 'synthetic-demo' as const,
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
    claims: [
      { text: '100% natural and organic product for all skin types.', type: 'formula-and-certification-like', verified: false },
      { text: 'Cleanses pores, reduces sebum secretion and unclogs pores.', type: 'efficacy', verified: false },
      { text: 'Heals pimples, prevents future pimples and soothes acne.', type: 'efficacy', verified: false },
      { text: 'Contains aloe vera, rosehip oil, chamomile and lavender essential oil; reduces redness and inflammation.', type: 'formula-and-efficacy', verified: false },
    ],
    ingredients: {
      sellerReported: ['aloe vera', 'rosehip oil', 'chamomile', 'lavender essential oil'],
      fullInci: null,
      verified: false,
    },
    directions: null,
    certifications: null,
    shelfLife: '1 Years',
    packaging: { colorField: 'black', colorCode: 'black', colorMeaning: 'Seller specification; may describe product or pack; not visually verified.', packagingDetails: 'carton boxes' },
    images: [
      {
        url: '/assets/products/p003/primary.webp',
        alt: 'Daisy Organic Anti Acne Cream / Gel — clear mineral water-gel and emulsion texture on sea-glass (authorized packshot pending)',
        rightsStatus: 'authorized-photography-pending' as const,
        inspectionStatus: 'allowed' as const,
      },
    ],
    provenance: { sourceId: 'S04', sourceType: 'third-party-marketplace', retrieved: '2026-12-08' },
    publishable: false,
    unknowns: ['Whether the product is a cream or a gel', 'Full INCI', 'Directions for use', 'Consumer MRP', 'Stock quantity', 'Batch data', 'Certifications', 'Manufacturer identity', 'Image licence'],
    sourceUrl: 'https://www.tradeindia.com/products/daisy-organic-anti-acne-cream-use-for-all-skin-type-use-for-spots-7758919.html',
    researchDate: '2026-12-08',
    observedPackagingName: 'Anti Acne Gel',
    packagingAppearance: { description: '50 g white tube with cyan-blue graphics', source: 'D01 brief (prior observation)', verified: false, note: 'Not re-inspected on 2026-12-08; the prior photograph identifies the product as Anti Acne Gel.' },
    verification: { ingredients: 'seller-reported-unverified', directions: 'unknown', claims: 'seller-reported-unverified', availability: 'marketplace-label-unverified', packagingAppearance: 'prior-observation-unverified', imageRights: 'unlicensed' },
    conflictingInformation: ['Listing title/specification says Cream; the prior photograph identifies Anti Acne Gel.', 'Seller colour code says Black; the prior observation describes a white tube with cyan-blue graphics.'],
    researchConfidence: { level: 'medium', identity: 'medium', packSize: 'medium', price: 'medium', format: 'low', packagingAppearance: 'low', formula: 'low', rationale: 'Existence and price are listed, but Cream vs Gel and the colour fields conflict; formula and image are unverified.' },
    ownerConfirmationRequired: ['Resolve Cream versus Gel', 'Current pack/label and image rights', 'Full INCI and directions', 'Approved claims', 'Consumer MRP versus wholesale price'],
    originalImageUrl: 'https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-daisy-organic-anti-acne-cream-for-all-skin-type--919.jpg',
  },
  P004: {
    id: 'P004',
    slug: 'daisy-organic-spot-reducer-face-lotion',
    displayName: 'Daisy Organic Spot Reducer Face Lotion',
    listingTitle: 'Daisy Organic Spot Reducer Lotion Best For: Face Cream',
    category: 'face-treatment' as const,
    concernTags: ['spots', 'blemishes', 'redness', 'uneven-tone'],
    format: { listed: 'Lotion', secondaryLabel: 'Face Cream', conflict: false, note: 'The H1 uses Face Cream as a best-for phrase while the format field says Lotion; this is recorded as category ambiguity, not the P003 format conflict.' },
    packSize: { value: 50, unit: 'g' as const },
    price: {
      amountMinor: 25800,
      currency: 'INR' as const,
      type: 'synthetic-demo' as const,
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
      deliveryTime: '1 Days',
      mainDomesticMarket: 'West Bengal',
      packagingDetails: 'carton boxes',
      sampleAvailable: true,
    },
    claims: [
      { text: 'Formulated for stubborn spots and blemishes; helps reduce swelling and redness.', type: 'efficacy', verified: false },
      { text: 'Contains aloe vera, chamomile, calendula, green tea and witch hazel.', type: 'formula', verified: false },
      { text: 'Also described as containing aloe vera, eucalyptus, rosemary and lavender.', type: 'formula-conflict', verified: false },
      { text: 'Described as an over-the-counter acne medication; soap-free and non-comedogenic.', type: 'regulatory-and-formula', verified: false },
    ],
    ingredients: {
      sellerReported: ['aloe vera', 'chamomile', 'calendula', 'green tea', 'witch hazel', 'eucalyptus', 'rosemary', 'lavender'],
      fullInci: null,
      verified: false,
      conflictNote: "The listing's two ingredient sentences do not match; no full INCI is provided.",
    },
    directions: null,
    certifications: null,
    shelfLife: null,
    packaging: { colorField: 'white', colorCode: 'white', colorMeaning: 'Seller specification; may describe product or pack; not visually verified.', packagingDetails: 'carton boxes' },
    images: [
      {
        url: '/assets/products/p004/primary-v4.webp',
        alt: 'Daisy Organic Spot Reducer Face Lotion — light skincare cream and gel swatches on butter-yellow and lilac ceramic tiles (official packshot pending)',
        rightsStatus: 'authorized-photography-pending' as const,
        inspectionStatus: 'allowed' as const,
      },
    ],
    provenance: { sourceId: 'S05', sourceType: 'third-party-marketplace', retrieved: '2026-12-08' },
    publishable: false,
    unknowns: ['Full INCI', 'Which ingredient list is accurate', 'Shelf life', 'Directions for use', 'Consumer MRP', 'Stock quantity', 'Batch data', 'Certifications', 'Manufacturer identity', 'Image licence'],
    sourceUrl: 'https://www.tradeindia.com/products/daisy-organic-spot-reducer-lotion-use-for-all-skin-type-pack-of50gm-7758828.html',
    researchDate: '2026-12-08',
    observedPackagingName: null,
    packagingAppearance: { description: '50 g white tube with dark purple dotted graphics', source: 'D01 brief (prior observation)', verified: false, note: 'Not re-inspected on 2026-12-08; supplier image host failed TLS verification.' },
    verification: { ingredients: 'seller-reported-unverified-conflicting', directions: 'unknown', claims: 'seller-reported-unverified', availability: 'marketplace-label-unverified', packagingAppearance: 'prior-observation-unverified', imageRights: 'unlicensed' },
    conflictingInformation: ['Two ingredient sentences within the seller description do not match.', 'Title uses both Lotion and Face Cream.'],
    researchConfidence: { level: 'medium', identity: 'medium', packSize: 'medium', price: 'medium', format: 'medium', packagingAppearance: 'low', formula: 'low', rationale: 'Listing and prior pack observation establish identity, pack and price; the two ingredient lists conflict and shelf life is missing.' },
    ownerConfirmationRequired: ['Confirm lotion versus face cream', 'Current pack/label and image rights', 'Full INCI and shelf life', 'Directions', 'Approved claims and removal of OTC-medication language', 'Consumer MRP versus wholesale price'],
    originalImageUrl: 'https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-daisy-organic-spot-reducer-face-lotion-for-all-skin-type--828.jpg',
  },
  P005: {
    id: 'P005',
    slug: 'daisy-organic-hair-fall-resistance-shampoo',
    displayName: 'Daisy Organic Hair Fall Resistance Shampoo',
    listingTitle: 'Daisy Organic Hair Fall Resistance Shampoo Pack Of 200ml - Black Oil, Hair Treatment Products For All Hair Types, Reduces Hair Fall, Strengthens Hair',
    category: 'hair-care' as const,
    concernTags: ['hair-fall', 'hair-strengthening'],
    format: { listed: 'Shampoo', specificationField: 'Oil', conflict: true, note: 'The product name and Type field say shampoo, but the Form field says Oil. Do not present a final format until confirmed.' },
    packSize: { value: 200, unit: 'ml' as const },
    price: {
      amountMinor: 25000,
      currency: 'INR' as const,
      type: 'synthetic-demo' as const,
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
      sampleAvailable: null,
    },
    claims: [
      { text: 'Reduces hair loss and strengthens hair.', type: 'efficacy', verified: false },
      { text: 'Leaves hair soft, healthy, clean and glowing with no dandruff, flaking or dryness.', type: 'efficacy', verified: false },
      { text: 'The seller refers generally to a range including shampoos, conditioners, body lotions and face wash.', type: 'range-description', verified: false },
    ],
    ingredients: {
      sellerReported: [],
      fullInci: null,
      verified: false,
      note: 'Black Oil appears in the listing title but is not defined and is not treated as an ingredient declaration.',
    },
    directions: null,
    certifications: null,
    shelfLife: '1 Years',
    packaging: { colorField: 'black', colorCode: 'black', colorMeaning: 'Seller specification; may describe product or pack; not visually verified.', packagingDetails: 'carton boxes' },
    images: [
      {
        url: '/assets/products/p005/primary-v4.webp',
        alt: 'Daisy Organic Hair Fall Resistance Shampoo — glossy healthy hair with airy water and lather droplets against fresh sage light (official packshot pending)',
        rightsStatus: 'authorized-photography-pending' as const,
        inspectionStatus: 'allowed' as const,
      },
    ],
    provenance: { sourceId: 'S06', sourceType: 'third-party-marketplace', retrieved: '2026-12-08' },
    publishable: false,
    unknowns: ['Whether the product is a shampoo or an oil', 'Meaning of Black Oil', 'Full INCI', 'Directions for use', 'Consumer MRP', 'Stock quantity', 'Batch data', 'Certifications', 'Manufacturer identity', 'Image licence'],
    sourceUrl: 'https://www.tradeindia.com/products/daisy-organic-hair-fall-resistance-shampoo-pack-of-200ml-use-for-hair-cleaning-7758735.html',
    researchDate: '2026-12-08',
    observedPackagingName: null,
    packagingAppearance: { description: 'Not supplied in the D01 brief; listing colour fields say black', source: 'No visual observation', verified: false, note: 'Packaging appearance unknown; do not infer a bottle colour or label design.' },
    verification: { ingredients: 'unknown', directions: 'unknown', claims: 'seller-reported-unverified', availability: 'marketplace-label-unverified', packagingAppearance: 'unknown', imageRights: 'unlicensed' },
    conflictingInformation: ['Product name/type says shampoo; the Form field says Oil.', 'Black Oil is undefined.'],
    researchConfidence: { level: 'medium', identity: 'medium', packSize: 'medium', price: 'medium', format: 'low', packagingAppearance: 'unknown', formula: 'low', rationale: 'Listing establishes a shampoo identity and price, but the Form field says Oil and no packaging observation exists.' },
    ownerConfirmationRequired: ['Resolve shampoo versus oil', 'Current pack/label and image rights', 'Full INCI and meaning of Black Oil', 'Directions', 'Approved claims', 'Consumer MRP versus wholesale price'],
    originalImageUrl: 'https://tiimg.tistatic.com/fp/1/007/758/daisy-organic-hair-fall-resistance-shampoo-pack-of-200ml-for-all-type-hair--735.jpg',
  },
} as const;

// Re-export ProductID from types for convenience
export type ProductID = keyof typeof PRODUCT_CATALOGUE_DATA;

export function getAllProductIDs(): ProductID[] {
  return Object.keys(PRODUCT_CATALOGUE_DATA) as ProductID[];
}

export function getAllProducts() {
  return PRODUCT_CATALOGUE_DATA;
}

export function getProductByID(id: ProductID): Product | undefined {
  return PRODUCT_CATALOGUE_DATA[id] as unknown as Product | undefined;
}

export function getProductBySlug(slug: string): Product | undefined {
  const entry = Object.entries(PRODUCT_CATALOGUE_DATA).find(([_id, product]) => product.slug === slug);
  return entry ? (entry[1] as unknown as Product) : undefined;
}

export function getProductsByCategory(category: string): Product[] {
  return Object.values(PRODUCT_CATALOGUE_DATA).filter((product) => product.category === category) as unknown as Product[];
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return Object.values(PRODUCT_CATALOGUE_DATA).filter(
    (product) =>
      product.displayName.toLowerCase().includes(lowerQuery) ||
      product.listingTitle.toLowerCase().includes(lowerQuery) ||
      (product.concernTags as readonly string[]).some((tag) => tag.toLowerCase().includes(lowerQuery))
  ) as unknown as Product[];
}