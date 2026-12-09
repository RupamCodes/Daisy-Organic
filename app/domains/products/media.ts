export type PackShape = 'tube-50g' | 'vessel-200ml';

export type MediaRightsStatus =
  | 'owner-supplied-packshot'
  | 'owner-supplied-ai-studio'
  | 'owner-supplied-ai-concept'
  | 'authorized-packshot'
  | 'requires-owner-provided-image'
  | 'awaiting-authorization';

export type MediaOriginKind =
  | 'genuine-and-ai-studio'
  | 'ai-studio-verified-sku'
  | 'ai-packaging-concept';

export type MediaClassification =
  | 'owner-supplied-packshot-and-ai-studio'
  | 'owner-supplied-ai-studio-render'
  | 'owner-supplied-ai-concept-pack'
  | 'unbranded-form-and-texture-reference'
  | 'authorized-product-packshot';

export const ORIGINALS_DROP_IN_DIRECTORY = 'public/assets/products/originals/';

export interface ProductMediaAsset {
  id: 'P001' | 'P002' | 'P003' | 'P004' | 'P005';
  primary: string;
  thumb: string;
  cutout: string;
  cutoutTransparent: string;
  detail: string;
  campaign: string;
  authenticOrigin: string | null;
  authenticOriginSpec: string | null;
  primarySize: { width: 960; height: 1200 };
  thumbSize: { width: 360; height: 450 };
  cutoutSize: { width: 720; height: 900 };
  campaignSize: { width: 1344; height: 840 };
  packShape: PackShape;
  formSummary: string;
  alt: string;
  detailAlt: string;
  cutoutAlt: string;
  authenticAlt: string | null;
  accentHex: string;
  softHex: string;
  mediaOriginKind: MediaOriginKind;
  visualOriginBadge: string;
  sourceOriginSummary: string;
  mediaClassification: MediaClassification;
  rightsStatus: MediaRightsStatus;
  genuinePhotoObtained: boolean;
  productIdentityVerified: boolean;
  supplierImageUrl: string;
  supplierAccessStatus: string;
  searchIndexObservation: string;
  priorPackObservation: string;
}

export const STOREFRONT_CAMPAIGN_MEDIA = {
  hero: {
    desktop: '/assets/hero/hero-v5-desktop.webp',
    mobile: '/assets/hero/hero-v5-mobile.webp',
    alt: 'Daisy Organic skincare collection arranged on sunlit pastel ceramic blocks including verified P001 Anti Pimple Cream, P002 De Pigmentation Cream, and extended AI concept vessels',
    note: 'Includes verified P001 & P002 packshot renders alongside AI packaging concept studies.',
  },
  collections: {
    faceCareDesktop: '/assets/collections/face-care-v5-desktop.webp',
    faceCareMobile: '/assets/collections/face-care-v5-mobile.webp',
    faceCareAlt:
      'Daisy Organic Face Care lineup featuring P001 Anti Pimple Cream, P002 De Pigmentation Cream, P003 Anti Acne Gel label render, P004 Spot Reducer Lotion AI pack concept, and extended range concepts',
    hairCareDesktop: '/assets/collections/hair-care-v5-desktop.webp',
    hairCareMobile: '/assets/collections/hair-care-v5-mobile.webp',
    hairCareAlt:
      'Daisy Organic Hair Care pairing featuring P005 Hair Fall Resistance Shampoo AI packaging concept and speculative Gentle Hair Conditioner concept',
  },
  editorial: {
    studioPodium: '/assets/campaigns/editorial-v5.webp',
    studioPodiumAlt:
      'Five-piece sunlit podium study showing P001 Anti Pimple Cream, P002 De Pigmentation Cream, AI Shampoo concept, and extended Serum and Moisturizer packaging studies',
  },
} as const;

export interface ExtendedConceptStudy {
  id: string;
  title: string;
  packNote: string;
  sourceFile: string;
  image: string;
  alt: string;
  accentHex: string;
  softHex: string;
  summary: string;
}

