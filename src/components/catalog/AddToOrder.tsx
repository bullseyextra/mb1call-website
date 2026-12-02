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
                      <span className="block text-xs text-muted">{variant.sku}</span>
                    ) : null}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : (
        <p className="text-sm text-ink-3">
          {product.variants[0]?.sku ? (
            <>SKU {product.variants[0].sku}</>
          ) : (
            <>No SKU is listed for this product.</>
          )}
        </p>
      )}

      {product.pricing.mode === "manual-tier" ? (
        <label className="block text-sm font-semibold">
          Price tier
          <select
            value={tier}
            onChange={(event) => setTier(event.target.value as CanTier)}
            className="mt-2 w-full rounded-2xl border border-line bg-paper px-3 py-2 font-normal"
          >
            {(Object.keys(CAN_TIER_LABEL) as CanTier[]).map((item) => (
              <option key={item} value={item}>
                {CAN_TIER_LABEL[item]} · {formatCAD(product.pricing.mode === "manual-tier" ? product.pricing.breaks[item] : 0)} / can
              </option>
            ))}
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

      {caseSize && palletCans ? (
        <div className="flex flex-wrap gap-2">
          <QtyButton onClick={() => setQuantity(1)}>1 can</QtyButton>
          <QtyButton onClick={() => setQuantity(caseSize)}>1 case ({caseSize})</QtyButton>
          <QtyButton onClick={() => setQuantity(palletCans)}>
            1 pallet ({palletCans.toLocaleString("en-CA")})
          </QtyButton>
        </div>
      ) : null}

      {previewLine ? (
        <p className="text-sm text-ink-3">
          {previewLine.priced && previewLine.unitCents !== null && previewLine.lineCents !== null ? (
            <>
              After this add, the line is {formatCAD(previewLine.unitCents)} per {product.unitLabel}.{" "}
              {formatCount(previewLine.quantity, product.unitLabel)}{" "}
              {previewLine.quantity === 1 ? "comes" : "come"} to{" "}
              <strong className="text-ink">{formatCAD(previewLine.lineCents)}</strong>.{" "}
              {product.pricingGroupLabel} would total{" "}
              {formatCount(previewLine.groupQuantity, product.unitLabel)}, which is the{" "}
              {previewLine.tierLabel.toLowerCase()} rate.
            </>
          ) : (
            <>This line is price on request, so it will not change the estimated subtotal.</>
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
          href="/order"
          className="inline-flex min-h-11 items-center rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-brand"
        >
          View order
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

function QtyButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-line px-3 py-2 text-sm font-semibold hover:border-brand"
    >
      {children}
    </button>
  );
}
