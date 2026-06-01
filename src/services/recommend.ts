import type { Product, Recommendation, SkinConcern, SkinType } from "@/types/mistif";

const API_BASE =
  import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "http://localhost:5000" : "https://mistif-backend.onrender.com");
const CACHE_KEY = "mistif-product-cache";

type BackendProduct = {
  id: string;
  title: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewCount: number;
  whyForYou: string;
  pros: string[];
  cons: string[];
  category: string;
  subcategory?: string;
  description?: string;
  specs?: Record<string, string>;
  tags?: string[];
  concerns?: string[];
  ingredients?: string[];
  reviewSummary?: string;
  matchScore?: number;
  matchReason?: string;
};

type CompareCache = Record<string, Product>;

function normalizeConcern(value: string): SkinConcern | null {
  const normalized = value.toLowerCase().replace(/\s+/g, "-");
  const allowed: SkinConcern[] = [
    "acne",
    "dryness",
    "dehydration",
    "dullness",
    "hyperpigmentation",
    "redness",
    "sensitivity",
    "aging",
    "fine-lines",
    "oiliness",
    "uneven-texture",
    "pores",
    "barrier",
    "sun-protection",
  ];

  if (allowed.includes(normalized as SkinConcern)) return normalized as SkinConcern;
  if (normalized === "dark-spots" || normalized === "pigmentation") return "hyperpigmentation";
  if (normalized === "blackheads" || normalized === "congestion") return "pores";
  if (normalized === "texture") return "uneven-texture";
  return null;
}

function normalizeSkinType(value: string): SkinType[] {
  const normalized = value.toLowerCase();
  const matches: SkinType[] = [];
  if (normalized.includes("oily")) matches.push("oily");
  if (normalized.includes("dry")) matches.push("dry");
  if (normalized.includes("combination")) matches.push("combination");
  if (normalized.includes("normal")) matches.push("normal");
  if (normalized.includes("sensitive")) matches.push("sensitive");
  return matches;
}

function deriveImageKey(id: string) {
  const palette = ["rose-1", "rose-2", "blush-1", "blush-2", "nude-1", "nude-2", "gold-1"];
  const seed = Array.from(id).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return palette[seed % palette.length];
}

function readCache(): CompareCache {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    return raw ? (JSON.parse(raw) as CompareCache) : {};
  } catch {
    return {};
  }
}

function writeCache(products: Product[]) {
  if (typeof window === "undefined") return;
  const existing = readCache();
  const merged = { ...existing };
  for (const product of products) {
    merged[product.id] = product;
  }
  window.sessionStorage.setItem(CACHE_KEY, JSON.stringify(merged));
}

function mapBackendProduct(product: BackendProduct): Product {
  const suitedFor = normalizeSkinType(Object.values(product.specs || {}).join(" "));
  const targets = (product.concerns || [])
    .map((concern) => normalizeConcern(concern))
    .filter(Boolean) as SkinConcern[];
  const ingredientList = Array.isArray(product.ingredients) && product.ingredients.length
    ? product.ingredients
    : String(product.specs?.keyIngredients || "")
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean);

  return {
    id: product.id,
    name: product.title,
    brand: product.brand,
    category: (product.subcategory || product.category || "serum") as Product["category"],
    tagline: product.matchReason || product.description || "A curated recommendation for your skincare needs.",
    image: product.image?.startsWith("/") || product.image?.startsWith("http")
      ? product.image
      : deriveImageKey(product.id),
    price: product.price,
    size: product.specs?.volume || product.specs?.size || "Standard size",
    keyIngredients: ingredientList.slice(0, 4),
    suitedFor: suitedFor.length ? suitedFor : ["normal", "combination"],
    targets: targets.length ? targets : ["dullness"],
    avoidIf: product.cons || [],
    texture: product.specs?.texture || "Refined texture",
    finish: (product.tags || []).slice(0, 2).join(", ") || "Balanced finish",
    reviewSummary: product.reviewSummary || product.whyForYou,
    rating: product.rating,
    reviewCount: product.reviewCount,
    pros: product.pros || [],
    cons: product.cons || [],
  };
}

function mapRecommendation(product: BackendProduct): Recommendation {
  return {
    product: mapBackendProduct(product),
    matchScore: product.matchScore || 78,
    whyItFits: product.whyForYou || product.matchReason || "A strong fit for your needs.",
    matchedConcerns: (product.concerns || [])
      .map((concern) => normalizeConcern(concern))
      .filter(Boolean) as SkinConcern[],
  };
}

export async function getRecommendations(query: string): Promise<Recommendation[]> {
  const q = query.trim() || "gentle skincare for balanced glow";
  const res = await fetch(`${API_BASE}/compare?query=${encodeURIComponent(q)}`);
  if (!res.ok) {
    throw new Error("Failed to fetch recommendations");
  }

  const data = await res.json();
  const recommendations = ((data.products || []) as BackendProduct[]).map(mapRecommendation);
  writeCache(recommendations.map((item) => item.product));
  return recommendations;
}

export function getProductsByIds(ids: string[]): Product[] {
  const cache = readCache();
  return ids.map((id) => cache[id]).filter(Boolean);
}
