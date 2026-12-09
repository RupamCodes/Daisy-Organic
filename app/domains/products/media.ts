export type PackShape = 'tube-50g' | 'vessel-200ml';

export type MediaRightsStatus =
  | 'authorized-packshot'
  | 'requires-owner-provided-image'
  | 'awaiting-authorization';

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
    primary: '/assets/products/p001/primary.webp',
    thumb: '/assets/products/p001/thumb.webp',
    cutout: '/assets/products/p001/cutout.webp',
    detail: '/assets/products/p001/detail.webp',
    campaign: '/assets/products/p001/campaign.webp',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Cream · White tube ref (Petal Magenta band)',
    alt: 'Daisy Organic Anti Pimple Cream — porcelain cream emulsion and magenta studio glass composition (authorized packshot pending)',
    detailAlt: 'Close-up satin botanical cream texture for Anti Pimple Cream',
    cutoutAlt: 'Unbranded 50 g matte white tube silhouette with Petal Magenta accent band awaiting official Anti Pimple Cream packshot',
    accentHex: '#A83978',
    softHex: '#F0DCE7',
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
    primary: '/assets/products/p002/primary.webp',
    thumb: '/assets/products/p002/thumb.webp',
    cutout: '/assets/products/p002/cutout.webp',
    detail: '/assets/products/p002/detail.webp',
    campaign: '/assets/products/p002/campaign.webp',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Cream · White tube ref (Antique Rose curve)',
    alt: 'Daisy Organic De Pigmentation Cream — luminous pearl cream ribbon and rose quartz on marble (authorized packshot pending)',
    detailAlt: 'Macro luminous pearl skincare cream ribbon on rose stone',
    cutoutAlt: 'Unbranded 50 g matte white tube silhouette with Antique Rose wing curve awaiting official De Pigmentation Cream packshot',
    accentHex: '#A6506C',
    softHex: '#F2DFE4',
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
    softHex: '#DDECEC',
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
    primary: '/assets/products/p004/primary.webp',
    thumb: '/assets/products/p004/thumb.webp',
    cutout: '/assets/products/p004/cutout.webp',
    detail: '/assets/products/p004/detail.webp',
    campaign: '/assets/products/p004/campaign.webp',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Lotion / Cream · Deep Orchid dotted tube ref',
    alt: 'Daisy Organic Spot Reducer Face Lotion — whipped skincare lotion swirl in stoneware dish under plum-toned daylight (authorized packshot pending)',
    detailAlt: 'Close-up smooth pearl lotion peaks inside ceramic dish',
    cutoutAlt: 'Unbranded 50 g matte white tube silhouette with Deep Orchid dotted band and plum cap awaiting official Spot Reducer packshot',
    accentHex: '#59376B',
    softHex: '#E6D9F2',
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
    primary: '/assets/products/p005/primary.webp',
    thumb: '/assets/products/p005/thumb.webp',
    cutout: '/assets/products/p005/cutout.webp',
    detail: '/assets/products/p005/detail.webp',
    campaign: '/assets/products/p005/campaign.webp',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'vessel-200ml',
    formSummary: '200 ml Shampoo / Oil (conflict) · Botanical Sage vessel ref',
    alt: 'Daisy Organic Hair Fall Resistance Shampoo — frosted botanical glass bottle and golden herbal elixir with sage on travertine (authorized packshot pending)',
    detailAlt: 'Close-up amber botanical hair oil-essence frosted bottle on honed travertine',
    cutoutAlt: 'Unbranded 200 ml cylindrical matte sage-charcoal bottle silhouette awaiting Shampoo/Oil format resolution and official packshot',
    accentHex: '#5E7054',
    softHex: '#E4E8DD',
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
