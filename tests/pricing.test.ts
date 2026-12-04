import assert from "node:assert/strict";
import test from "node:test";
import { formatCAD } from "../src/lib/money.ts";
import {
  estimateLines,
  tierBands,
  tierForCans,
  type EstimateProduct,
} from "../src/lib/pricing.ts";

const fluoBreaks = {
  unit: 1111,
  case: 908,
  tenCases: 769,
  pallet: 666,
  fivePallets: 632,
  tenPallets: 610,
};

const markBreaks = {
  unit: 1023,
  case: 837,
  tenCases: 709,
  pallet: 614,
  fivePallets: 583,
  tenPallets: 562,
};

const ralBreaks = {
  unit: 1379,
  case: 1128,
  tenCases: 955,
  pallet: 828,
  fivePallets: 785,
  tenPallets: 757,
};

const primerBreaks = {
  unit: 1718,
  case: 1406,
  tenCases: 1190,
  pallet: 1031,
  fivePallets: 979,
  tenPallets: 943,
};

function paint(
  id: string,
  group: string,
  label: string,
  breaks: typeof fluoBreaks,
  caseSize = 12,
  palletCases = 76,
): EstimateProduct {
  return {
    id,
    name: label,
    pricingGroup: group,
    pricingGroupLabel: label,
    unitLabel: "can",
    pricing: { mode: "cans", caseSize, palletCases, breaks },
    variants: [{ id: `${id}-red`, sku: `${id}-sku`, name: "Red" }],
  };
}

const fluo = paint("fluo-tp", "fluo-tp-promarker", "Fluo TP and Pro Marker", fluoBreaks);
const pro = {
  ...paint("pro-marker", "fluo-tp-promarker", "Fluo TP and Pro Marker", fluoBreaks),
  name: "Pro Marker",
  variants: [{ id: "pro-white", sku: "141500USCAN", name: "White" }],
};
const mark = paint("mark-and-go", "mark-and-go", "Mark & Go", markBreaks);
const ral = paint("ral", "ral-premium", "RAL Premium", ralBreaks, 6, 168);
ral.variants = [{ id: "ral-yellow", sku: "424107USCAN", name: "RAL 1023" }];

const primer: EstimateProduct = {
  id: "primer-500",
  name: "Primer 500 ml",
  pricingGroup: "primer-500",
  pricingGroupLabel: "Primer 500 ml",
  unitLabel: "can",
  pricing: { mode: "manual-tier", breaks: primerBreaks, note: "Case size is not listed." },
  variants: [{ id: "primer-500-ml", name: "Primer 500 ml" }],
};

const duo: EstimateProduct = {
  id: "duo",
  name: "Duo marking wand",
  pricingGroup: "duo",
  pricingGroupLabel: "Duo marking wand",
  unitLabel: "each",
  pricing: {
    mode: "quantity",
    breaks: [
      { minQty: 1, unitCents: 6699, label: "Each" },
      { minQty: 10, unitCents: 6299, label: "10 or more" },
    ],
  },
  variants: [{ id: "duo-wand", sku: "442617USCAN", name: "Duo marking wand" }],
};

const gun: EstimateProduct = {
  id: "gun",
  name: "PVC marking spray gun",
  pricingGroup: "gun",
  pricingGroupLabel: "PVC marking spray gun",
  unitLabel: "each",
  pricing: { mode: "on-request" },
  variants: [{ id: "gun", sku: "432447", name: "PVC marking spray gun" }],
};

const flags: EstimateProduct = {
  id: "pin-flags-21",
  name: "21-inch pin flags",
  pricingGroup: "pin-flags-21",
  pricingGroupLabel: "21-inch pin flags",
  unitLabel: "bundle",
  pricing: {
    mode: "quantity",
    breaks: [
      { minQty: 1, unitCents: 1575, label: "Bundle" },
      { minQty: 10, unitCents: 1360, label: "Case rate" },
    ],
  },
  variants: [
    { id: "flag-pink", name: "Pink" },
    { id: "flag-blue", name: "Blue" },
  ],
};

const stakes: EstimateProduct = {
  id: "stake-48",
  name: "48-inch unpainted",
  pricingGroup: "stake-48",
  pricingGroupLabel: "48-inch unpainted",
  unitLabel: "bundle",
  pricing: {
    mode: "quantity",
    breaks: [
      { minQty: 1, unitCents: 5999, label: "Bundle" },
      { minQty: 10, unitCents: 5100, label: "10 or more bundles" },
      { minQty: 40, unitCents: 4380, label: "Pallet" },
    ],
  },
  variants: [{ id: "stake-48", name: "48-inch unpainted" }],
};

