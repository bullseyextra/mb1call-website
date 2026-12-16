import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { RetailPromo } from "@/components/catalog/RetailPromo";
import { ButtonLink } from "@/components/ButtonLink";
import { Container, Section } from "@/components/LayoutBits";
import { getProduct } from "@/lib/catalog";
import { formatCAD } from "@/lib/money";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "2027 Marking Paint, Pin Flag and Survey Stake Prices | MB1Call",
  description:
    "2027 MB1Call prices for SOPPEC marking paint, the duo wand, pin flags and wooden survey stakes. Canadian dollars plus tax. Free pallet shipping to major cities.",
  path: "/price-list",
  exactTitle: true,
});

const paintRows = [
  ["fluo-tp", "Fluo TP", "12 cans"],
  ["pro-marker", "Pro Marker", "12 cans"],
  ["mark-and-go", "Mark & Go", "12 cans · chalk paint"],
  ["ideal-spray", "Ideal Spray 360°", "12 cans"],
  ["protect-mark", "Protect Mark", "12 cans"],
  ["tracing", "Tracing - Line Tracer", "12 cans"],
  ["zinc-matte-97", "Galva Zinc Matte 97%", "6 cans per case · pallet 168 cases (1,008 cans)"],
  ["ral-premium", "RAL Premium Acrylic", "6 cans per case · pallet 168 cases (1,008 cans)"],
  ["primer-500", "Primer", "12 cans"],
] as const;

