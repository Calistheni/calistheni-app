type FoodResultPresentation = {
  isLocal?: boolean;
  provider?: "FINELI" | "USDA" | "OPEN_FOOD_FACTS";
  source?: string;
  verificationStatus?: string;
  contributionStatus?: string | null;
  foodType?: "GENERIC" | "BRANDED";
  brandName?: string | null;
  searchMetadata?: { isBranded: boolean };
};

const PLACEHOLDER_BRANDS = new Set([
  "not a branded item",
  "n/a",
  "na",
  "unknown",
  "generic",
]);

function normalizedDisplayText(value: string) {
  return value.trim().toLocaleLowerCase().replaceAll(/\s+/g, " ");
}

/** Returns a real brand suitable for display, never a provider placeholder. */
export function meaningfulFoodBrand(brandName: string | null | undefined, foodName?: string | null) {
  const value = brandName?.trim();
  if (!value) return null;
  const normalizedBrand = normalizedDisplayText(value);
  if (PLACEHOLDER_BRANDS.has(normalizedBrand)) return null;
  if (foodName && normalizedBrand === normalizedDisplayText(foodName)) return null;
  return value;
}

/** Returns the provider's product page only when the photo path agrees with the food barcode. */
export function openFoodFactsPhotoSource(imageUrl: string | null, barcode: string | null) {
  if (!imageUrl || !barcode || !/^\d{8,14}$/.test(barcode)) return null;

  try {
    const image = new URL(imageUrl);
    const productImagePath = /^\/images\/products\/((?:\d{3}\/){3}\d{3,5}|\d{8,14})\/[^/]+$/;
    const imageBarcode = productImagePath.exec(image.pathname)?.[1].replaceAll("/", "");
    if (image.origin === "https://images.openfoodfacts.org" && imageBarcode === barcode) {
      return `https://world.openfoodfacts.org/product/${barcode}`;
    }
  } catch {
    return null;
  }

  return null;
}

/** User-facing classification only; provider identity remains available in result metadata. */
export function foodResultClassification(food: FoodResultPresentation) {
  if (food.source === "USER") {
    if (food.contributionStatus === "PENDING") return "Your contribution · Pending";
    return food.verificationStatus === "UNVERIFIED"
      ? "Community · Unverified"
      : "Community food";
  }
  if (food.isLocal) return "Saved food";
  if (food.provider === "FINELI") return "Generic food";
  if (food.provider === "OPEN_FOOD_FACTS") return "Packaged product";
  if (food.provider === "USDA") {
    if (food.searchMetadata) return food.searchMetadata.isBranded ? "Packaged product" : "Generic food";
    return food.foodType === "BRANDED" || Boolean(meaningfulFoodBrand(food.brandName)) ? "Packaged product" : "Generic food";
  }
  return "Food result";
}
