import type { Metadata } from "next";
import Link from "next/link";
import { EstimateNotice } from "@/components/catalog/EstimateNotice";
import { ButtonLink } from "@/components/ButtonLink";
import { Container, Eyebrow, Heading, Prose, Section } from "@/components/LayoutBits";
import { getProduct, productsInCategory } from "@/lib/catalog";
import { formatCAD } from "@/lib/money";
import { pageMeta, pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageMeta(pageSeo.priceList);

export default function PriceListPage() {
  const flags = productsInCategory("flags");
  const stakes = productsInCategory("stakes");
  const duo = getProduct("duo-marking-wand");

  return (
    <Section>
      <Container>
        <Eyebrow>Estimates</Eyebrow>
        <Heading as="h1" className="mt-3">
          Prices
        </Heading>
        <Prose className="mt-6">
          <p>
            SOPPEC paint prices on this site are the minimum suggested resale per can from the
            2027 list. They are effective January 1, 2027. The order builder applies the break
            for the total cans in a range: single can, case, 10 or more cases, pallet, 5 or more
            pallets, and 10 or more pallets.
          </p>
          <p>
            Marking aerosols are 12 cans per case and 76 cases per pallet. RAL Premium and Galva
            are 6 cans per case and 168 cases per pallet. Primer 500 ml has no SKU and no listed
            case size, so you choose the tier. Fluo TP and Pro Marker share one range.
          </p>
          <p>
            Accessories other than the duo marking wand are price on request. Pin flags, survey
            stakes, and the duo wand keep MB1Call&apos;s 2026 retail prices, shown below and on
            their product pages.
          </p>
        </Prose>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/order">Build an order</ButtonLink>
          <ButtonLink href="/shop" variant="outline">
            Browse products
          </ButtonLink>
        </div>
        <div className="mt-8">
          <EstimateNotice />
        </div>

        <h2 className="mt-12 font-display text-3xl">Pin flags, 2026 retail</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-sm">
            <thead>
              <tr className="text-muted">
                <th className="py-2 font-semibold">Product</th>
                <th className="py-2 font-semibold">Bundle of 100</th>
                <th className="py-2 font-semibold">10 or more bundles</th>
              </tr>
            </thead>
            <tbody>
              {flags.map((product) =>
                product.pricing.mode === "quantity" ? (
                  <tr key={product.slug} className="border-t border-line">
                    <td className="py-3">
                      <Link href={`/products/${product.slug}`} className="font-semibold hover:text-brand">
                        {product.name}
                      </Link>
                    </td>
                    <td className="py-3">{formatCAD(product.pricing.breaks[0].unitCents)}</td>
                    <td className="py-3">{formatCAD(product.pricing.breaks[1].unitCents)} each</td>
                  </tr>
                ) : null,
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted">
          A case is 10 bundles. At 10 or more bundles of the same length, any colour, every bundle
          uses the case rate. 21-inch case price is $136.00. 30-inch case price is $155.00.
        </p>

        <h2 className="mt-12 font-display text-3xl">Survey stakes, 2026 retail</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[40rem] text-left text-sm">
            <thead>
              <tr className="text-muted">
                <th className="py-2 font-semibold">Bundle of 50</th>
                <th className="py-2 font-semibold">1–9</th>
                <th className="py-2 font-semibold">10–39</th>
                <th className="py-2 font-semibold">40 or more</th>
              </tr>
            </thead>
            <tbody>
              {stakes.map((product) =>
                product.pricing.mode === "quantity" ? (
                  <tr key={product.slug} className="border-t border-line">
                    <td className="py-3">
                      <Link href={`/products/${product.slug}`} className="font-semibold hover:text-brand">
                        {product.name}
                      </Link>
                    </td>
                    {product.pricing.breaks.map((band) => (
                      <td key={band.minQty} className="py-3">
                        {formatCAD(band.unitCents)}
                      </td>
                    ))}
                  </tr>
                ) : null,
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted">
          Prices are per bundle. Forty bundles is the pallet rate. The 24-inch lath is also packed
          in 80-bundle pallets; the pallet price still starts at 40 bundles.
        </p>

        {duo && duo.pricing.mode === "quantity" ? (
          <>
            <h2 className="mt-12 font-display text-3xl">Duo marking wand, 2026 retail</h2>
            <p className="mt-3 text-ink-3">
              <Link href={`/products/${duo.slug}`} className="font-semibold text-brand">
                {duo.name}
              </Link>
              : {formatCAD(duo.pricing.breaks[0].unitCents)} each, or{" "}
              {formatCAD(duo.pricing.breaks[1].unitCents)} each at 10 or more. Other accessories are
              price on request.
            </p>
          </>
        ) : null}
      </Container>
    </Section>
  );
}
