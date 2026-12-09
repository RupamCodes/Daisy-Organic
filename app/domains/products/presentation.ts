import { PRODUCT_MEDIA } from './media';

export interface ProductGalleryPlate {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
  isCutout?: boolean;
}

export const PRODUCT_STUDIES = [
  {
    id: 'P001',
    name: 'Anti Pimple Cream',
    category: 'Face Care',
    pack: '50 g',
    format: 'Cream',
    concerns: ['Breakouts', 'Blackheads', 'Whiteheads'],
    concernLabel: 'Blemish Clarity · Face Care',
    accentHex: PRODUCT_MEDIA.P001.accentHex,
    softHex: PRODUCT_MEDIA.P001.softHex,
    image: PRODUCT_MEDIA.P001.primary,
    thumb: PRODUCT_MEDIA.P001.thumb,
    cutout: PRODUCT_MEDIA.P001.cutout,
    detail: PRODUCT_MEDIA.P001.detail,
    campaign: PRODUCT_MEDIA.P001.campaign,
    alt: PRODUCT_MEDIA.P001.alt,
    moodLabel: 'Petal Pink · Daily Face Cream Study',
    description:
      'Listed as a 50 g cream in carton packaging for pimples, blackheads, and whiteheads. Full ingredients, usage directions, and official packaging photographs await owner confirmation.',
    status: 'Packshot pending owner authorization',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Texture Study',
        caption: 'Whipped cream texture visual — official packshot pending authorization',
        src: PRODUCT_MEDIA.P001.primary,
        alt: PRODUCT_MEDIA.P001.alt,
      },
      {
        id: 'detail',
        label: 'Texture',
        caption: 'Macro cream emulsion surface study',
        src: PRODUCT_MEDIA.P001.detail,
        alt: PRODUCT_MEDIA.P001.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Petal Pink concept composition',
        src: PRODUCT_MEDIA.P001.campaign,
        alt: PRODUCT_MEDIA.P001.alt,
      },
    ],
  },
  {
    id: 'P002',
    name: 'De Pigmentation Cream',
    category: 'Face Care',
    pack: '50 g',
    format: 'Cream',
    concerns: ['Pigmentation', 'Dark spots', 'Uneven tone'],
    concernLabel: 'Radiant Tone · Face Care',
    accentHex: PRODUCT_MEDIA.P002.accentHex,
    softHex: PRODUCT_MEDIA.P002.softHex,
    image: PRODUCT_MEDIA.P002.primary,
    thumb: PRODUCT_MEDIA.P002.thumb,
    cutout: PRODUCT_MEDIA.P002.cutout,
    detail: PRODUCT_MEDIA.P002.detail,
    campaign: PRODUCT_MEDIA.P002.campaign,
    alt: PRODUCT_MEDIA.P002.alt,
    moodLabel: 'Soft Lilac · Pearl Cream Study',
    description:
      'Listed as a 50 g day-and-night cream in supplier records. Marketplace entries mention minerals and Vitamin C without a full ingredient list; official pack photos and verified claims remain pending.',
    status: 'Ingredients & packshot pending confirmation',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Texture Study',
        caption: 'Pearl cream ribbon close-up — official packshot pending authorization',
        src: PRODUCT_MEDIA.P002.primary,
        alt: PRODUCT_MEDIA.P002.alt,
      },
      {
        id: 'detail',
        label: 'Texture',
        caption: 'Luminous cream emulsion on blush stone',
        src: PRODUCT_MEDIA.P002.detail,
        alt: PRODUCT_MEDIA.P002.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Soft Lilac collection frame',
        src: PRODUCT_MEDIA.P002.campaign,
        alt: PRODUCT_MEDIA.P002.alt,
      },
    ],
  },
  {
    id: 'P003',
    name: 'Anti Acne Cream / Gel',
    category: 'Face Care',
    pack: '50 g',
    format: 'Cream / Gel',
    concerns: ['Acne', 'Spots', 'Redness', 'Oiliness'],
    concernLabel: 'Pore Clarity · Format Unconfirmed',
    accentHex: PRODUCT_MEDIA.P003.accentHex,
    softHex: PRODUCT_MEDIA.P003.softHex,
    image: PRODUCT_MEDIA.P003.primary,
    thumb: PRODUCT_MEDIA.P003.thumb,
    cutout: PRODUCT_MEDIA.P003.cutout,
    detail: PRODUCT_MEDIA.P003.detail,
    campaign: PRODUCT_MEDIA.P003.campaign,
    alt: PRODUCT_MEDIA.P003.alt,
    moodLabel: 'Mist Aqua · Gel & Cream Duality',
    description:
      'Listed at 50 g for acne-prone skin. Supplier text says Cream while the search-indexed tube label reads Anti Acne Gel — preserved transparently as Cream / Gel pending confirmation.',
    status: 'Cream vs Gel format pending verification',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Texture Study',
        caption: 'Gel & cream duality texture study — Cream vs Gel pending confirmation',
        src: PRODUCT_MEDIA.P003.primary,
        alt: PRODUCT_MEDIA.P003.alt,
      },
      {
        id: 'detail',
        label: 'Texture',
        caption: 'Clear cooling gel droplets and cream swirl close-up',
        src: PRODUCT_MEDIA.P003.detail,
        alt: PRODUCT_MEDIA.P003.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Mist Aqua clarity studio composition',
        src: PRODUCT_MEDIA.P003.campaign,
        alt: PRODUCT_MEDIA.P003.alt,
      },
    ],
  },
  {
    id: 'P004',
    name: 'Spot Reducer Face Lotion',
    category: 'Face Care',
    pack: '50 g',
    format: 'Lotion',
    concerns: ['Spots', 'Blemishes', 'Redness'],
    concernLabel: 'Soothing Spot Care · Face Care',
    accentHex: PRODUCT_MEDIA.P004.accentHex,
    softHex: PRODUCT_MEDIA.P004.softHex,
    image: PRODUCT_MEDIA.P004.primary,
    thumb: PRODUCT_MEDIA.P004.thumb,
    cutout: PRODUCT_MEDIA.P004.cutout,
    detail: PRODUCT_MEDIA.P004.detail,
    campaign: PRODUCT_MEDIA.P004.campaign,
    alt: PRODUCT_MEDIA.P004.alt,
    moodLabel: 'Butter Yellow · Light Lotion Study',
    description:
      'Listed as a 50 g spot-reducer face lotion. Seller text contains two unverified ingredient descriptions; complete ingredient facts and official tube photography remain pending owner confirmation.',
    status: 'Formula & packshot pending confirmation',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Texture Study',
        caption: 'Lotion swirl on sunlit butter-yellow and lilac ceramic — official packshot pending',
        src: PRODUCT_MEDIA.P004.primary,
        alt: PRODUCT_MEDIA.P004.alt,
      },
      {
        id: 'detail',
        label: 'Texture',
        caption: 'Smooth skincare lotion macro detail',
        src: PRODUCT_MEDIA.P004.detail,
        alt: PRODUCT_MEDIA.P004.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Pastel geometric lotion panorama',
        src: PRODUCT_MEDIA.P004.campaign,
        alt: PRODUCT_MEDIA.P004.alt,
      },
    ],
  },
  {
    id: 'P005',
    name: 'Hair Fall Resistance Shampoo',
    category: 'Hair Care',
    pack: '200 ml',
    format: 'Shampoo / Oil',
    concerns: ['Hair fall', 'Hair strength'],
    concernLabel: 'Root Strength · Format Unconfirmed',
    accentHex: PRODUCT_MEDIA.P005.accentHex,
    softHex: PRODUCT_MEDIA.P005.softHex,
    image: PRODUCT_MEDIA.P005.primary,
    thumb: PRODUCT_MEDIA.P005.thumb,
    cutout: PRODUCT_MEDIA.P005.cutout,
    detail: PRODUCT_MEDIA.P005.detail,
    campaign: PRODUCT_MEDIA.P005.campaign,
    alt: PRODUCT_MEDIA.P005.alt,
    moodLabel: 'Fresh Sage · Hair Care Study',
    description:
      'Listed at 200 ml under Hair Fall Resistance Shampoo while seller specifications also note Form: Oil. Verified bottle photography and ingredient details await owner confirmation.',
    status: 'Shampoo vs Oil format pending verification',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Campaign Study',
        caption: 'Glossy hair and cleansing micro-bubbles on Fresh Sage backdrop — official bottle photo pending',
        src: PRODUCT_MEDIA.P005.primary,
        alt: PRODUCT_MEDIA.P005.alt,
      },
      {
        id: 'detail',
        label: 'Texture',
        caption: 'Sparkling water and hair movement detail',
        src: PRODUCT_MEDIA.P005.detail,
        alt: PRODUCT_MEDIA.P005.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Fresh Sage Hair Care campaign panorama',
        src: PRODUCT_MEDIA.P005.campaign,
        alt: PRODUCT_MEDIA.P005.alt,
      },
    ],
  },
] as const;

export type ProductStudy = (typeof PRODUCT_STUDIES)[number];
export type ProductStudyID = ProductStudy['id'];

export function getProductStudy(id: string): ProductStudy {
  return PRODUCT_STUDIES.find((study) => study.id === id) ?? PRODUCT_STUDIES[0];
}
