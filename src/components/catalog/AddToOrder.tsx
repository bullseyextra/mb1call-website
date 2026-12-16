"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import {
  defaultOrderQuantity,
  defaultTier,
  getProduct,
  products,
  type Product,
} from "@/lib/catalog";
import { formatCAD, formatCount } from "@/lib/money";
import { CAN_TIER_LABEL, estimateLines, type CanTier } from "@/lib/pricing";

export function AddToOrder({ slug }: { slug: string }) {
  const product = getProduct(slug);
  if (!product) return null;
  return <AddForm product={product} />;
}

function AddForm({ product }: { product: Product }) {
  const { lines, addLine } = useCart();
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const [quantity, setQuantity] = useState(defaultOrderQuantity(product));
  const [tier, setTier] = useState<CanTier>(defaultTier(product) ?? "unit");
  const [message, setMessage] = useState("");

  const preview = useMemo(() => {
    const existing = lines.find((line) => line.variantId === variantId);
    const next = lines.filter((line) => line.variantId !== variantId);
    next.push({
      variantId,
      quantity: Math.min(100000, (existing?.quantity ?? 0) + quantity),
      tier: product.pricing.mode === "manual-tier" ? tier : undefined,
    });
    return estimateLines(next, products);
  }, [lines, product.pricing.mode, quantity, tier, variantId]);

  const previewLine =
    preview.ok ? preview.estimate.lines.find((line) => line.variantId === variantId) : undefined;
  const alreadyInOrder = lines.find((line) => line.variantId === variantId)?.quantity ?? 0;

  function add(event: React.FormEvent) {
    event.preventDefault();
    if (!variantId || quantity < 1) return;
    addLine({
      variantId,
      quantity,
      tier: product.pricing.mode === "manual-tier" ? tier : undefined,
    });
    const variant = product.variants.find((item) => item.id === variantId);
    setMessage(`Added ${product.name}${variant ? `, ${variant.name}` : ""} to your order.`);
  }

  const caseSize = product.pricing.mode === "cans" ? product.pricing.caseSize : null;
  const palletCans =
    product.pricing.mode === "cans"
      ? product.pricing.caseSize * product.pricing.palletCases
      : null;

  return (
    <form onSubmit={add} className="space-y-5 rounded-3xl bg-cream p-5 ring-1 ring-line">
      {product.variants.length > 1 ? (
        <fieldset>
          <legend className="text-sm font-semibold">Colour</legend>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {product.variants.map((variant) => {
              const selected = variant.id === variantId;
              return (
                <label
                  key={variant.id}
                  className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border px-3 py-2 text-sm ${
                    selected ? "border-brand bg-brand-soft text-ink" : "border-line bg-paper"
                  }`}
                >
                  <input
                    type="radio"
                    name="colour"
                    value={variant.id}
                    checked={selected}
                    onChange={() => setVariantId(variant.id)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 rounded-full border border-white/40"
                    style={{ backgroundColor: variant.swatch }}
                  />
                  <span>
                    <span className="block font-semibold">{variant.name}</span>
                    {variant.sku ? (
                      <span className="block text-xs text-muted">Item code {variant.sku}</span>
                    ) : null}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : product.variants[0]?.sku ? (
        <p className="text-sm text-ink-3">Item code {product.variants[0].sku}</p>
      ) : null}

      {product.pricing.mode === "manual-tier" ? (
        <label className="block text-sm font-semibold">
          Price tier
          <select
            value={tier}
            onChange={(event) => setTier(event.target.value as CanTier)}
            className="mt-2 w-full rounded-2xl border border-line bg-paper px-3 py-2 font-normal"
          >
            {(Object.keys(CAN_TIER_LABEL) as CanTier[]).map((item) => {
              const price = product.pricing.mode === "manual-tier" ? product.pricing.breaks[item] : undefined;
              return (
              <option key={item} value={item}>
                {CAN_TIER_LABEL[item]} · {price === undefined ? "Not listed" : `${formatCAD(price)} / can`}
              </option>
              );
            })}
          </select>
          <span className="mt-2 block font-normal text-muted">{product.pricing.note}</span>
        </label>
      ) : null}

      <label className="block text-sm font-semibold">
        Quantity ({product.unitLabel === "each" ? "each" : `${product.unitLabel}s`})
        <input
          type="number"
          inputMode="numeric"
          min={1}
          max={100000}
          step={1}
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
          className="mt-2 w-full rounded-2xl border border-line bg-paper px-3 py-2 font-normal"
          required
        />
      </label>

      {product.pricing.mode === "cans" && caseSize && palletCans ? (
        <PackButtons
          breaks={product.pricing.breaks}
          caseSize={caseSize}
          palletCans={palletCans}
          onPick={setQuantity}
        />
      ) : null}

      {previewLine ? (
        <p className="text-sm text-ink-3">
          {previewLine.priced && previewLine.unitCents !== null && previewLine.lineCents !== null ? (
            <>
              {alreadyInOrder > 0
                ? `Already in the order: ${formatCount(alreadyInOrder, product.unitLabel)}. `
                : null}
              Adding {formatCount(previewLine.quantity, product.unitLabel)}
              {caseSize && previewLine.quantity === caseSize ? " (one case)" : ""} at the{" "}
              {previewLine.tierLabel.toLowerCase()} rate: {formatCAD(previewLine.unitCents)} per{" "}
              {product.unitLabel}
              {previewLine.lineCents !== null ? (
                <>
                  , <strong className="text-ink">{formatCAD(previewLine.lineCents)}</strong>
                </>
              ) : null}
              .{previewLine.tierNote ? ` ${previewLine.tierNote}` : ""}
            </>
          ) : (
            <>
              Price on request. Add it to your order and we confirm the price before anything ships.
              This line is not in the estimate.
            </>
          )}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-night hover:bg-brand-dark"
        >
          Add to order
        </button>
        <Link
          href="/order/review"
          className="inline-flex min-h-11 items-center rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-brand"
        >
          Review order
        </Link>
      </div>
      {message ? (
        <p role="status" className="text-sm text-ink">
          {message}
        </p>
      ) : null}
    </form>
  );
}

function PackButtons({
  breaks,
  caseSize,
  palletCans,
  onPick,
}: {
  breaks: { unit: number; case: number; tenCases: number; pallet: number };
  caseSize: number;
  palletCans: number;
  onPick: (quantity: number) => void;
}) {
  const tenCases = caseSize * 10;
  const options = [
    { quantity: 1, label: "1 can", price: breaks.unit },
    { quantity: caseSize, label: `1 case (${caseSize})`, price: breaks.case },
    { quantity: tenCases, label: `10 cases (${tenCases})`, price: breaks.tenCases },
    {
      quantity: palletCans,
      label: `1 pallet (${palletCans.toLocaleString("en-CA")})`,
      price: breaks.pallet,
    },
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.quantity}
          type="button"
          onClick={() => onPick(option.quantity)}
          className="rounded-2xl border border-line px-3 py-2 text-left text-sm font-semibold hover:border-brand"
        >
          <span className="block">{option.label}</span>
          <span className="block text-xs text-brand">{formatCAD(option.price)} / can</span>
        </button>
      ))}
    </div>
  );
}
