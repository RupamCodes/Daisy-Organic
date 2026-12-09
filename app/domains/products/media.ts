export type PackShape = 'tube-50g' | 'vessel-200ml';

export type MediaRightsStatus =
  | 'authorized-packshot'
  | 'requires-owner-provided-image'
  | 'awaiting-authorization';

export const ORIGINALS_DROP_IN_DIRECTORY = 'public/assets/products/originals/';

export interface ProductMediaAsset {
  id: 'P001' | 'P002' | 'P003' | 'P004' | 'P005';
  primary: string;
  thumb: string;
  cutout: string;
  detail: string;
  campaign: string;
  primarySize: { width: 960; height: 1200 };
  thumbSize: { width: 360; height: 450 };
  cutoutSize: { width: 720; height: 900 };
  campaignSize: { width: 1344; height: 840 };
  packShape: PackShape;
  formSummary: string;
  alt: string;
  detailAlt: string;
  cutoutAlt: string;
  accentHex: string;
  softHex: string;
  mediaClassification: 'unbranded-form-and-texture-reference' | 'authorized-product-packshot';
  rightsStatus: MediaRightsStatus;
  genuinePhotoObtained: boolean;
  productIdentityVerified: boolean;
  supplierImageUrl: string;
  supplierAccessStatus: string;
  searchIndexObservation: string;
  priorPackObservation: string;
}

