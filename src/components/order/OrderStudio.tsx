"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AddToOrder } from "@/components/catalog/AddToOrder";
import { LineThumb } from "@/components/catalog/LineThumb";
import { useCart } from "@/components/cart/CartProvider";
import {
  categories,
  productsInCategory,
  singleUnitCents,
  type CategoryId,
} from "@/lib/catalog";
import { formatCAD, formatCount } from "@/lib/money";

export function OrderStudio() {
  const [categoryId, setCategoryId] = useState<CategoryId>("construction");
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const items = productsInCategory(categoryId);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div>
        <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Catalog categories">
          {categories.map((category) => {
            const selected = category.id === categoryId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setCategoryId(category.id);
                  setOpenSlug(null);
                }}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                  selected ? "bg-brand text-night" : "bg-cream text-ink ring-1 ring-line"
                }`}
              >
                {category.navLabel}
              </button>
            );
          })}
        </div>
        <ul className="mt-6 grid items-start gap-4 sm:grid-cols-2">
          {items.map((product) => {
            const open = openSlug === product.slug;
            const unit = singleUnitCents(product);
            return (
              <li key={product.slug} className="rounded-3xl bg-cream ring-1 ring-line">
                <button
                  type="button"
                  className="flex w-full items-center gap-3 p-3 text-left"
                  aria-expanded={open}
                  onClick={() => setOpenSlug(open ? null : product.slug)}
                >
                  <span className="grid h-24 w-16 shrink-0 place-items-center">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt=""
                        width={120}
                        height={280}
                        className="h-24 w-auto object-contain"
                      />
                    ) : (
                      <span
                        className="h-10 w-10 rounded-full border border-white/40"
                        style={{ backgroundColor: product.variants[0]?.swatch ?? "#3a3f4b" }}
                      />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-2xl leading-none">{product.name}</span>
                    <span className="mt-1 block text-sm text-ink-3">
                      {unit === null ? "Price on request" : `${formatCAD(unit)} / ${product.unitLabel}`}
                    </span>
                  </span>
                  <span className="text-sm font-semibold text-brand">{open ? "Close" : "Add"}</span>
                </button>
                {open ? (
                  <div className="border-t border-line p-3">
                    <AddToOrder slug={product.slug} />
                    <Link
                      href={`/products/${product.slug}`}
                      className="mt-3 inline-flex text-sm font-semibold text-brand"
                    >
                      Product details
                    </Link>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
      <EstimateSummary />
    </div>
  );
}

function EstimateSummary() {
  const { ready, estimate } = useCart();
  return (
    <aside className="order-first sticky top-20 z-20 rounded-3xl bg-night p-5 text-white ring-1 ring-white/10 lg:order-none">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Running estimate</p>
      <p className="mt-2 font-display text-4xl">{ready ? formatCAD(estimate.subtotalCents) : "—"}</p>
      <p className="mt-1 text-sm text-white/70">Pre-tax. Shipping not included.</p>
      {estimate.unpricedCount > 0 ? (
        <p className="mt-2 text-sm text-white/70">
          {estimate.unpricedCount === 1
            ? "1 line is price on request and is not included."
            : `${estimate.unpricedCount} lines are price on request and are not included.`}
        </p>
      ) : null}
      <ul className="mt-4 space-y-2 text-sm">
        {estimate.lines.slice(0, 6).map((line) => (
          <li key={line.variantId} className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-2">
              <LineThumb variantId={line.variantId} />
              <span>
              {line.variantName === line.productName
                ? line.productName
                : `${line.productName} · ${line.variantName}`}
              <span className="block text-xs text-white/60">
                {formatCount(line.quantity, line.unitLabel)}
              </span>
              </span>
            </span>
            <span className="shrink-0">
              {line.lineCents === null ? "On request" : formatCAD(line.lineCents)}
            </span>
          </li>
        ))}
      </ul>
      {estimate.lines.length > 6 ? (
        <p className="mt-2 text-xs text-white/60">+ {estimate.lines.length - 6} more lines</p>
      ) : null}
      <Link
        href="/order/review"
        className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-night hover:bg-brand-dark"
      >
        Review and send
      </Link>
    </aside>
  );
}