const catalog = [fluo, pro, mark, ral, primer, duo, gun, flags, stakes];

function total(lines: { variantId: string; quantity: number; tier?: "unit" | "case" }[]) {
  const result = estimateLines(lines, catalog);
  if (!result.ok) throw new Error(result.error);
  return result.estimate;
}

test("aerosol tiers follow can count, including partial cases", () => {
  assert.equal(tierForCans(11, 12, 76), "unit");
  assert.equal(tierForCans(12, 12, 76), "case");
  assert.equal(tierForCans(119, 12, 76), "case");
  assert.equal(tierForCans(120, 12, 76), "tenCases");
  assert.equal(tierForCans(911, 12, 76), "tenCases");
  assert.equal(tierForCans(912, 12, 76), "pallet");
  assert.equal(tierForCans(4559, 12, 76), "pallet");
  assert.equal(tierForCans(4560, 12, 76), "fivePallets");
  assert.equal(tierForCans(9119, 12, 76), "fivePallets");
  assert.equal(tierForCans(9120, 12, 76), "tenPallets");
});

test("RAL and Galva use 6 cans and 168 cases", () => {
  assert.equal(tierForCans(5, 6, 168), "unit");
  assert.equal(tierForCans(6, 6, 168), "case");
  assert.equal(tierForCans(59, 6, 168), "case");
  assert.equal(tierForCans(60, 6, 168), "tenCases");
  assert.equal(tierForCans(1007, 6, 168), "tenCases");
  assert.equal(tierForCans(1008, 6, 168), "pallet");
  assert.equal(tierForCans(5039, 6, 168), "pallet");
  assert.equal(tierForCans(5040, 6, 168), "fivePallets");
  assert.equal(tierForCans(10079, 6, 168), "fivePallets");
  assert.equal(tierForCans(10080, 6, 168), "tenPallets");
});

test("worked examples match integer cents", () => {
  assert.deepEqual(
    total([{ variantId: "fluo-tp-red", quantity: 6 }]).lines.map((line) => line.lineCents),
    [6666],
  );
  assert.equal(total([{ variantId: "fluo-tp-red", quantity: 6 }]).lines[0].tier, "unit");

  const oneCase = total([{ variantId: "fluo-tp-red", quantity: 12 }]);
  assert.equal(oneCase.lines[0].tier, "case");
  assert.equal(oneCase.subtotalCents, 10896);

  const split = total([
    { variantId: "fluo-tp-red", quantity: 6 },
    { variantId: "pro-white", quantity: 6 },
  ]);
  assert.equal(split.lines[0].unitCents, 908);
  assert.equal(split.lines[1].unitCents, 908);
  assert.equal(split.subtotalCents, 10896);

  assert.equal(total([{ variantId: "fluo-tp-red", quantity: 120 }]).subtotalCents, 92280);
  assert.equal(total([{ variantId: "fluo-tp-red", quantity: 912 }]).subtotalCents, 607392);
  assert.equal(total([{ variantId: "fluo-tp-red", quantity: 4560 }]).subtotalCents, 2881920);
  assert.equal(total([{ variantId: "fluo-tp-red", quantity: 9120 }]).subtotalCents, 5563200);

  const separate = total([
    { variantId: "fluo-tp-red", quantity: 6 },
    { variantId: "mark-and-go-red", quantity: 6 },
  ]);
  assert.equal(separate.lines[0].unitCents, 1111);
  assert.equal(separate.lines[1].unitCents, 1023);
  assert.equal(separate.subtotalCents, 12804);

  assert.equal(total([{ variantId: "mark-and-go-red", quantity: 12 }]).subtotalCents, 10044);
  assert.equal(total([{ variantId: "ral-yellow", quantity: 6 }]).subtotalCents, 6768);
  assert.equal(total([{ variantId: "ral-yellow", quantity: 60 }]).subtotalCents, 57300);
  assert.equal(total([{ variantId: "ral-yellow", quantity: 1008 }]).subtotalCents, 834624);
  assert.equal(total([{ variantId: "ral-yellow", quantity: 5040 }]).subtotalCents, 3956400);
  assert.equal(total([{ variantId: "ral-yellow", quantity: 10080 }]).subtotalCents, 7630560);

  const primerCase = total([{ variantId: "primer-500-ml", quantity: 4, tier: "case" }]);
  assert.equal(primerCase.lines[0].unitCents, 1406);
  assert.equal(primerCase.subtotalCents, 5624);

  assert.equal(total([{ variantId: "duo-wand", quantity: 3 }]).subtotalCents, 20097);
  assert.equal(total([{ variantId: "duo-wand", quantity: 10 }]).subtotalCents, 62990);

  const flagsNine = total([{ variantId: "flag-pink", quantity: 9 }]);
  assert.equal(flagsNine.subtotalCents, 14175);
  const flagsMixed = total([
    { variantId: "flag-pink", quantity: 4 },
    { variantId: "flag-blue", quantity: 7 },
  ]);
  assert.equal(flagsMixed.lines[0].unitCents, 1360);
  assert.equal(flagsMixed.subtotalCents, 14960);

  assert.equal(total([{ variantId: "stake-48", quantity: 9 }]).subtotalCents, 53991);
  assert.equal(total([{ variantId: "stake-48", quantity: 10 }]).subtotalCents, 51000);
  assert.equal(total([{ variantId: "stake-48", quantity: 40 }]).subtotalCents, 175200);

  const mixed = total([
    { variantId: "fluo-tp-red", quantity: 12 },
    { variantId: "gun", quantity: 1 },
    { variantId: "flag-pink", quantity: 1 },
  ]);
  assert.equal(mixed.unpricedCount, 1);
  assert.equal(mixed.lines[1].lineCents, null);
  assert.equal(mixed.subtotalCents, 10896 + 1575);
});

