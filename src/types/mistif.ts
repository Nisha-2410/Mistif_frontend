export type SkinConcern =
  | "acne" | "dryness" | "dehydration" | "dullness" | "hyperpigmentation"
  | "redness" | "sensitivity" | "aging" | "fine-lines" | "oiliness"
  | "uneven-texture" | "pores" | "barrier" | "sun-protection";

export type SkinType = "oily" | "dry" | "combination" | "normal" | "sensitive";

export type Category =
  | "cleanser" | "toner" | "serum" | "moisturizer" | "sunscreen"
  | "exfoliant" | "mask" | "eye-care" | "oil";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  tagline: string;
  image: string;          // gradient placeholder key, e.g. "rose-1"
  price: number;          // USD
  size: string;           // "30ml"
  keyIngredients: string[];
  suitedFor: SkinType[];
  targets: SkinConcern[];
  avoidIf: string[];
  texture: string;
  finish: string;
  reviewSummary: string;
  rating: number;         // 0-5
  reviewCount: number;
  pros: string[];
  cons: string[];
}

export interface Recommendation {
  product: Product;
  matchScore: number;             // 0-100
  whyItFits: string;
  matchedConcerns: SkinConcern[];
}
