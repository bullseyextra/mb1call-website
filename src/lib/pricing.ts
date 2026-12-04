export const CAN_TIERS = [
  "unit",
  "case",
  "tenCases",
  "pallet",
  "fivePallets",
  "tenPallets",
] as const;

export type CanTier = (typeof CAN_TIERS)[number];

export const CAN_TIER_LABEL: Record<CanTier, string> = {
  unit: "Single can",
  case: "Case",
  tenCases: "10+ cases",
  pallet: "Pallet",
  fivePallets: "5+ pallets",
  tenPallets: "10+ pallets",
};

export type CanBreaks = {
  unit: number;
  case: number;
  tenCases: number;
  pallet: number;
  fivePallets?: number;
  tenPallets?: number;
};

export type QtyBreak = {
  minQty: number;
  unitCents: number;
  label: string;
};

export type Pricing =
  | {
      mode: "cans";
      caseSize: number;
      palletCases: number;
      /** MB1Call 2027 sheet: no automatic 5+ or 10+ pallet rate. */
      capAtPallet?: boolean;
      breaks: CanBreaks;
    }
  | {
      mode: "manual-tier";
      breaks: CanBreaks;
      note: string;
    }
  | {
      mode: "quantity";
      breaks: QtyBreak[];
      /** Full cases use caseTotalCents; leftover units stay at the bundle price. */
      casePack?: number;
      caseTotalCents?: number;
    }
  | {
      mode: "on-request";
    };

export type EstimateVariant = {
  id: string;
  sku?: string;
  name: string;
};

export type EstimateProduct = {
  id: string;
  name: string;
  pricingGroup: string;
  pricingGroupLabel: string;
  unitLabel: string;
  pricing: Pricing;
  variants: EstimateVariant[];
};

export type CartLineInput = {
  variantId: string;
  quantity: number;
  tier?: CanTier;
};

export type EstimatedLine = {
  variantId: string;
  productId: string;
  productName: string;
  variantName: string;
  sku?: string;
  quantity: number;
  unitLabel: string;
  unitCents: number | null;
  lineCents: number | null;
  tier: string;
  tierLabel: string;
  /** Extra sentence, such as the 5-pallet note. Not part of the tier name. */
  tierNote?: string;
  groupQuantity: number;
  groupLabel: string;
  priced: boolean;
};

export type Estimate = {
  lines: EstimatedLine[];
  subtotalCents: number;
  unpricedCount: number;
};

export const MAX_ORDER_QTY = 100_000;
export const MAX_ORDER_LINES = 80;

export function isCanTier(value: string): value is CanTier {
  return (CAN_TIERS as readonly string[]).includes(value);
}

export function tierForCans(
  cans: number,
  caseSize: number,
  palletCases: number,
  capAtPallet = false,
): CanTier {
  const palletCans = caseSize * palletCases;
  if (!capAtPallet && cans >= 10 * palletCans) return "tenPallets";
  if (!capAtPallet && cans >= 5 * palletCans) return "fivePallets";
  if (cans >= palletCans) return "pallet";
  if (cans >= 10 * caseSize) return "tenCases";
  if (cans >= caseSize) return "case";
  return "unit";
}

export type TierBand = {
  tier: CanTier;
  label: string;
  min: number;
  max: number | null;
};

export function tierBands(
  caseSize: number,
  palletCases: number,
  capAtPallet = false,
): TierBand[] {
  const pallet = caseSize * palletCases;
  const bands: TierBand[] = [
    { tier: "unit", label: CAN_TIER_LABEL.unit, min: 1, max: caseSize - 1 },
    {
      tier: "case",
      label: CAN_TIER_LABEL.case,
      min: caseSize,
      max: caseSize * 10 - 1,
    },
    {
      tier: "tenCases",
      label: CAN_TIER_LABEL.tenCases,
      min: caseSize * 10,
      max: pallet - 1,
    },
    {
      tier: "pallet",
      label: CAN_TIER_LABEL.pallet,
      min: pallet,
      max: pallet * 5 - 1,
    },
    {
      tier: "fivePallets",
      label: CAN_TIER_LABEL.fivePallets,
      min: pallet * 5,
      max: pallet * 10 - 1,
    },
    {
      tier: "tenPallets",
      label: CAN_TIER_LABEL.tenPallets,
      min: pallet * 10,
      max: null,
    },
  ];
  if (capAtPallet) {
    const palletBand = bands.find((band) => band.tier === "pallet");
    if (palletBand) palletBand.max = null;
    return bands.filter((band) => band.tier !== "fivePallets" && band.tier !== "tenPallets");
  }
  return bands;
}

export function caseBundleTotal(
  quantity: number,
  bundleCents: number,
  casePack: number,
  caseTotalCents: number,
) {
  const cases = Math.floor(quantity / casePack);
  const remainder = quantity % casePack;
  return cases * caseTotalCents + remainder * bundleCents;
}

export function quantityRate(qty: number, breaks: readonly QtyBreak[]): QtyBreak {
  let chosen = breaks[0];
  if (!chosen) {
    throw new Error("Quantity pricing needs at least one break.");
  }
  for (const band of breaks) {
    if (qty >= band.minQty && band.minQty >= chosen.minQty) chosen = band;
  }
  return chosen;
}

function splitCents(quantities: number[], total: number) {
  const sum = quantities.reduce((totalQty, qty) => totalQty + qty, 0);
  if (sum === 0) return quantities.map(() => 0);
  const shares = quantities.map((qty) => Math.floor((total * qty) / sum));
  let remainder = total - shares.reduce((totalCents, cents) => totalCents + cents, 0);
  const order = quantities
    .map((qty, index) => ({ qty, index }))
    .sort((a, b) => b.qty - a.qty || a.index - b.index);
  for (const item of order) {
    if (remainder <= 0) break;
    shares[item.index] += 1;
    remainder -= 1;
  }
  return shares;
}