/**
 * Extended future-range AI packaging concepts supplied inside `public/assets/products/originals/`
 * (`33.png`, `44.png`, `55.png`). Strictly non-shoppable preview concepts outside the 5 Rupnagar SKUs.
 */
export const EXTENDED_CONCEPT_STUDIES: readonly ExtendedConceptStudy[] = [
  {
    id: 'CONCEPT-WASH',
    title: 'Daily Face Wash',
    packNote: '100 ml · AI Concept Study',
    sourceFile: '33.png',
    image: '/assets/campaigns/concept-face-wash.webp',
    alt: 'Daisy Organic Daily Face Wash 100 ml frosted botanical cleanser tube AI packaging concept',
    accentHex: '#435B3A',
    softHex: '#D5E5C3',
    summary:
      'Visual packaging direction from owner-supplied AI archive (33.png). Exploratory concept outside the verified 5-SKU catalogue.',
  },
  {
    id: 'CONCEPT-MOISTURIZER',
    title: 'Daily Moisturizer',
    packNote: 'Jar Study · AI Concept Study',
    sourceFile: '44.png',
    image: '/assets/campaigns/concept-moisturizer.webp',
    alt: 'Daisy Organic Daily Moisturizer matte lavender jar on sunlit travertine platform AI packaging concept',
    accentHex: '#59376B',
    softHex: '#E8D9F4',
    summary:
      'Soft-lilac sculptural jar direction from owner-supplied AI archive (44.png). Non-shoppable visual concept preview.',
  },
  {
    id: 'CONCEPT-SUNCARE',
    title: 'Daily Sun Care',
    packNote: '50 g · AI Concept Study',
    sourceFile: '55.png',
    image: '/assets/campaigns/concept-sun-care.webp',
    alt: 'Daisy Organic Daily Sun Care 50 g butter-yellow studio tube with fresh chamomile daisy AI packaging concept',
    accentHex: '#8A5A18',
    softHex: '#F8E9AC',
    summary:
      'Warm butter-yellow daylight tube concept from owner-supplied AI archive (55.png). Displayed strictly for brand direction preview.',
  },
] as const;

export interface SuppliedOriginalAuditRow {
  file: string;
  kind:
    | 'Genuine Supplier Packshot'
    | 'AI Studio Render (Existing SKU)'
    | 'AI Packaging Concept (Existing SKU)'
    | 'AI Campaign & Future Concept'
    | 'Excluded (Garbled / Duplicate)';
  targetSku: string;
  disposition: string;
}

