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
if (listed.length !== 83) fail(`Expected 83 SOPPEC lines, found ${listed.length}`);

const paint = listed.filter(
  (item) => item.product.category !== "accessories" && item.product.slug !== "primer-500" && item.variant.sku,
);
const primer = listed.filter((item) => item.product.slug === "primer-500");
const accessories = listed.filter((item) => item.product.category === "accessories");
if (paint.length !== 77) fail(`Expected 77 paint SKUs, found ${paint.length}`);
if (primer.length !== 1 || primer[0].variant.sku) fail("Primer must be one line with no SKU.");
if (accessories.length !== 5) fail(`Expected 5 accessories, found ${accessories.length}`);
if (product("single-wheel-pvc-wand") || product("wheel-free-marking-wand")) {
  fail("The single-wheel PVC wand and wheel-free marking wand are no longer in the catalog.");
}
if (product("fluo-tp-hydro")) {
  fail("Fluo TP Hydro is discontinued and must stay out of the catalog.");
}

const ids = products.flatMap((product) => product.variants.map((variant) => variant.id));
if (new Set(ids).size !== ids.length) fail("Variant ids are not unique.");

function product(slug) {
  return products.find((item) => item.slug === slug);
}
function cents(slug, tier) {
  return product(slug).pricing.breaks[tier];
}

if (cents("fluo-tp", "unit") !== 1111 || cents("pro-marker", "case") !== 908) {
  fail("Fluo TP / Pro Marker retail price does not match.");
}
if (cents("fluo-tp", "pallet") !== 667 || cents("pro-marker", "pallet") !== 667) {
  fail("Fluo TP / Pro Marker pallet price must stay $6.67.");
}
if (product("fluo-tp").pricing.breaks.fivePallets || product("fluo-tp").pricing.breaks.tenPallets) {
  fail("The 2027 retail list has no automatic 5+ or 10+ pallet price.");
}
if (cents("mark-and-go", "unit") !== 1023) {
  fail("Mark & Go price does not match.");
}
if (
  cents("ral-premium", "unit") !== 1379 ||
  product("ral-premium").pricing.caseSize !== 6 ||
  product("ral-premium").pricing.palletCases !== 168
) {
  fail("RAL Premium is 6 cans per case, 168 cases per pallet, at the retail unit price.");
}
if (product("zinc-matte-97").pricing.palletCases !== 168 || product("zinc-matte-97").pricing.caseSize !== 6) {
  fail("Galva Zinc Matte 97% is 6 cans per case and 168 cases per pallet.");
}
if (product("zinc-alu-gloss").pricing.palletCases !== 168 || product("zinc-alu-gloss").pricing.caseSize !== 6) {
  fail("Galva Zinc Alu Gloss is 6 cans per case and 168 cases per pallet.");
}
if (product("zinc-matte-97").name !== "Galva Zinc Matte 97%") {
  fail("Galva zinc product name must be Galva Zinc Matte 97%.");
}
if (product("primer-500").pricing.mode !== "cans" || product("primer-500").pricing.caseSize !== 12) {
  fail("Primer should use the 12-can retail columns.");
}
if (product("duo-marking-wand").pricing.breaks[0].unitCents !== 6899) fail("Duo wand price must be $68.99.");
if (product("duo-marking-wand").pricing.breaks[1].unitCents !== 6399) fail("Duo wand 10+ price must be $63.99.");
if (product("pvc-marking-spray-gun").pricing.mode !== "on-request") fail("Spray gun must be price on request.");
if (product("pin-flags-21").pricing.breaks[0].unitCents !== 1650) fail("21-inch flag bundle must be $16.50.");
if (product("pin-flags-21").pricing.breaks[1].unitCents !== 1428) fail("21-inch flag case rate must be $14.28.");
if (product("pin-flags-30").pricing.caseTotalCents !== 16275) fail("30-inch flag case must be $162.75.");
if (product("stake-24-unpainted").pricing.breaks[2].unitCents !== 3358) fail("24-inch stake price changed.");

const separateLines = product("fluo-tp").pricingGroup !== product("pro-marker").pricingGroup;
const separated = product("fluo-tp").pricingGroup !== product("mark-and-go").pricingGroup;
if (!separateLines || !separated) fail("A mixed case of different products must not share a case price.");

console.log(`Catalog OK: ${listed.length} SOPPEC lines, ${products.length} products, ${ids.length} variants.`);
