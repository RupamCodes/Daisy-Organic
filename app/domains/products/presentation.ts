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
    moodLabel: 'Petal Magenta · Botanical Cream Formulation',
    description:
      'A 50 g daily face cream formulated around clary sage to target blemishes, blackheads, and whiteheads. Complete ingredient declaration and official pack photography remain pending owner confirmation.',
    status: 'Packshot pending owner authorization',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Formulation',
        caption: 'Satin botanical cream swirl and magenta studio glass — official packshot pending authorization',
        src: PRODUCT_MEDIA.P001.primary,
        alt: PRODUCT_MEDIA.P001.alt,
      },
      {
        id: 'detail',
        label: 'Texture',
        caption: 'Close-up oil-free cream emulsion surface',
        src: PRODUCT_MEDIA.P001.detail,
        alt: PRODUCT_MEDIA.P001.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Petal Magenta wide studio presentation',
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
    moodLabel: 'Antique Rose · Luminous Emulsion',
    description:
      'A 50 g day-and-night face cream crafted for dark spots and uneven tone. Seller listing notes minerals and vitamin C; full INCI breakdown and approved claims await owner confirmation.',
    status: 'Ingredients & packshot pending confirmation',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Formulation',
        caption: 'Pearl cream ribbon and rose quartz — official packshot pending authorization',
        src: PRODUCT_MEDIA.P002.primary,
        alt: PRODUCT_MEDIA.P002.alt,
      },
      {
        id: 'detail',
        label: 'Texture',
        caption: 'Macro luminous cream texture on marble',
        src: PRODUCT_MEDIA.P002.detail,
        alt: PRODUCT_MEDIA.P002.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Antique Rose collection frame',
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
    moodLabel: 'Mineral Cyan · Gel & Cream Duality',
    description:
      'A 50 g calming face treatment for blemish-prone skin. Seller records list Cream whereas an earlier package observation identified Gel — preserved transparently as Cream / Gel until verified.',
    status: 'Cream vs Gel format pending verification',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Formulation',
        caption: 'Water-gel and emulsion study — Cream vs Gel format pending confirmation',
        src: PRODUCT_MEDIA.P003.primary,
        alt: PRODUCT_MEDIA.P003.alt,
      },
      {
        id: 'detail',
        label: 'Texture',
        caption: 'Translucent hydro-gel and emulsion texture close-up',
        src: PRODUCT_MEDIA.P003.detail,
        alt: PRODUCT_MEDIA.P003.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Mineral Cyan clarity studio frame',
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
    moodLabel: 'Deep Orchid · Velvet Lotion Texture',
    description:
      'A 50 g targeted spot-reducing face lotion presented in soft Deep Orchid daylight. Listing includes two conflicting botanical descriptions and unverified claims awaiting owner clearance.',
    status: 'Formula & packshot pending confirmation',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Formulation',
        caption: 'Whipped lotion in stoneware under Deep Orchid light — official packshot pending',
        src: PRODUCT_MEDIA.P004.primary,
        alt: PRODUCT_MEDIA.P004.alt,
      },
      {
        id: 'detail',
        label: 'Texture',
        caption: 'Lightweight emulsion swirl macro detail',
        src: PRODUCT_MEDIA.P004.detail,
        alt: PRODUCT_MEDIA.P004.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Deep Orchid Lotion studio panorama',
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
    moodLabel: 'Botanical Sage · Hair Ritual (Shampoo / Oil)',
    description:
      'A 200 ml hair-strengthening treatment. Marketplace title reads Shampoo whereas Form states Oil with undefined "Black Oil" — format and authentic bottle photography await owner confirmation.',
    status: 'Shampoo vs Oil format pending verification',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Botanical Study',
        caption: 'Frosted botanical glass vessels on travertine — Shampoo vs Oil pending confirmation',
        src: PRODUCT_MEDIA.P005.primary,
        alt: PRODUCT_MEDIA.P005.alt,
      },
      {
        id: 'detail',
        label: 'Texture',
        caption: 'Golden botanical hair essence bottle close-up',
        src: PRODUCT_MEDIA.P005.detail,
        alt: PRODUCT_MEDIA.P005.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Botanical Sage Hair Care studio composition',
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