export const SUPPLIED_ORIGINALS_AUDIT: readonly SuppliedOriginalAuditRow[] = [
  {
    file: '59-NDMuk5Obo...PeX.jpeg',
    kind: 'Genuine Supplier Packshot',
    targetSku: 'P001 · Anti Pimple Cream',
    disposition: 'Integrated as verified raw original (authentic-supplier.webp) alongside AI studio plates.',
  },
  {
    file: 'TfcLOhB8DatO...go1.jpeg',
    kind: 'Genuine Supplier Packshot',
    targetSku: 'P002 · De Pigmentation Cream',
    disposition: 'Integrated as verified raw original (authentic-supplier.webp) alongside AI studio plates.',
  },
  {
    file: 'image6.png',
    kind: 'AI Studio Render (Existing SKU)',
    targetSku: 'P001 · Anti Pimple Cream',
    disposition: 'Trimmed bottom-right watermark; integrated as white seamless packshot & thumbnail.',
  },
  {
    file: 'image7.png',
    kind: 'AI Studio Render (Existing SKU)',
    targetSku: 'P001 · Anti Pimple Cream',
    disposition: 'Trimmed corner mark; integrated as primary P001 sunlit arch studio visual.',
  },
  {
    file: 'image8.png',
    kind: 'AI Studio Render (Existing SKU)',
    targetSku: 'P002 · De Pigmentation Cream',
    disposition: 'Trimmed corner mark; integrated as white seamless packshot & thumbnail.',
  },
  {
    file: 'image9.png',
    kind: 'AI Studio Render (Existing SKU)',
    targetSku: 'P002 · De Pigmentation Cream',
    disposition: 'Trimmed corner mark; integrated as primary P002 blush-arch studio visual.',
  },
  {
    file: '11.png',
    kind: 'AI Studio Render (Existing SKU)',
    targetSku: 'P003 · Anti Acne Cream / Gel',
    disposition: 'Integrated as primary P003 studio visual & macro crop (renders ANTI ACNE GEL cyan tube label).',
  },
  {
    file: '22.png',
    kind: 'AI Packaging Concept (Existing SKU)',
    targetSku: 'P005 · Hair Fall Resistance Shampoo',
    disposition: 'Integrated with explicit AI Concept disclosure (reimagined 200 ml white pump vs prior dark bottle).',
  },
  {
    file: 'image2.png',
    kind: 'AI Campaign & Future Concept',
    targetSku: 'P004 + Face Care Collection',
    disposition: 'Extracted Spot Reducer Lotion pump assigned to P004 (AI concept); wide group serves Face Care banner.',
  },
  {
    file: 'image3.png',
    kind: 'AI Campaign & Future Concept',
    targetSku: 'P005 + Hair Care Collection',
    disposition: 'Integrated as Hair Care duo banner (pairing P005 shampoo concept with speculative conditioner).',
  },
  {
    file: 'image4.png',
    kind: 'AI Campaign & Future Concept',
    targetSku: 'Hero Flagship Campaign',
    disposition: 'Desktop & mobile hero crops (`hero-v5-desktop.webp`, `hero-v5-mobile.webp`).',
  },
  {
    file: 'image5.png',
    kind: 'AI Campaign & Future Concept',
    targetSku: 'Editorial Showcase + P001/P002 Campaign',
    disposition: 'Integrated in Animated Concept Showcase (editorial-v5.webp); minor shampoo 50 gm label slip noted.',
  },
  {
    file: '33.png',
    kind: 'AI Campaign & Future Concept',
    targetSku: 'CONCEPT · Daily Face Wash',
    disposition: 'Shown only in non-shoppable Concept Showcase (concept-face-wash.webp).',
  },
  {
    file: '44.png',
    kind: 'AI Campaign & Future Concept',
    targetSku: 'CONCEPT · Daily Moisturizer',
    disposition: 'Shown only in non-shoppable Concept Showcase (concept-moisturizer.webp).',
  },
  {
    file: '55.png',
    kind: 'AI Campaign & Future Concept',
    targetSku: 'CONCEPT · Daily Sun Care',
    disposition: 'Shown only in non-shoppable Concept Showcase (concept-sun-care.webp).',
  },
  {
    file: 'image.png',
    kind: 'Excluded (Garbled / Duplicate)',
    targetSku: 'Excluded from UI',
    disposition: 'Omitted from storefront because AI micro-text is garbled (Sorimuan, CO gm). Original untouched.',
  },
  {
    file: 'image1.png',
    kind: 'Excluded (Garbled / Duplicate)',
    targetSku: 'Excluded from UI',
    disposition: 'Byte-identical duplicate of image.png (MD5 91cd7482b40764f1e44dec06fdabfe9a). Original untouched.',
  },
] as const;

