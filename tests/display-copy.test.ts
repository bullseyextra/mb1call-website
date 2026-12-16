import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  cardLowFromCanBreaks,
  formatCardPrice,
  formatPalletToSingleRange,
  formatSingleCanPrice,
  rangeFromBreakRows,
} from "../src/lib/money.ts";

const catalog = JSON.parse(
  readFileSync(new URL("../src/data/catalog.json", import.meta.url), "utf8"),
) as {
  products: {
    slug: string;
    name: string;
    callouts: string[];
    unitLabel: string;
    pricing: {
      mode: string;
      breaks?: {
        unit?: number;
        pallet?: number;
        fivePallets?: number;
        tenPallets?: number;
      };
    };
    variants: { name: string; pricing?: unknown }[];
  }[];
};

const rangeSlugs = ["fluo-tp", "pro-marker", "ideal-spray"] as const;

const expectedRanges: Record<(typeof rangeSlugs)[number], string> = {
  "fluo-tp": "$6.67 – $11.11 / can",
  "pro-marker": "$6.67 – $11.11 / can",
  "ideal-spray": "$7.16 – $11.95 / can",
};

function product(slug: string) {
  const found = catalog.products.find((item) => item.slug === slug);
  assert.ok(found, slug);
  return found;
}

test("construction cards show pallet-to-single ranges from catalog breaks", () => {
  for (const slug of rangeSlugs) {
    const item = product(slug);
    assert.equal(item.pricing.mode, "cans");
    assert.equal(item.variants.every((variant) => variant.pricing === undefined), true);
    const pallet = item.pricing.breaks?.pallet;
    const unit = item.pricing.breaks?.unit;
    assert.equal(typeof pallet, "number");
    assert.equal(typeof unit, "number");
    const ends = rangeFromBreakRows([{ palletCents: pallet, unitCents: unit }]);
    assert.ok(ends);
    assert.equal(ends.palletCents, pallet);
    assert.equal(ends.unitCents, unit);
    assert.equal(
      formatPalletToSingleRange(ends.palletCents, ends.unitCents, item.unitLabel),
      expectedRanges[slug],
    );
  }
});

test("a missing pallet price leaves the single-can display", () => {
  assert.equal(rangeFromBreakRows([{ unitCents: 1111 }]), null);
  assert.equal(formatSingleCanPrice(1111, "can"), "$11.11 / can");
  assert.equal(formatCardPrice(1111, 1111, "can"), "$11.11 / can");
  assert.equal(formatCardPrice(null, null, "can"), "Price on request");
});

test("card low end is the 1-pallet price, never a 5- or 10-pallet break", () => {
  const fluo = product("fluo-tp");
  const pro = product("pro-marker");
  const alu = product("zinc-alu-gloss");
  assert.equal(cardLowFromCanBreaks(fluo.pricing.breaks ?? {}), 667);
  assert.equal(cardLowFromCanBreaks(pro.pricing.breaks ?? {}), 667);
  assert.equal(alu.pricing.breaks?.pallet, 962);
  assert.equal(alu.pricing.breaks?.tenPallets, 880);
  assert.equal(cardLowFromCanBreaks(alu.pricing.breaks ?? {}), 962);
  assert.equal(formatCardPrice(667, 1111, "can"), "$6.67 – $11.11 / can");
  assert.equal(formatCardPrice(962, 1604, "can"), "$9.62 – $16.04 / can");
  assert.equal(
    cardLowFromCanBreaks({
      unit: 1000,
      case: 800,
      tenCases: 700,
      fivePallets: 500,
      tenPallets: 400,
    }),
    700,
  );
});

test("varied colour prices use the lowest pallet and highest single-can price", () => {
  const ends = rangeFromBreakRows([
    { palletCents: 700, unitCents: 1100 },
    { palletCents: 650, unitCents: 1200 },
  ]);
  assert.deepEqual(ends, { palletCents: 650, unitCents: 1200 });
  assert.equal(formatPalletToSingleRange(650, 1200, "can"), "$6.50 – $12.00 / can");
});

test("Fluo TP, Pro Marker and Ideal Spray add freeze and full-can points with EVERY in caps", () => {
  for (const slug of rangeSlugs) {
    const callouts = product(slug).callouts;
    assert.ok(callouts.includes("Doesn't freeze"));
    assert.ok(callouts.includes("Guaranteed to get 100% use out of EVERY can"));
    assert.equal(
      callouts.some((item) => item.includes("every can")),
      false,
    );
  }
});

test("Pro Marker lists its colours without a Canada-list line", () => {
  const pro = product("pro-marker").callouts;
  assert.ok(pro.includes("Available in red, yellow, white, black, and grey"));
  assert.equal(pro.some((item) => item.startsWith("Canada list colours")), false);
  assert.equal(catalog.products.some((item) => item.slug === "fluo-tp-hydro"), false);
});

test("visible construction labels capitalize Utility", () => {
  const catalogSource = readFileSync(new URL("../src/lib/catalog.ts", import.meta.url), "utf8");
  assert.match(catalogSource, /navLabel: "Construction & Utility"/);
  assert.match(catalogSource, /title: "Construction & Utility marking"/);

  const seo = readFileSync(new URL("../src/lib/seo.ts", import.meta.url), "utf8");
  assert.match(seo, /SOPPEC Marking Paint in Winnipeg \| Construction and Utility/);
  assert.doesNotMatch(seo, /construction and Utility/);

  const shop = readFileSync(new URL("../src/app/(catalog)/shop/page.tsx", import.meta.url), "utf8");
  assert.match(shop.replace(/\s+/g, " "), /construction and utility/);
  assert.doesNotMatch(shop, /construction and Utility/);

  const view = readFileSync(
    new URL("../src/components/catalog/CategoryView.tsx", import.meta.url),
    "utf8",
  );
  const flat = view.replace(/\s+/g, " ");
  assert.match(
    flat,
    /Marking paint quantities: 12 cans per case, 76 cases per pallet\. Mix and match SKUs on a pallet\. Mixed SKU cases available; case pricing only applies to one SKU per case\./,
  );

  const card = readFileSync(
    new URL("../src/components/catalog/ProductCard.tsx", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(card, /PALLET_RANGE_SLUGS/);
  assert.match(card, /formatCardPrice/);
});
