import Link from "next/link";
import { ProductVisual } from "@/components/catalog/ProductVisual";
import { QuickAdd } from "@/components/catalog/QuickAdd";
import { Swatch } from "@/components/catalog/Swatch";
import { productEyebrow, singleUnitCents, type Product } from "@/lib/catalog";
import {
  formatPalletToSingleRange,
  formatSingleCanPrice,
  rangeFromBreakRows,
} from "@/lib/money";

const PALLET_RANGE_SLUGS = new Set([
  "fluo-tp",
  "pro-marker",
  "ideal-spray",
]);

function cardPrice(product: Product): string {
  const unit = singleUnitCents(product);
  if (unit === null) return "Price on request";
  const single = formatSingleCanPrice(unit, product.unitLabel);
  if (!PALLET_RANGE_SLUGS.has(product.slug)) return single;
  const pricing = product.pricing;
  if (pricing.mode !== "cans" && pricing.mode !== "manual-tier") return single;
  const ends = rangeFromBreakRows([
    { palletCents: pricing.breaks.pallet, unitCents: pricing.breaks.unit },
  ]);
  if (!ends) return single;
  return formatPalletToSingleRange(ends.palletCents, ends.unitCents, product.unitLabel);
}

export function ProductCard({ product }: { product: Product }) {
  const unit = singleUnitCents(product);
  const price = cardPrice(product);
  const swatches = product.variants.slice(0, 12);
  const extra = product.variants.length - swatches.length;
  return (
    <article id={product.sectionId} className="flex h-full flex-col overflow-hidden rounded-3xl bg-cream ring-1 ring-line card-shadow">
      <Link href={`/products/${product.slug}`} className="block">
        <ProductVisual product={product} />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            {productEyebrow(product)}
          </p>
          {product.badge ? (
            <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">
              {product.badge}
            </span>
          ) : null}
        </div>
        <h2 className="mt-2 font-display text-3xl">
          <Link href={`/products/${product.slug}`} className="hover:text-brand">
            {product.name}
          </Link>
        </h2>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-3">{product.summary}</p>
        {product.variants.length > 1 ? (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Colours">
            {swatches.map((variant) => (
              <li key={variant.id} title={variant.name}>
                <Swatch hex={variant.swatch} />
                <span className="sr-only">{variant.name}</span>
              </li>
            ))}
            {extra > 0 ? <li className="text-xs text-muted">+{extra}</li> : null}
          </ul>
        ) : null}
        <p className="mt-4 text-sm text-ink-3">{product.packSummary}</p>
        <p className="mt-3 font-semibold">{price}</p>
        {unit === null ? (
          <p className="mt-2 text-sm text-ink-3">
            Price on request. Add it to your order and we confirm the price before anything ships.
          </p>
        ) : null}
        {unit === null && product.variants.length === 1 ? (
          <QuickAdd variantId={product.variants[0].id} />
        ) : (
          <Link
            href={`/products/${product.slug}`}
            className="mt-4 inline-flex min-h-11 items-center self-start rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-brand hover:text-brand"
          >
            {product.variants.length > 1 ? "Choose colour and quantity" : "Choose quantity"}
          </Link>
        )}
      </div>
    </article>
  );
}