export const PRODUCT_MEDIA: Record<ProductMediaAsset['id'], ProductMediaAsset> = {
  P001: {
    id: 'P001',
    primary: '/assets/products/p001/studio-v5.webp',
    thumb: '/assets/products/p001/thumb-v5.webp',
    cutout: '/assets/products/p001/pack-v5.webp',
    cutoutTransparent: '/assets/products/p001/cutout-v6.webp',
    detail: '/assets/products/p001/pack-v5.webp',
    campaign: '/assets/products/p001/campaign-v5.webp',
    authenticOrigin: '/assets/products/p001/authentic-supplier.webp',
    authenticOriginSpec: '500×480 unedited JPEG (59-NDM...jpeg)',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Cream · White tube w/ magenta rings (RUPNAGAR)',
    alt: 'Daisy Organic Anti Pimple Cream 50 g white tube with magenta circle motif on sunlit pastel arch with fresh daisies',
    detailAlt: 'Clean studio seamless front view of Daisy Organic Anti Pimple Cream 50 g white tube (AI-upscaled from verified genuine packshot)',
    cutoutAlt: 'Clean white seamless front packshot of Daisy Organic Anti Pimple Cream 50 g tube',
    authenticAlt: 'Genuine low-resolution supplier packshot of Daisy Organic Anti Pimple Cream 50 g white tube (`59-NDM...jpeg`)',
    accentHex: '#A83978',
    softHex: '#F5C9DA',
    mediaOriginKind: 'genuine-and-ai-studio',
    visualOriginBadge: 'Genuine Pack + AI Studio',
    sourceOriginSummary: 'Owner-supplied raw supplier photo (59-...jpeg) paired with clean AI studio renders (image6.png, image7.png).',
    mediaClassification: 'owner-supplied-packshot-and-ai-studio',
    rightsStatus: 'owner-supplied-packshot',
    genuinePhotoObtained: true,
    productIdentityVerified: true,
    supplierImageUrl:
      'https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-organic-anti-pimple-cream-for-all-skin-type--986.jpg',
    supplierAccessStatus:
      'Owner supplied raw supplier packshot (59-...jpeg, 500×480) + AI studio enhancements (image6.png, image7.png); formal marketplace license paperwork noted as pending.',
    searchIndexObservation:
      'Matches authentic 50 g white tube labeled "Daisy Organic ANTI PIMPLE CREAM · For all skin type · RUPNAGAR" with magenta concentric circles.',
    priorPackObservation: '50 g white tube with purple-magenta circular graphics (genuine supplier photo obtained).',
  },
  P002: {
    id: 'P002',
    primary: '/assets/products/p002/studio-v5.webp',
    thumb: '/assets/products/p002/thumb-v5.webp',
    cutout: '/assets/products/p002/pack-v5.webp',
    cutoutTransparent: '/assets/products/p002/cutout-v6.webp',
    detail: '/assets/products/p002/pack-v5.webp',
    campaign: '/assets/products/p002/campaign-v5.webp',
    authenticOrigin: '/assets/products/p002/authentic-supplier.webp',
    authenticOriginSpec: '408×500 unedited JPEG (TfcLOh...jpeg)',
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Cream · White tube w/ magenta butterflies (RUPNAGAR)',
    alt: 'Daisy Organic De Pigmentation Cream 50 g white tube with magenta butterfly motif on ivory disc and pastel half-arches with daisies',
    detailAlt: 'Clean studio seamless front view of Daisy Organic De Pigmentation Cream 50 g white tube (AI-upscaled from verified genuine packshot)',
    cutoutAlt: 'Clean white seamless front packshot of Daisy Organic De Pigmentation Cream 50 g tube',
    authenticAlt: 'Genuine low-resolution supplier packshot of Daisy Organic De Pigmentation Cream 50 g white tube (`TfcLOh...jpeg`)',
    accentHex: '#59376B',
    softHex: '#E8D9F4',
    mediaOriginKind: 'genuine-and-ai-studio',
    visualOriginBadge: 'Genuine Pack + AI Studio',
    sourceOriginSummary: 'Owner-supplied raw supplier photo (TfcLOh...jpeg) paired with clean AI studio renders (image8.png, image9.png).',
    mediaClassification: 'owner-supplied-packshot-and-ai-studio',
    rightsStatus: 'owner-supplied-packshot',
    genuinePhotoObtained: true,
    productIdentityVerified: true,
    supplierImageUrl:
      'https://tiimg.tistatic.com/fp/1/007/758/daisy-organic-de-pigmentation-cream-for-all-skin-type--668.jpg',
    supplierAccessStatus:
      'Owner supplied raw supplier packshot (TfcLOh...jpeg, 408×500) + AI studio enhancements (image8.png, image9.png); formal marketplace license paperwork noted as pending.',
    searchIndexObservation:
      'Matches authentic 50 g white tube labeled "Daisy ORGANIC DE PIGMENTATION CREAM · For all skin type · RUPNAGAR" with magenta butterfly motif.',
    priorPackObservation: '50 g white tube with magenta butterfly graphics (genuine supplier photo obtained).',
  },
  P003: {
    id: 'P003',
    primary: '/assets/products/p003/studio-v5.webp',
    thumb: '/assets/products/p003/thumb-v5.webp',
    cutout: '/assets/products/p003/detail-v5.webp',
    cutoutTransparent: '/assets/products/p003/cutout-v6.webp',
    detail: '/assets/products/p003/detail-v5.webp',
    campaign: '/assets/products/p003/campaign-v5.webp',
    authenticOrigin: null,
    authenticOriginSpec: null,
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Cream / Gel (conflict) · AI studio Gel label render',
    alt: 'Daisy Organic Anti Acne Gel 50 g white tube with cyan circular motif on aqua ceramic pedestal with cooling water droplets (AI studio render)',
    detailAlt: 'Macro crop of AI studio tube label reading Daisy Organic ANTI ACNE GEL · 50 gm · RUPNAGAR',
    cutoutAlt: 'Studio render of 50 g white tube reading Anti Acne Gel with cyan circles',
    authenticAlt: null,
    accentHex: '#2E7784',
    softHex: '#DCF0F4',
    mediaOriginKind: 'ai-studio-verified-sku',
    visualOriginBadge: 'AI Studio · Gel Label Ref',
    sourceOriginSummary: 'Owner-supplied AI studio render (11.png) faithfully depicting the Gel-labeled cyan packaging; raw unedited photo still pending.',
    mediaClassification: 'owner-supplied-ai-studio-render',
    rightsStatus: 'owner-supplied-ai-studio',
    genuinePhotoObtained: false,
    productIdentityVerified: true,
    supplierImageUrl:
      'https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-daisy-organic-anti-acne-cream-for-all-skin-type--919.jpg',
    supplierAccessStatus:
      'Represented by owner-supplied AI studio render (11.png); direct raw supplier JPEG not yet in originals/.',
    searchIndexObservation:
      'Both prior search index and 11.png show "Daisy ORGANIC ANTI ACNE GEL · 50 gm · RUPNAGAR" with cyan circles — confirming Cream vs Gel format conflict.',
    priorPackObservation: '50 g white tube with cyan-blue circles; printed front label says Anti Acne Gel.',
  },
  P004: {
    id: 'P004',
    primary: '/assets/products/p004/studio-v5.webp',
    thumb: '/assets/products/p004/thumb-v5.webp',
    cutout: '/assets/products/p004/studio-v5.webp',
    cutoutTransparent: '/assets/products/p004/cutout-v6.webp',
    detail: '/assets/products/p004/campaign-v5.webp',
    campaign: '/assets/products/p004/campaign-v5.webp',
    authenticOrigin: null,
    authenticOriginSpec: null,
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'tube-50g',
    formSummary: '50 g Lotion / Cream · AI pump bottle packaging concept',
    alt: 'Daisy Organic Spot Reducer Lotion 50 g frosted lavender pump bottle extracted from pastel group campaign (AI packaging concept)',
    detailAlt: 'Pastel Face Care group composition showing Spot Reducer Lotion bottle beside P001, P002, and P003',
    cutoutAlt: 'Frosted lilac pump bottle labeled Spot Reducer Lotion 50 gm (AI packaging concept)',
    authenticAlt: null,
    accentHex: '#8A5A18',
    softHex: '#F8E9AC',
    mediaOriginKind: 'ai-packaging-concept',
    visualOriginBadge: 'AI Packaging Concept',
    sourceOriginSummary: 'AI packaging concept extracted cleanly from image2.png (frosted pump spray bottle vs original white dotted tube).',
    mediaClassification: 'owner-supplied-ai-concept-pack',
    rightsStatus: 'owner-supplied-ai-concept',
    genuinePhotoObtained: false,
    productIdentityVerified: true,
    supplierImageUrl:
      'https://tiimg.tistatic.com/fp/1/007/758/50-gram-pack-size-daisy-organic-spot-reducer-face-lotion-for-all-skin-type--828.jpg',
    supplierAccessStatus:
      'Represented by AI-generated frosted pump bottle concept (image2.png); genuine white tube photograph not yet supplied.',
    searchIndexObservation:
      'Prior search index showed a 50 g white tube with plum dots; supplied AI archive (image2.png) reimagines it as a 50 gm frosted mist pump.',
    priorPackObservation: 'Original listing shows 50 g white dotted tube; storefront currently displays owner-supplied AI pump concept.',
  },
  P005: {
    id: 'P005',
    primary: '/assets/products/p005/studio-v5.webp',
    thumb: '/assets/products/p005/thumb-v5.webp',
    cutout: '/assets/products/p005/studio-v5.webp',
    cutoutTransparent: '/assets/products/p005/cutout-v6.webp',
    detail: '/assets/products/p005/campaign-v5.webp',
    campaign: '/assets/products/p005/campaign-v5.webp',
    authenticOrigin: null,
    authenticOriginSpec: null,
    primarySize: { width: 960, height: 1200 },
    thumbSize: { width: 360, height: 450 },
    cutoutSize: { width: 720, height: 900 },
    campaignSize: { width: 1344, height: 840 },
    packShape: 'vessel-200ml',
    formSummary: '200 ml Shampoo / Oil (conflict) · AI pump packaging concept',
    alt: 'Daisy Organic Hair Fall Resistance Shampoo 200 ml white cylindrical pump bottle with botanical leaf band on sage stone (AI packaging concept)',
    detailAlt: 'Hair Care studio duo showing Hair Fall Resistance Shampoo pump alongside speculative conditioner concept (image3.png)',
    cutoutAlt: '200 ml white pump shampoo bottle labeled Hair Fall Resistance Shampoo · RUPNAGAR (AI packaging concept)',
    authenticAlt: null,
    accentHex: '#435B3A',
    softHex: '#D5E5C3',
    mediaOriginKind: 'ai-packaging-concept',
    visualOriginBadge: 'AI Packaging Concept',
    sourceOriginSummary: 'Owner-supplied AI packaging concept (22.png + image3.png) reimagining the 200 ml bottle as a white botanical pump; Shampoo vs Oil listing conflict unresolved.',
    mediaClassification: 'owner-supplied-ai-concept-pack',
    rightsStatus: 'owner-supplied-ai-concept',
    genuinePhotoObtained: false,
    productIdentityVerified: true,
    supplierImageUrl:
      'https://tiimg.tistatic.com/fp/1/007/758/daisy-organic-hair-fall-resistance-shampoo-pack-of-200ml-for-all-type-hair--735.jpg',
    supplierAccessStatus:
      'Represented by owner-supplied AI packaging concept (22.png); prior dark green bottle raw photo not yet supplied; Form: Oil conflict remains open.',
    searchIndexObservation:
      'Supplied 22.png depicts a 200 ml white botanical pump ("For healthy, strong hair · RUPNAGAR"); prior supplier index showed dark green/black 200 ml bottle with Form: Oil conflict.',
    priorPackObservation: 'AI white botanical pump concept integrated (22.png); unedited dark bottle photo & Form: Oil clarification still pending.',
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
  { productId: 'P004', xPct: 66.8, yPct: 48, note: '50 g · Lotion · AI pack concept' },
  { productId: 'P005', xPct: 83.5, yPct: 44, note: '200 ml · Shampoo / Oil · AI pack concept' },
] as const;

export function getProductMedia(id: string): ProductMediaAsset {
  return PRODUCT_MEDIA[(id in PRODUCT_MEDIA ? id : 'P001') as ProductMediaAsset['id']];
}