export default function PriceListPage() {
  const duo = getProduct("duo-marking-wand");
  const flag21 = getProduct("pin-flags-21");
  const flag30 = getProduct("pin-flags-30");
  const stakeRows = [
    ["stake-48-unpainted", "48″ × 5/8″ × 1½″", "Unpainted · 50 per bundle", "40 bundles"],
    ["stake-48-pink", "48″ × 5/8″ × 1½″", "Painted · 50 per bundle", "40 bundles"],
    ["stake-24-unpainted", "24″ × 5/8″ × 1½″", "Unpainted · 50 per bundle", "40 or 80 bundles"],
  ] as const;

  return (
    <>
    <div className="overflow-visible border-b-4 border-brand bg-night text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 overflow-visible px-4 py-7 sm:flex-row sm:items-center sm:px-6">
        <Image
          src="/media/logos/logo-onDark.png"
          alt="MB1Call Marking Supplies"
          width={543}
          height={448}
          priority
          className="block h-[120px] w-auto max-w-none shrink-0 object-contain sm:h-[150px]"
          style={{ width: "auto", maxWidth: "none", objectFit: "contain" }}
        />
        <div className="min-w-0 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">
            Marking Supplies · Winnipeg
          </p>
          <h1 className="mt-1 font-display text-5xl uppercase leading-none tracking-tight sm:text-6xl">
            2027 retail price list
          </h1>
          <p className="mt-2 text-white/70">
            Paint · flags · survey stakes · Prices in Canadian dollars + applicable taxes
          </p>
          <p className="mt-3 max-w-xl text-sm text-white/80">
            Prices match the order builder. Build an order and send it as an order request. We
            confirm final prices before shipping.
          </p>
        </div>
      </div>
    </div>
    <Section>
      <Container>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/MB1Call-Price-List-2027.pdf" external>
            Download PDF price list
          </ButtonLink>
          <ButtonLink href="/order" variant="outline">
            Build an order
          </ButtonLink>
        </div>
        <div className="mt-8">
          <RetailPromo />
        </div>

        <h2 className="mt-12 font-display text-3xl">Marking paint</h2>
        <p className="mt-2 text-sm text-muted">Prices per can</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead>
              <tr className="text-muted">
                <th className="py-2 pr-3 font-semibold">Product</th>
                <th className="py-2 pr-3 font-semibold">Single can or mixed case of 12</th>
                <th className="py-2 pr-3 font-semibold">Case · per can</th>
                <th className="py-2 pr-3 font-semibold">10+ cases · per can</th>
                <th className="py-2 font-semibold">Pallet · per can</th>
              </tr>
            </thead>
            <tbody>
              {paintRows.map(([slug, label, note]) => {
                const product = getProduct(slug);
                if (!product || product.pricing.mode !== "cans") return null;
                const prices = product.pricing.breaks;
                return (
                  <tr key={slug} className="border-t border-line">
                    <td className="py-3 pr-3">
                      <Link href={`/products/${slug}`} className="font-semibold hover:text-brand">
                        {label}
                      </Link>
                      {product.badge ? (
                        <span className="ml-2 rounded-full bg-brand px-2 py-0.5 text-xs font-semibold text-night">
                          {product.badge}
                        </span>
                      ) : null}
                      <span className="mt-1 block text-xs text-muted">{note}</span>
                    </td>
                    <td className="py-3 pr-3">{formatCAD(prices.unit)}</td>
                    <td className="py-3 pr-3">{formatCAD(prices.case)}</td>
                    <td className="py-3 pr-3">{formatCAD(prices.tenCases)}</td>
                    <td className="py-3">{formatCAD(prices.pallet)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted">
          A mixed case of different products uses the single-can price until each product reaches a
          full case. Colours of the same product are added together. RAL Premium and Galva Zinc
          Matte 97% are 6 cans per case, and a pallet is 168 cases (1,008 cans). The other paints
          in this table are 12 cans per case, and that pallet price starts at 76 cases (912 cans).
          Five or more pallets are not priced here. Contact MB1Call for special pricing.
        </p>

        {duo && duo.pricing.mode === "quantity" ? (
          <>
            <h2 className="mt-12 font-display text-3xl">Duo wand</h2>
            <p className="mt-3 text-ink-3">
              <Link href={`/products/${duo.slug}`} className="font-semibold text-brand">
                {duo.name}
              </Link>
              : {formatCAD(duo.pricing.breaks[0].unitCents)} each, or{" "}
              {formatCAD(duo.pricing.breaks[1].unitCents)} each when you order 10 or more.
            </p>
          </>
        ) : null}

        <h2 className="mt-12 font-display text-3xl">Pin flags</h2>
        <p className="mt-2 text-sm text-muted">4″ × 5″ flag, all colours. Price per bundle or case.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead>
              <tr className="text-muted">
                <th className="py-2 font-semibold">Size</th>
                <th className="py-2 font-semibold">Bundle of 100</th>
                <th className="py-2 font-semibold">Case of 10 bundles</th>
              </tr>
            </thead>
            <tbody>
              {flag21 && flag21.pricing.mode === "quantity" ? (
                <tr className="border-t border-line">
                  <td className="py-3">
                    <Link href="/products/pin-flags-21" className="font-semibold hover:text-brand">
                      21″ long
                    </Link>
                    <span className="mt-1 block text-xs text-muted">4″ × 5″ flag · all colours</span>
                  </td>
                  <td className="py-3">{formatCAD(flag21.pricing.breaks[0].unitCents)}</td>
                  <td className="py-3">
                    {formatCAD(flag21.pricing.breaks[1].unitCents * 10)}
                  </td>
                </tr>
              ) : null}
              {flag30 && flag30.pricing.mode === "quantity" && flag30.pricing.caseTotalCents ? (
                <tr className="border-t border-line">
                  <td className="py-3">
                    <Link href="/products/pin-flags-30" className="font-semibold hover:text-brand">
                      30″ long
                    </Link>
                    <span className="mt-1 block text-xs text-muted">4″ × 5″ flag · all colours</span>
                  </td>
                  <td className="py-3">{formatCAD(flag30.pricing.breaks[0].unitCents)}</td>
                  <td className="py-3">{formatCAD(flag30.pricing.caseTotalCents)}</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <h2 className="mt-12 font-display text-3xl">Wooden survey stakes (lath)</h2>
        <p className="mt-2 text-sm text-muted">Prices per bundle of 50.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[44rem] text-left text-sm">
            <thead>
              <tr className="text-muted">
                <th className="py-2 pr-3 font-semibold">Size</th>
                <th className="py-2 pr-3 font-semibold">Bundle</th>
                <th className="py-2 pr-3 font-semibold">10+ bundles</th>
                <th className="py-2 pr-3 font-semibold">Pallet</th>
                <th className="py-2 font-semibold">Pallet quantity</th>
              </tr>
            </thead>
            <tbody>
              {stakeRows.map(([slug, size, note, palletQty]) => {
                const product = getProduct(slug);
                if (!product || product.pricing.mode !== "quantity") return null;
                return (
                  <tr key={slug} className="border-t border-line">
                    <td className="py-3 pr-3">
                      <Link href={`/products/${slug}`} className="font-semibold hover:text-brand">
                        {size}
                      </Link>
                      <span className="mt-1 block text-xs text-muted">{note}</span>
                    </td>
                    {product.pricing.breaks.map((band) => (
                      <td key={band.minQty} className="py-3 pr-3">
                        {formatCAD(band.unitCents)}
                      </td>
                    ))}
                    <td className="py-3 text-muted">{palletQty}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-sm text-muted">
          All prices in Canadian dollars + applicable taxes. MB1Call, 7 Valde Avenue, Winnipeg, MB
          R2C 2K8 · 204-777-6590 · info@mb1call.ca
        </p>
      </Container>
    </Section>
    </>
  );
}