export const PRODUCT_MEDIA: Record<ProductMediaAsset['id'], ProductMediaAsset> = {
  P001: {
    id: 'P001',
    primary: '/assets/products/p001/primary-v4.webp',
    thumb: '/assets/products/p001/thumb-v4.webp',
    cutout: '/assets/products/p001/cutout.webp',
    detail: '/assets/products/p001/detail-v4.webp',
    campaign: '/assets/products/p001/campaign-v4.webp',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Cream · White tube ref (Petal Pink band)',
    alt: 'Daisy Organic Anti Pimple Cream — smooth whipped cream texture swirl in sunlit studio tone (official packshot pending)',
    detailAlt: 'Close-up whipped white cream texture for Anti Pimple Cream',
    cutoutAlt: 'Unbranded 50 g matte white tube silhouette awaiting official Anti Pimple Cream packshot',
    accentHex: '#A83978',
    softHex: '#F5C9DA',
    mediaClassification: 'unbranded-form-and-texture-reference',
    rightsStatus: 'requires-owner-provided-image',
    genuinePhotoObtained: false,
    productIdentityVerified: true,
    supplierImageUrl: 'https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-organic-anti-pimple-cream-for-all-skin-type--986.jpg',
    supplierAccessStatus: 'Direct CDN blocked by TLS protocol error (ERR_SSL_PROTOCOL_ERROR); low-res cached thumbnail verified via Google/Bing search index; unlicensed',
    searchIndexObservation: 'Verified via search index (2026-12-09): white 50 g tube labeled "Daisy Organic ANTI PIMPLE CREAM · For all skin type · RUPNAGAR" with magenta/white circles.',
    priorPackObservation: '50 g white tube with purple-magenta circular graphics (search-index verified; owner license pending)',
  },
  P002: {
    id: 'P002',
    primary: '/assets/products/p002/detail.webp',
    thumb: '/assets/products/p002/thumb.webp',
    cutout: '/assets/products/p002/cutout.webp',
    detail: '/assets/products/p002/primary.webp',
    campaign: '/assets/products/p002/campaign.webp',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Cream · White tube ref (Soft Lilac motif)',
    alt: 'Daisy Organic De Pigmentation Cream — luminous pearl cream ribbon close-up (official packshot pending)',
    detailAlt: 'Macro pearl cream swirl on blush stone surface',
    cutoutAlt: 'Unbranded 50 g matte white tube silhouette awaiting official De Pigmentation Cream packshot',
    accentHex: '#59376B',
    softHex: '#E8D9F4',
    mediaClassification: 'unbranded-form-and-texture-reference',
    rightsStatus: 'requires-owner-provided-image',
    genuinePhotoObtained: false,
    productIdentityVerified: true,
    supplierImageUrl: 'https://tiimg.tistatic.com/fp/1/007/758/daisy-organic-de-pigmentation-cream-for-all-skin-type--668.jpg',
    supplierAccessStatus: 'Direct CDN blocked by TLS protocol error (ERR_SSL_PROTOCOL_ERROR); low-res cached thumbnail verified via Google/Bing search index; unlicensed',
    searchIndexObservation: 'Verified via search index (2026-12-09): white 50 g tube labeled "Daisy ORGANIC DE PIGMENTATION CREAM · For all skin type · RUPNAGAR" with magenta butterfly motif.',
    priorPackObservation: '50 g white tube with magenta butterfly graphics (search-index verified; owner license pending)',
  },
  P003: {
    id: 'P003',
    primary: '/assets/products/p003/primary.webp',
    thumb: '/assets/products/p003/thumb.webp',
    cutout: '/assets/products/p003/cutout.webp',
    detail: '/assets/products/p003/detail.webp',
    campaign: '/assets/products/p003/campaign.webp',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Cream / Gel (conflict) · Mineral Cyan tube ref',
    alt: 'Daisy Organic Anti Acne Cream / Gel — clear mineral water-gel and emulsion texture on sea-glass (authorized packshot pending)',
    detailAlt: 'Macro translucent mineral gel droplets and cream texture on frosted sea-glass',
    cutoutAlt: 'Unbranded 50 g matte white tube silhouette with Mineral Cyan dual wave accent awaiting Cream/Gel confirmation and packshot',
    accentHex: '#2E7784',
    softHex: '#DCF0F4',
    mediaClassification: 'unbranded-form-and-texture-reference',
    rightsStatus: 'requires-owner-provided-image',
    genuinePhotoObtained: false,
    productIdentityVerified: true,
    supplierImageUrl: 'https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-daisy-organic-anti-acne-cream-for-all-skin-type--919.jpg',
    supplierAccessStatus: 'Direct CDN blocked by TLS protocol error (ERR_SSL_PROTOCOL_ERROR); low-res cached thumbnail verified via Google/Bing search index; unlicensed',
    searchIndexObservation: 'Verified via search index (2026-12-09): white 50 g tube labeled "Daisy ORGANIC ANTI ACNE GEL · For all skin type · RUPNAGAR" with cyan-blue circular graphics — confirms Gel label vs Cream listing conflict.',
    priorPackObservation: '50 g white tube with cyan-blue circular graphics; front label reads Anti Acne Gel (search-index verified; owner license pending)',
  },
  P004: {
    id: 'P004',
    primary: '/assets/products/p004/primary-v4.webp',
    thumb: '/assets/products/p004/thumb-v4.webp',
    cutout: '/assets/products/p004/cutout.webp',
    detail: '/assets/products/p004/detail-v4.webp',
    campaign: '/assets/products/p004/campaign-v4.webp',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Lotion / Cream · Butter Yellow pastel stage',
    alt: 'Daisy Organic Spot Reducer Face Lotion — light skincare cream and gel swatches on butter-yellow and lilac ceramic tiles (official packshot pending)',
    detailAlt: 'Close-up smooth skincare lotion swirl on pastel ceramic tile',
    cutoutAlt: 'Unbranded 50 g matte white tube silhouette awaiting official Spot Reducer packshot',
    accentHex: '#8A5A18',
    softHex: '#F8E9AC',
    mediaClassification: 'unbranded-form-and-texture-reference',
    rightsStatus: 'requires-owner-provided-image',
    genuinePhotoObtained: false,
    productIdentityVerified: true,
    supplierImageUrl: 'https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-daisy-organic-spot-reducer-face-lotion-for-all-skin-type--828.jpg',
    supplierAccessStatus: 'Direct CDN blocked by TLS protocol error (ERR_SSL_PROTOCOL_ERROR); low-res cached thumbnail verified via Google/Bing search index; unlicensed',
    searchIndexObservation: 'Verified via search index (2026-12-09): white 50 g tube labeled "Daisy ORGANIC SPOT REDUCER LOTION · RUPNAGAR" with deep plum-magenta polka-dot graphics.',
    priorPackObservation: '50 g white tube with deep orchid/magenta dotted graphics (search-index verified; owner license pending)',
  },
  P005: {
    id: 'P005',
    primary: '/assets/products/p005/primary-v4.webp',
    thumb: '/assets/products/p005/thumb-v4.webp',
    cutout: '/assets/products/p005/cutout.webp',
    detail: '/assets/products/p005/detail-v4.webp',
    campaign: '/assets/products/p005/campaign-v4.webp',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'vessel-200ml',
    formSummary: '200 ml Shampoo / Oil (conflict) · Fresh Sage hair wash study',
    alt: 'Daisy Organic Hair Fall Resistance Shampoo — glossy healthy hair with airy water and lather droplets against fresh sage light (official packshot pending)',
    detailAlt: 'Close-up lustrous hair texture with sparkling micro-bubbles',
    cutoutAlt: 'Unbranded 200 ml cylindrical matte bottle silhouette awaiting Shampoo/Oil format resolution and official packshot',
    accentHex: '#435B3A',
    softHex: '#D5E5C3',
    mediaClassification: 'unbranded-form-and-texture-reference',
    rightsStatus: 'requires-owner-provided-image',
    genuinePhotoObtained: false,
    productIdentityVerified: true,
    supplierImageUrl: 'https://tiimg.tistatic.com/fp/1/007/758/daisy-organic-hair-fall-resistance-shampoo-pack-of-200ml-for-all-type-hair--735.jpg',
    supplierAccessStatus: 'Direct CDN blocked by TLS protocol error (ERR_SSL_PROTOCOL_ERROR); low-res cached thumbnail verified via Google search index; unlicensed',
    searchIndexObservation: 'Verified via Google Images search index (2026-12-09): 200 ml dark forest-green/black bottle labeled "200 ml Daisy Organic Hair Fall Resistance Shampoo · Enriched with 8 Essential Herbs Extract · RUPNAGAR" (listing Form field still conflicts as Oil).',
    priorPackObservation: '200 ml dark green-black bottle labeled Hair Fall Resistance Shampoo (search-index verified; Form: Oil conflict & owner license pending)',
  },
};

export interface LookbookHotspot {
  productId: ProductMediaAsset['id'];
  xPct: number;
  yPct: number;
  note: string;
}

/** Coordinates calibrated directly against `/assets/campaigns/lookbook-range.webp` (1600x900) */
export const LOOKBOOK_RANGE_IMAGE = '/assets/campaigns/lookbook-range.webp';

export const LOOKBOOK_HOTSPOTS: readonly LookbookHotspot[] = [
  { productId: 'P001', xPct: 16.5, yPct: 48, note: '50 g · Cream · Face Care' },
  { productId: 'P002', xPct: 33.2, yPct: 48, note: '50 g · Cream · Face Care' },
  { productId: 'P003', xPct: 50.0, yPct: 48, note: '50 g · Cream / Gel (pending confirmation)' },
  { productId: 'P004', xPct: 66.8, yPct: 48, note: '50 g · Lotion · Face Care' },
  { productId: 'P005', xPct: 83.5, yPct: 44, note: '200 ml · Shampoo / Oil (pending confirmation)' },
] as const;

export function getProductMedia(id: string): ProductMediaAsset {
  return PRODUCT_MEDIA[(id in PRODUCT_MEDIA ? id : 'P001') as ProductMediaAsset['id']];
}
