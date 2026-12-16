import raw from "@/data/catalog.json";
import { cardLowFromCanBreaks, cardLowFromQuantityBreaks } from "@/lib/money";
import type { CanBreaks, CanTier, Pricing } from "@/lib/pricing";

export type CategoryId =
  | "construction"
  | "forestry"
  | "line"
  | "colours"
  | "accessories"
  | "flags"
  | "stakes";

export type Variant = {
  id: string;
  sku?: string;
  name: string;
  swatch: string;
  image?: string;
  imageAlt?: string;
  volume?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  brand: "SOPPEC" | "MB1Call";
  source: "soppec-2027" | "mb1call-2026" | "mb1call-2027";
  inSoppecList: boolean;
  pricingGroup: string;
  pricingGroupLabel: string;
  summary: string;
  callouts: string[];
  packSummary: string;
  unitLabel: string;
  priceNote: string;
  sectionId: string;
  image?: string;
  imageAlt?: string;
  sheetHref?: string;
  sheetLabel?: string;
  badge?: string;
  pricing: Pricing;
  variants: Variant[];
};

export type Category = {
  id: CategoryId;
  href: string;
  navLabel: string;
  title: string;
  summary: string;
  pageLead?: string;
  image?: string;
  imageAlt?: string;
};

export const categories: readonly Category[] = [
  {
    id: "construction",
    href: "/marking-paint",
    navLabel: "Construction & Utility",
    title: "Construction & Utility marking",
    summary:
      "SOPPEC inverted marking paint for construction, surveying, utilities and roadworks. Fluorescent and standard colours, including Fluo TP, Pro Marker and Ideal Spray.",
    image: "/media/paint/2027/construction.png",
    imageAlt: "2027 SOPPEC construction marking cans: S-Mark, Fluo TP, Pro Marker and Ideal Spray",
  },
  {
    id: "forestry",
    href: "/forestry",
    navLabel: "Forestry",
    title: "Forestry marking paint",
    summary:
      "SOPPEC forestry aerosols: Fluo Marker, Strong Marker, Standard Marker and WLT Marker.",
    image: "/media/paint/2027/forestry.png",
    imageAlt: "2027 SOPPEC forestry cans: Standard Marker, Fluo Marker, Strong Marker, and WLT Marker",
  },
  {
    id: "line",
    href: "/line-marking",
    navLabel: "Line marking",
    title: "Line marking",
    summary: "SOPPEC Tracing - Line Tracer line-marking paint in 500 ml cans.",
    pageLead:
      "SOPPEC Tracing - Line Tracer is a 500 ml line-marking paint for indoor and outdoor layout in low-traffic areas: warehouses, sports grounds, cycle paths and parkades. Colours: white, blue, black, red, green and yellow. Apply between +5 and 30 degrees C. Use it with a spray handle or the line-marking trolley and duo wand on the accessories page.",
    image: "/media/paint/2027/tracing.png",
    imageAlt: "2027 SOPPEC Tracing - Line Tracer 500 ml line-marking can",
  },
  {
    id: "colours",
    href: "/colours",
    navLabel: "Coatings & Primers",
    title: "Coatings & Primers",
    summary:
      "RAL Premium touch-up colours, Galva zinc coatings, and Primer 500 ml.",
    image: "/media/paint/2027/colours.png",
    imageAlt: "2027 SOPPEC RAL 1003 touch-up can and Galva Zinc Matte 97% can",
  },
  {
    id: "accessories",
    href: "/accessories",
    navLabel: "Accessories",
    title: "Marking accessories",
    summary:
      "A marking wand, spray handles, a spray gun and a four-wheel line-marking trolley. The duo wand has a listed price. Items without a listed price can be added to your order, and we confirm the price before anything ships.",
    image: "/media/soppec/duo-wand.png",
    imageAlt: "SOPPEC Duo marking wand",
  },
  {
    id: "flags",
    href: "/pin-flags",
    navLabel: "Pin flags",
    title: "Pin flags for construction, surveying and utility marking",
    summary:
      "Pin flags in six colours on a 21-inch or 30-inch staff, with a 4 × 5-inch flag. Sold by the bundle of 100 or the case of 10 bundles. Ethically sourced.",
    pageLead:
      "Pin flags in six colours: pink, orange, red, yellow, green and blue. Choose a 21-inch or 30-inch staff with a 4 × 5-inch flag. Our pin flags are ethically sourced. Pin flags are not SOPPEC products. They can go on the same order and the same pallet as your SOPPEC paint.",
    image: "/media/flags/orange.png",
    imageAlt: "Orange survey pin flag",
  },
  {
    id: "stakes",
    href: "/survey-stakes",
    navLabel: "Survey stakes",
    title: "Wooden survey stakes (lath)",
    summary:
      "Wooden survey lath in 24-inch and 48-inch lengths, in bundles of 50. The 48-inch length is also available pink-dipped.",
    pageLead:
      "Wooden survey stakes, also called lath, in 24-inch and 48-inch lengths. Each stake is 5/8 by 1 1/2 inches and sold in bundles of 50. Only the 48-inch length comes pink-dipped. Our survey stakes are made by a local carpentry shop. They are not SOPPEC products.",
    image: "/media/stakes/selection.png",
    imageAlt: "Wooden survey stakes with pink-dipped ends",
  },
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function breaks(value: unknown): CanBreaks {
  if (!isRecord(value)) throw new Error("Price breaks are missing.");
  const required = ["unit", "case", "tenCases", "pallet"] as const;
  const out = {} as CanBreaks;
  for (const tier of required) {
    const amount = value[tier];
    if (typeof amount !== "number" || !Number.isInteger(amount) || amount <= 0) {
      throw new Error(`Bad ${tier} price.`);
    }
    out[tier] = amount;
  }
  for (const tier of ["fivePallets", "tenPallets"] as const) {
    const amount = value[tier];
    if (amount === undefined) continue;
    if (typeof amount !== "number" || !Number.isInteger(amount) || amount <= 0) {
      throw new Error(`Bad ${tier} price.`);
    }
    out[tier] = amount;
  }
  return out;
}

function readPricing(value: unknown): Pricing {
  if (!isRecord(value) || typeof value.mode !== "string") {
    throw new Error("Pricing is missing.");
  }
  if (value.mode === "cans") {
    if (typeof value.caseSize !== "number" || typeof value.palletCases !== "number") {
      throw new Error("Case size is missing.");
    }
    return {
      mode: "cans",
      caseSize: value.caseSize,
      palletCases: value.palletCases,
      capAtPallet: value.capAtPallet === true,
      breaks: breaks(value.breaks),
    };
  }
  if (value.mode === "manual-tier") {
    if (typeof value.note !== "string") throw new Error("Primer note is missing.");
    return { mode: "manual-tier", breaks: breaks(value.breaks), note: value.note };
  }
  if (value.mode === "quantity") {
    if (!Array.isArray(value.breaks) || value.breaks.length === 0) {
      throw new Error("Quantity breaks are missing.");
    }
    return {
      mode: "quantity",
      casePack: typeof value.casePack === "number" ? value.casePack : undefined,
      caseTotalCents:
        typeof value.caseTotalCents === "number" ? value.caseTotalCents : undefined,
      breaks: value.breaks.map((band) => {
        if (!isRecord(band)) throw new Error("Bad quantity break.");
        if (
          typeof band.minQty !== "number" ||
          typeof band.unitCents !== "number" ||
          typeof band.label !== "string"
        ) {
          throw new Error("Bad quantity break.");
        }
        return {
          minQty: band.minQty,
          unitCents: band.unitCents,
          label: band.label,
        };
      }),
    };
  }
  if (value.mode === "on-request") return { mode: "on-request" };
  throw new Error(`Unknown pricing mode ${value.mode}.`);
}

function readVariant(value: unknown): Variant {
  if (!isRecord(value) || typeof value.id !== "string" || typeof value.name !== "string") {
    throw new Error("A colour is missing its id.");
  }
  if (typeof value.swatch !== "string") throw new Error(`Swatch missing for ${value.id}.`);
  return {
    id: value.id,
    sku: typeof value.sku === "string" ? value.sku : undefined,
    name: value.name,
    swatch: value.swatch,
    image: typeof value.image === "string" ? value.image : undefined,
    imageAlt: typeof value.imageAlt === "string" ? value.imageAlt : undefined,
    volume: typeof value.volume === "string" ? value.volume : undefined,
  };
}

function readProduct(value: unknown): Product {
  if (!isRecord(value) || typeof value.slug !== "string") {
    throw new Error("A product is missing its slug.");
  }
  if (!Array.isArray(value.variants) || value.variants.length === 0) {
    throw new Error(`${value.slug} has no colours.`);
  }
  const text = (key: string) => {
    if (typeof value[key] !== "string") throw new Error(`${value.slug} is missing ${key}.`);
    return value[key];
  };
  return {
    id: text("id"),
    slug: value.slug,
    name: text("name"),
    category: text("category") as CategoryId,
    brand: text("brand") as Product["brand"],
    source: text("source") as Product["source"],
    inSoppecList: value.inSoppecList === true,
    pricingGroup: text("pricingGroup"),
    pricingGroupLabel: text("pricingGroupLabel"),
    summary: text("summary"),
    callouts: Array.isArray(value.callouts)
      ? value.callouts.filter((item): item is string => typeof item === "string")
      : [],
    packSummary: text("packSummary"),
    unitLabel: text("unitLabel"),
    priceNote: text("priceNote"),
    sectionId: text("sectionId"),
    image: typeof value.image === "string" ? value.image : undefined,
    imageAlt: typeof value.imageAlt === "string" ? value.imageAlt : undefined,
    sheetHref: typeof value.sheetHref === "string" ? value.sheetHref : undefined,
    sheetLabel: typeof value.sheetLabel === "string" ? value.sheetLabel : undefined,
    badge: typeof value.badge === "string" ? value.badge : undefined,
    pricing: readPricing(value.pricing),
    variants: value.variants.map(readVariant),
  };
}

export const products: readonly Product[] = raw.products.map(readProduct);

function assertPublicCatalog() {
  const ids = new Set<string>();
  let listed = 0;
  let paintSkus = 0;
  let primer = 0;
  let accessories = 0;
  for (const product of products) {
    for (const variant of product.variants) {
      if (ids.has(variant.id)) throw new Error(`Duplicate id ${variant.id}`);
      ids.add(variant.id);
      if (!product.inSoppecList) continue;
      listed += 1;
      if (product.category === "accessories") accessories += 1;
      else if (product.slug === "primer-500") {
        primer += 1;
        if (variant.sku) throw new Error("Primer must not show a SKU.");
      } else if (variant.sku) paintSkus += 1;
    }
  }
  if (listed !== 83 || paintSkus !== 77 || primer !== 1 || accessories !== 5) {
    throw new Error(
      `Catalog check failed: ${listed} lines, ${paintSkus} paint SKUs, ${primer} primer, ${accessories} accessories.`,
    );
  }
  if (products.some((product) => product.slug === "fluo-tp-hydro")) {
    throw new Error("Fluo TP Hydro is discontinued and must stay out of the catalog.");
  }
  if (
    products.some(
      (product) =>
        product.slug === "single-wheel-pvc-wand" || product.slug === "wheel-free-marking-wand",
    )
  ) {
    throw new Error("Removed marking wands are still in the catalog.");
  }
}

assertPublicCatalog();

const bySlug = new Map(products.map((product) => [product.slug, product]));
const byVariant = new Map<string, { product: Product; variant: Variant }>();
for (const product of products) {
  for (const variant of product.variants) {
    byVariant.set(variant.id, { product, variant });
  }
}

export function productEyebrow(product: Product) {
  if (product.category === "flags") return "Ethically sourced";
  if (product.category === "stakes") return "Locally made";
  return product.brand;
}

export function getProduct(slug: string) {
  return bySlug.get(slug);
}

export function getVariant(id: string) {
  return byVariant.get(id);
}

export function productsInCategory(category: CategoryId) {
  return products.filter((product) => product.category === category);
}

export function categoryById(id: CategoryId) {
  const category = categories.find((item) => item.id === id);
  if (!category) throw new Error(`Unknown category ${id}`);
  return category;
}

export function productsSharingRange(product: Product) {
  return products.filter((item) => item.pricingGroup === product.pricingGroup);
}

export function shopLinks() {
  return categories.map((category) => ({
    href: category.href,
    label: category.navLabel,
  }));
}

export function isShopPath(pathname: string) {
  if (pathname.startsWith("/products") || pathname.startsWith("/order")) return true;
  return categories.some(
    (category) => pathname === category.href || pathname.startsWith(`${category.href}/`),
  );
}

export function cardLowCents(product: Product): number | null {
  if (product.pricing.mode === "on-request") return null;
  if (product.pricing.mode === "quantity") {
    return cardLowFromQuantityBreaks(
      product.pricing.breaks,
      product.pricing.casePack,
      product.pricing.caseTotalCents,
    );
  }
  if (product.pricing.mode !== "cans" && product.pricing.mode !== "manual-tier") return null;
  return cardLowFromCanBreaks(product.pricing.breaks);
}

export function lowestUnitCents(product: Product): number | null {
  if (product.pricing.mode === "on-request") return null;
  if (product.pricing.mode === "quantity") {
    return product.pricing.breaks.reduce(
      (min, band) => Math.min(min, band.unitCents),
      product.pricing.breaks[0]?.unitCents ?? 0,
    );
  }
  const pricing = product.pricing;
  if (pricing.mode !== "cans" && pricing.mode !== "manual-tier") return null;
  const listed = (
    ["unit", "case", "tenCases", "pallet", "fivePallets", "tenPallets"] as const
  )
    .map((tier) => pricing.breaks[tier])
    .filter((amount): amount is number => typeof amount === "number");
  return listed.length > 0 ? Math.min(...listed) : null;
}

export function singleUnitCents(product: Product): number | null {
  if (product.pricing.mode === "on-request") return null;
  if (product.pricing.mode === "quantity") {
    const first = [...product.pricing.breaks].sort((a, b) => a.minQty - b.minQty)[0];
    return first?.unitCents ?? null;
  }
  const pricing = product.pricing;
  if (pricing.mode !== "cans" && pricing.mode !== "manual-tier") return null;
  return pricing.breaks.unit;
}

export function defaultOrderQuantity(product: Product) {
  if (product.pricing.mode === "cans") return product.pricing.caseSize;
  return 1;
}

export function defaultTier(product: Product): CanTier | undefined {
  return product.pricing.mode === "manual-tier" ? "unit" : undefined;
}