export function estimateLines(
  lines: readonly CartLineInput[],
  products: readonly EstimateProduct[],
): { ok: true; estimate: Estimate } | { ok: false; error: string } {
  if (lines.length > MAX_ORDER_LINES) {
    return { ok: false, error: "That order has too many lines." };
  }

  const index = new Map<string, { product: EstimateProduct; variant: EstimateVariant }>();
  for (const product of products) {
    for (const variant of product.variants) {
      index.set(variant.id, { product, variant });
    }
  }

  const resolved: Array<
    CartLineInput & { product: EstimateProduct; variant: EstimateVariant }
  > = [];

  for (const line of lines) {
    const found = index.get(line.variantId);
    if (!found) return { ok: false, error: "That product is not on the list." };
    if (
      !Number.isInteger(line.quantity) ||
      line.quantity < 1 ||
      line.quantity > MAX_ORDER_QTY
    ) {
      return { ok: false, error: "Enter a quantity between 1 and 100,000." };
    }
    if (line.tier && !isCanTier(line.tier)) {
      return { ok: false, error: "That price tier is not recognized." };
    }
    resolved.push({ ...line, ...found });
  }

  const groupQty = new Map<string, number>();
  for (const line of resolved) {
    const mode = line.product.pricing.mode;
    if (mode === "cans" || mode === "quantity") {
      const key = `${mode}:${line.product.pricingGroup}`;
      groupQty.set(key, (groupQty.get(key) ?? 0) + line.quantity);
    }
  }

  const estimated: EstimatedLine[] = [];
  for (const line of resolved) {
    const pricing = line.product.pricing;
    let unitCents: number | null = null;
    let tier = "on-request";
    let tierLabel = "Price on request";
    let tierNote: string | undefined;
    let groupQuantity = line.quantity;

    if (pricing.mode === "cans") {
      groupQuantity = groupQty.get(`cans:${line.product.pricingGroup}`) ?? line.quantity;
      const canTier = tierForCans(
        groupQuantity,
        pricing.caseSize,
        pricing.palletCases,
        pricing.capAtPallet === true,
      );
      tier = canTier;
      tierLabel = CAN_TIER_LABEL[canTier];
      if (canTier === "pallet" && pricing.capAtPallet) {
        tierNote = "5 or more pallets: contact MB1Call for special pricing.";
      }
      const rate = pricing.breaks[canTier];
      if (rate === undefined) {
        return { ok: false, error: "That quantity does not have a listed price." };
      }
      unitCents = rate;
    } else if (pricing.mode === "manual-tier") {
      const selected = line.tier ?? "unit";
      tier = selected;
      tierLabel = `${CAN_TIER_LABEL[selected]} (tier you selected)`;
      const rate = pricing.breaks[selected];
      if (rate === undefined) {
        return { ok: false, error: "That quantity does not have a listed price." };
      }
      unitCents = rate;
    } else if (pricing.mode === "quantity") {
      groupQuantity =
        groupQty.get(`quantity:${line.product.pricingGroup}`) ?? line.quantity;
      if (pricing.casePack && pricing.caseTotalCents) {
        const bundle = pricing.breaks[0]?.unitCents;
        if (bundle === undefined) {
          return { ok: false, error: "That quantity does not have a listed price." };
        }
        tier = groupQuantity >= pricing.casePack ? "case" : "bundle";
        tierLabel =
          groupQuantity >= pricing.casePack
            ? `Full cases of ${pricing.casePack} use the case price. Leftover bundles stay at the bundle price.`
            : pricing.breaks[0].label;
        unitCents = bundle;
        const groupTotal = caseBundleTotal(
          groupQuantity,
          bundle,
          pricing.casePack,
          pricing.caseTotalCents,
        );
        const peers = resolved.filter(
          (item) =>
            item.product.pricing.mode === "quantity" &&
            item.product.pricingGroup === line.product.pricingGroup,
        );
        const shares = splitCents(
          peers.map((item) => item.quantity),
          groupTotal,
        );
        const index = peers.findIndex((item) => item.variantId === line.variantId);
        estimated.push({
          variantId: line.variantId,
          productId: line.product.id,
          productName: line.product.name,
          variantName: line.variant.name,
          sku: line.variant.sku,
          quantity: line.quantity,
          unitLabel: line.product.unitLabel,
          unitCents: shares[index] % line.quantity === 0 ? shares[index] / line.quantity : null,
          lineCents: shares[index],
          tier,
          tierLabel,
          tierNote,
          groupQuantity,
          groupLabel: line.product.pricingGroupLabel,
          priced: true,
        });
        continue;
      }
      const band = quantityRate(groupQuantity, pricing.breaks);
      tier = String(band.minQty);
      tierLabel = band.label;
      unitCents = band.unitCents;
    }

    estimated.push({
      variantId: line.variantId,
      productId: line.product.id,
      productName: line.product.name,
      variantName: line.variant.name,
      sku: line.variant.sku,
      quantity: line.quantity,
      unitLabel: line.product.unitLabel,
      unitCents,
      lineCents: unitCents === null ? null : unitCents * line.quantity,
      tier,
      tierLabel,
      tierNote,
      groupQuantity,
      groupLabel: line.product.pricingGroupLabel,
      priced: unitCents !== null,
    });
  }

  return {
    ok: true,
    estimate: {
      lines: estimated,
      subtotalCents: estimated.reduce((sum, line) => sum + (line.lineCents ?? 0), 0),
      unpricedCount: estimated.filter((line) => !line.priced).length,
    },
  };
}