test("money formats the worked totals", () => {
  assert.equal(formatCAD(6666), "$66.66");
  assert.equal(formatCAD(10896), "$108.96");
  assert.equal(formatCAD(92280), "$922.80");
  assert.equal(formatCAD(607392), "$6,073.92");
  assert.equal(formatCAD(2881920), "$28,819.20");
  assert.equal(formatCAD(5563200), "$55,632.00");
  assert.equal(formatCAD(0), "$0.00");
});

test("2027 retail pallet price stays at $6.67 and does not invent a 5-pallet rate", () => {
  const retail = paint("fluo-tp", "fluo-tp", "Fluo TP", {
    ...fluoBreaks,
    pallet: 667,
  });
  retail.pricing = {
    mode: "cans",
    caseSize: 12,
    palletCases: 76,
    capAtPallet: true,
    breaks: { unit: 1111, case: 908, tenCases: 769, pallet: 667 },
  };
  const onePallet = estimateLines([{ variantId: "fluo-tp-red", quantity: 912 }], [retail]);
  const fivePallets = estimateLines([{ variantId: "fluo-tp-red", quantity: 4560 }], [retail]);
  assert.equal(onePallet.ok && onePallet.estimate.subtotalCents, 912 * 667);
  assert.equal(fivePallets.ok && fivePallets.estimate.lines[0].tier, "pallet");
  assert.equal(fivePallets.ok && fivePallets.estimate.lines[0].tierLabel, "Pallet");
  assert.equal(
    fivePallets.ok && fivePallets.estimate.lines[0].tierNote,
    "5 or more pallets: contact MB1Call for special pricing.",
  );
  assert.equal(fivePallets.ok && fivePallets.estimate.subtotalCents, 4560 * 667);

  const flags30 = {
    id: "pin-flags-30",
    name: "30-inch pin flags",
    pricingGroup: "pin-flags-30",
    pricingGroupLabel: "30-inch pin flags",
    unitLabel: "bundle",
    pricing: {
      mode: "quantity" as const,
      casePack: 10,
      caseTotalCents: 16275,
      breaks: [{ minQty: 1, unitCents: 1890, label: "Bundle" }],
    },
    variants: [{ id: "flag-30", name: "Pink" }],
  };
  const ten = estimateLines([{ variantId: "flag-30", quantity: 10 }], [flags30]);
  const eleven = estimateLines([{ variantId: "flag-30", quantity: 11 }], [flags30]);
  assert.equal(ten.ok && ten.estimate.subtotalCents, 16275);
  assert.equal(eleven.ok && eleven.estimate.subtotalCents, 16275 + 1890);
});

test("tier bands cover every can count without a gap", () => {
  const bands = tierBands(12, 76);
  assert.equal(bands[0].min, 1);
  assert.equal(bands[0].max, 11);
  assert.equal(bands[1].min, 12);
  assert.equal(bands[5].min, 9120);
  assert.equal(bands[5].max, null);
  for (let i = 0; i < bands.length - 1; i += 1) {
    assert.equal(bands[i].max, bands[i + 1].min - 1);
  }
});
