export const PRODUCT_STUDIES = [
  {
    id: 'P001',
    name: 'Anti Pimple Cream',
    category: 'Face',
    pack: '50 g',
    format: 'Cream',
    concerns: ['Breakouts', 'Blackheads', 'Whiteheads'],
    concernLabel: 'Breakouts · clarity',
    description: 'A 50 g face cream listed for pimples, blackheads and whiteheads. The seller describes a clary-sage based formula; the complete formula, directions and current pack remain pending owner confirmation.',
    status: 'Seller-listed research record',
  },
  {
    id: 'P002',
    name: 'De Pigmentation Cream',
    category: 'Face',
    pack: '50 g',
    format: 'Cream',
    concerns: ['Pigmentation', 'Dark spots', 'Uneven tone'],
    concernLabel: 'Tone · dark spots',
    description: 'A 50 g face cream listed for pigmentation and uneven tone. The listing names minerals and vitamin C but gives no complete formula. Fairness and “no side effects” language in the seller copy is not repeated here.',
    status: 'Formula conflict · confirmation required',
  },
  {
    id: 'P003',
    name: 'Anti Acne Cream / Gel',
    category: 'Face',
    pack: '50 g',
    format: 'Cream / Gel',
    concerns: ['Acne', 'Spots', 'Redness', 'Oiliness'],
    concernLabel: 'Cream vs gel · clarification pending',
    description: 'A 50 g face product caught between two identities: the listing says cream, while a prior observation of the pack says gel. The format, full formula and label copy must be confirmed before this product can be shown as final.',
    status: 'Format conflict · confirmation required',
  },
  {
    id: 'P004',
    name: 'Spot Reducer Face Lotion',
    category: 'Face',
    pack: '50 g',
    format: 'Lotion',
    concerns: ['Spots', 'Blemishes', 'Redness'],
    concernLabel: 'Spots · blemishes',
    description: 'A 50 g face lotion listed for spots and blemishes. The listing contains two conflicting ingredient sentences and no shelf life. Regulatory classification and the complete formula remain pending.',
    status: 'Ingredient conflict · confirmation required',
  },
  {
    id: 'P005',
    name: 'Hair Fall Resistance Shampoo',
    category: 'Hair',
    pack: '200 ml',
    format: 'Shampoo / Oil',
    concerns: ['Hair fall', 'Hair strength'],
    concernLabel: 'Hair · shampoo vs oil',
    description: 'A 200 ml hair product listed as a shampoo, with an “Oil” form field in the same listing. The format, formula and the meaning of “Black Oil” are unresolved. No packaging observation exists.',
    status: 'Format conflict · confirmation required',
  },
] as const;

export type ProductStudy = (typeof PRODUCT_STUDIES)[number];
export type ProductStudyID = ProductStudy['id'];

export function getProductStudy(id: string): ProductStudy {
  return PRODUCT_STUDIES.find((study) => study.id === id) ?? PRODUCT_STUDIES[0];
}
