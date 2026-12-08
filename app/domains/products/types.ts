export interface ProductFormat {
  listed: string;
  observed?: string | null;
  conflict: boolean;
  note: string;
}

export interface ProductPackSize {
  value: number;
  unit: 'g' | 'ml';
}

export interface ProductClaim {
  text: string;
  type:
    | 'efficacy'
    | 'efficacy-and-complexion'
    | 'efficacy-and-safety'
    | 'usage'
    | 'formula'
    | 'formula-and-sensory'
    | 'formula-and-efficacy'
    | 'formula-conflict'
    | 'regulatory-and-formula';
  verified: boolean;
}

export interface ProductPrice {
  amountMinor: number;
  currency: 'INR';
  type: 'wholesale-listing' | 'synthetic-demo' | 'pending';
  mrp: number | null;
  moq: number;
  moqUnit: string;
  availabilityLabel: string;
  availabilityVerified: boolean;
  priceType: 'wholesale-listing' | 'synthetic-demo' | 'pending';
  availabilityVerificationStatus: string;
}

export interface ProductSupply {
  supplyAbility: string;
  deliveryTime: string;
  mainDomesticMarket: string;
  packagingDetails: string;
  sampleAvailable: boolean | null;
}

export interface ProductImage {
  url: string;
  alt: string;
  rightsStatus: 'unlicensed-supplier-image' | 'blocked-tls' | 'license-pending' | 'placeholder' | 'authorized-photography-pending';
  inspectionStatus: 'allowed' | 'blocked-tls' | 'pending';
}

export interface ProductPackaging {
  colorField?: string | null;
  colorCode?: string | null;
  colorMeaning: string;
  packagingDetails: string;
}

export interface ProductPackagingAppearance {
  description: string;
  source: string;
  verified: boolean;
  note: string;
}

export interface ProductVerification {
  ingredients: string;
  directions: string;
  claims: string;
  availability: string;
  packagingAppearance: string;
  imageRights: string;
}

export interface ProductResearchConfidence {
  level: 'low' | 'medium' | 'high';
  identity: 'low' | 'medium' | 'high';
  packSize: 'low' | 'medium' | 'high';
  price: 'low' | 'medium' | 'high';
  format: 'low' | 'medium' | 'high';
  packagingAppearance: 'low' | 'medium' | 'high';
  formula: 'low' | 'medium' | 'high';
  rationale: string;
}

export interface ProductIngredients {
  sellerReported: string[];
  fullInci?: string | null;
  verified: boolean;
  conflictNote?: string | null;
}

export interface Product {
  id: string;
  slug: string;
  displayName: string;
  listingTitle: string;
  aliases?: string[];
  category: 'face-treatment' | 'hair-care' | 'body-care';
  concernTags: string[];
  format: ProductFormat;
  packSize: ProductPackSize;
  price: ProductPrice;
  supply: ProductSupply;
  claims: ProductClaim[];
  ingredients: ProductIngredients;
  directions?: string | null;
  certifications?: string | null;
  packaging: ProductPackaging;
  shelfLife?: string | null;
  images: ProductImage[];
  provenance: {
    sourceId: string;
    sourceType: string;
    retrieved: string;
  };
  publishable: boolean;
  unknowns: string[];
  sourceUrl: string;
  researchDate: string;
  observedPackagingName?: string | null;
  packagingAppearance: ProductPackagingAppearance;
  verification: ProductVerification;
  conflictingInformation: string[];
  researchConfidence: ProductResearchConfidence;
  ownerConfirmationRequired: string[];
  originalImageUrl: string;
}

export type ProductID = 'P001' | 'P002' | 'P003' | 'P004' | 'P005';
export type ProductSlug =
  | 'daisy-organic-anti-pimple-cream'
  | 'daisy-organic-de-pigmentation-cream'
  | 'daisy-organic-anti-acne-cream'
  | 'daisy-organic-spot-reducer-face-lotion'
  | 'daisy-organic-hair-fall-resistance-shampoo';
export type Category = 'face-treatment' | 'hair-care' | 'body-care';

import { z } from 'zod';

export const ProductIDSchema = z.enum(['P001', 'P002', 'P003', 'P004', 'P005']);

export const ProductSchema: z.ZodType<Product> = z.object({
  id: z.string(),
  slug: z.string(),
  displayName: z.string(),
  listingTitle: z.string(),
  aliases: z.array(z.string()).optional(),
  category: z.enum(['face-treatment', 'hair-care', 'body-care']),
  concernTags: z.array(z.string()),
  format: z.object({
    listed: z.string(),
    observed: z.string().nullish(),
    conflict: z.boolean(),
    note: z.string(),
  }),
  packSize: z.object({ value: z.number(), unit: z.enum(['g', 'ml']) }),
  price: z.object({
    amountMinor: z.number(),
    currency: z.literal('INR'),
    type: z.string(),
    mrp: z.number().nullish(),
    moq: z.number(),
    moqUnit: z.string(),
    availabilityLabel: z.string(),
    availabilityVerified: z.boolean(),
    priceType: z.string(),
    availabilityVerificationStatus: z.string(),
  }),
  supply: z.object({
    supplyAbility: z.string(),
    deliveryTime: z.string(),
    mainDomesticMarket: z.string(),
    packagingDetails: z.string(),
    sampleAvailable: z.boolean().nullish(),
  }),
  claims: z.array(z.object({
    text: z.string(),
    type: z.string(),
    verified: z.boolean(),
  })),
  ingredients: z.object({
    sellerReported: z.array(z.string()),
    fullInci: z.string().nullish(),
    verified: z.boolean(),
    conflictNote: z.string().nullish(),
  }),
  directions: z.string().nullish(),
  certifications: z.string().nullish(),
  packaging: z.object({
    colorField: z.string().nullish(),
    colorCode: z.string().nullish(),
    colorMeaning: z.string(),
    packagingDetails: z.string(),
  }),
  shelfLife: z.string().nullish(),
  images: z.array(z.object({
    url: z.string(),
    alt: z.string(),
    rightsStatus: z.string(),
    inspectionStatus: z.string(),
  })),
  provenance: z.object({
    sourceId: z.string(),
    sourceType: z.string(),
    retrieved: z.string(),
  }),
  publishable: z.boolean(),
  unknowns: z.array(z.string()),
  sourceUrl: z.string(),
  researchDate: z.string(),
  observedPackagingName: z.string().nullish(),
  packagingAppearance: z.object({
    description: z.string(),
    source: z.string(),
    verified: z.boolean(),
    note: z.string(),
  }),
  verification: z.object({
    ingredients: z.string(),
    directions: z.string(),
    claims: z.string(),
    availability: z.string(),
    packagingAppearance: z.string(),
    imageRights: z.string(),
  }),
  conflictingInformation: z.array(z.string()),
  researchConfidence: z.object({
    level: z.string(),
    identity: z.string(),
    packSize: z.string(),
    price: z.string(),
    format: z.string(),
    packagingAppearance: z.string(),
    formula: z.string(),
    rationale: z.string(),
  }),
  ownerConfirmationRequired: z.array(z.string()),
  originalImageUrl: z.string(),
}) as unknown as z.ZodType<Product>;