import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync(new URL("../src/data/catalog.json", import.meta.url), "utf8"));
const text = JSON.stringify(data);
const products = data.products;

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (/dist_[A-E]|barcode|"quote"/i.test(text)) {
  fail("Catalog JSON contains a forbidden field or the word quote.");
}

const listed = [];
for (const product of products) {
  for (const variant of product.variants) {
    if (product.inSoppecList) listed.push({ product, variant });
  }
}
if (listed.length !== 87) fail(`Expected 87 SOPPEC lines, found ${listed.length}`);

const paint = listed.filter(
  (item) => item.product.category !== "accessories" && item.product.slug !== "primer-500" && item.variant.sku,
);
const primer = listed.filter((item) => item.product.slug === "primer-500");
const accessories = listed.filter((item) => item.product.category === "accessories");
if (paint.length !== 79) fail(`Expected 79 paint SKUs, found ${paint.length}`);
if (primer.length !== 1 || primer[0].variant.sku) fail("Primer must be one line with no SKU.");
if (accessories.length !== 7) fail(`Expected 7 accessories, found ${accessories.length}`);

const ids = products.flatMap((product) => product.variants.map((variant) => variant.id));
if (new Set(ids).size !== ids.length) fail("Variant ids are not unique.");

function product(slug) {
  return products.find((item) => item.slug === slug);
}
function cents(slug, tier) {
  return product(slug).pricing.breaks[tier];
}

if (cents("fluo-tp", "unit") !== 1111 || cents("pro-marker", "case") !== 908) {
  fail("Fluo TP / Pro Marker suggested resale does not match.");
}
if (cents("mark-and-go", "unit") !== 1023 || cents("fluo-tp-hydro", "unit") !== 1059) {
  fail("Mark & Go or Hydro suggested resale does not match.");
}
if (cents("ral-premium", "unit") !== 1379 || product("ral-premium").pricing.caseSize !== 6) {
  fail("RAL pack or price does not match.");
}
if (product("zinc-matt-97").pricing.palletCases !== 168) fail("Galva pallet size is wrong.");
if (product("primer-500").pricing.mode !== "manual-tier") fail("Primer tier should be manual.");
if (product("duo-marking-wand").pricing.breaks[0].unitCents !== 6699) fail("Duo wand price changed.");
if (product("pvc-marking-spray-gun").pricing.mode !== "on-request") fail("Spray gun must be price on request.");
if (product("pin-flags-21").pricing.breaks[0].unitCents !== 1575) fail("21-inch flag price changed.");
if (product("stake-24-unpainted").pricing.breaks[2].unitCents !== 3358) fail("24-inch stake price changed.");

const grouped = product("fluo-tp").pricingGroup === product("pro-marker").pricingGroup;
const separated = product("fluo-tp").pricingGroup !== product("mark-and-go").pricingGroup;
if (!grouped || !separated) fail("Pricing groups are wrong.");

console.log(`Catalog OK: ${listed.length} SOPPEC lines, ${products.length} products, ${ids.length} variants.`);
