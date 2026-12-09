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
    authenticOrigin: PRODUCT_MEDIA.P001.authenticOrigin,
    alt: PRODUCT_MEDIA.P001.alt,
    moodLabel: 'Petal Pink · Verified Supplier Pack & AI Studio',
    description:
      'Listed as a 50 g cream in carton packaging for pimples, blackheads, and whiteheads. Genuine supplier packshot (`59-...jpeg`) and AI studio views (`image6.png`, `image7.png`) are integrated below; full ingredients and usage directions await owner confirmation.',
    status: 'Genuine supplier packshot + AI studio enhancement',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Studio Scene',
        caption: 'Sunlit stone arch and daisy composition featuring the 50 g P001 tube (AI studio render)',
        src: PRODUCT_MEDIA.P001.primary,
        alt: PRODUCT_MEDIA.P001.alt,
      },
      {
        id: 'detail',
        label: 'Pack & Texture',
        caption: 'Clean white seamless front tube view showing printed RUPNAGAR concentric magenta rings',
        src: PRODUCT_MEDIA.P001.detail,
        alt: PRODUCT_MEDIA.P001.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Five-product podium composition showing P001 alongside verified & concept vessels',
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
    authenticOrigin: PRODUCT_MEDIA.P002.authenticOrigin,
    alt: PRODUCT_MEDIA.P002.alt,
    moodLabel: 'Soft Lilac · Verified Supplier Pack & AI Studio',
    description:
      'Listed as a 50 g day-and-night cream in supplier records. Genuine supplier photograph (`TfcLOh...jpeg`) and AI studio renders (`image8.png`, `image9.png`) show the magenta butterfly tube; complete INCI ingredients remain pending.',
    status: 'Genuine supplier packshot + AI studio enhancement',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Studio Scene',
        caption: 'Ivory disc and pastel arches framing the 50 g De Pigmentation Cream tube (AI studio render)',
        src: PRODUCT_MEDIA.P002.primary,
        alt: PRODUCT_MEDIA.P002.alt,
      },
      {
        id: 'detail',
        label: 'Pack & Texture',
        caption: 'Clean white seamless front tube view showing butterfly motif and RUPNAGAR mark',
        src: PRODUCT_MEDIA.P002.detail,
        alt: PRODUCT_MEDIA.P002.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Soft Lilac studio lineup framing P002 alongside companion treatments',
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
    authenticOrigin: null,
    alt: PRODUCT_MEDIA.P003.alt,
    moodLabel: 'Mist Aqua · AI Studio Render (`Anti Acne Gel` Label)',
    description:
      'Listed at 50 g for acne-prone skin. Both seller records ("Cream") and the printed tube face ("ANTI ACNE GEL") conflict — represented via owner-supplied AI studio render (`11.png`) while unedited photography awaits.',
    status: 'AI studio SKU render · Cream vs Gel unconfirmed',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Studio Scene',
        caption: 'AI studio render (`11.png`) on aqua ceramic podium with cooling droplets',
        src: PRODUCT_MEDIA.P003.primary,
        alt: PRODUCT_MEDIA.P003.alt,
      },
      {
        id: 'detail',
        label: 'Pack & Texture',
        caption: 'Detail crop showing printed `ANTI ACNE GEL · 50 gm · RUPNAGAR` front typography',
        src: PRODUCT_MEDIA.P003.detail,
        alt: PRODUCT_MEDIA.P003.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Mist Aqua collection panorama showing P003 in context with the range',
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
    concernLabel: 'Soothing Spot Care · AI Pack Concept',
    accentHex: PRODUCT_MEDIA.P004.accentHex,
    softHex: PRODUCT_MEDIA.P004.softHex,
    image: PRODUCT_MEDIA.P004.primary,
    thumb: PRODUCT_MEDIA.P004.thumb,
    cutout: PRODUCT_MEDIA.P004.cutout,
    detail: PRODUCT_MEDIA.P004.detail,
    campaign: PRODUCT_MEDIA.P004.campaign,
    authenticOrigin: null,
    alt: PRODUCT_MEDIA.P004.alt,
    moodLabel: 'Butter Yellow · AI Packaging Concept (Pump)',
    description:
      'Listed as a 50 g spot-reducer face lotion with conflicting ingredient summaries in supplier notes. Shown using the owner-supplied AI frosted pump bottle concept (`image2.png`) until an unedited product photo is provided.',
    status: 'AI packaging concept · Genuine packshot pending',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Concept Bottle',
        caption: 'AI packaging concept (`image2.png` center crop): 50 gm frosted lavender pump bottle',
        src: PRODUCT_MEDIA.P004.primary,
        alt: PRODUCT_MEDIA.P004.alt,
      },
      {
        id: 'detail',
        label: 'Lineup Texture',
        caption: 'Spot Reducer Lotion concept nestled in the pastel geometric Face Care lineup',
        src: PRODUCT_MEDIA.P004.detail,
        alt: PRODUCT_MEDIA.P004.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Full pastel arch Face Care lineup (`image2.png`)',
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
    concernLabel: 'Root Strength · AI Pack Concept',
    accentHex: PRODUCT_MEDIA.P005.accentHex,
    softHex: PRODUCT_MEDIA.P005.softHex,
    image: PRODUCT_MEDIA.P005.primary,
    thumb: PRODUCT_MEDIA.P005.thumb,
    cutout: PRODUCT_MEDIA.P005.cutout,
    detail: PRODUCT_MEDIA.P005.detail,
    campaign: PRODUCT_MEDIA.P005.campaign,
    authenticOrigin: null,
    alt: PRODUCT_MEDIA.P005.alt,
    moodLabel: 'Fresh Sage · AI Packaging Concept (200 ml Pump)',
    description:
      'Listed at 200 ml under Hair Fall Resistance Shampoo while seller specs also record Form: Oil. Displayed using the owner-supplied AI botanical pump concept (`22.png`) with clear disclosure.',
    status: 'AI packaging concept · Shampoo vs Oil unconfirmed',
    galleryPlates: [
      {
        id: 'primary',
        label: 'Concept Bottle',
        caption: 'AI packaging concept (`22.png`): 200 ml white pump bottle with botanical leaf band',
        src: PRODUCT_MEDIA.P005.primary,
        alt: PRODUCT_MEDIA.P005.alt,
      },
      {
        id: 'detail',
        label: 'Duo & Texture',
        caption: 'Fluted sage pedestal pairing P005 concept bottle with exploratory conditioner concept',
        src: PRODUCT_MEDIA.P005.detail,
        alt: PRODUCT_MEDIA.P005.detailAlt,
      },
      {
        id: 'campaign',
        label: 'Editorial',
        caption: 'Fresh Sage Hair Care campaign panorama (`image3.png`)',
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
