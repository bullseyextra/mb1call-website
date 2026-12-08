import { formatCAD, formatCount } from "@/lib/money";
import { CAN_TIER_LABEL, tierBands, type CanTier } from "@/lib/pricing";
import type { Product } from "@/lib/catalog";
import { productsSharingRange } from "@/lib/catalog";

export function PriceTable({ product }: { product: Product }) {
  const mates = productsSharingRange(product).map((item) => item.name);
  const shared =
    mates.length > 1
      ? `Cans of ${mates.join(" and ")} are added together before the price break is chosen.`
      : `Every colour in ${product.name} is added together before the price break is chosen.`;

  if (product.pricing.mode === "on-request") {
    return (
      <p className="rounded-2xl bg-paper-2 p-4 text-sm text-ink-3">
        Price on request. You can still add it to the order. MB1Call will confirm the price.
        The estimated subtotal leaves this line out.
      </p>
    );
  }

  if (product.pricing.mode === "manual-tier") {
    return (
      <div className="space-y-3">
        <p className="text-sm text-ink-3">{product.pricing.note}</p>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[18rem] text-left text-sm">
          <caption className="sr-only">Primer price tiers per can</caption>
          <thead>
            <tr className="text-muted">
              <th className="py-2 font-semibold">Tier you can select</th>
              <th className="py-2 font-semibold">Per can</th>
            </tr>
          </thead>
          <tbody>
            {(Object.keys(CAN_TIER_LABEL) as CanTier[]).map((tier) => {
              if (product.pricing.mode !== "manual-tier") return null;
              const price = product.pricing.breaks[tier];
              if (price === undefined) return null;
              return (
              <tr key={tier} className="border-t border-line">
                <td className="py-2">{CAN_TIER_LABEL[tier]}</td>
                <td className="py-2">{formatCAD(price)}</td>
              </tr>
              );
            })}
          </tbody>
        </table>
        </div>
      </div>
    );
  }

  if (product.pricing.mode === "quantity") {
    return (
      <div className="space-y-3">
        <p className="text-sm text-ink-3">
          The estimate uses one rate for every {product.unitLabel} in {product.pricingGroupLabel},
          based on the total quantity of that range in the order.
          {product.pricing.casePack && product.pricing.caseTotalCents
            ? ` A full case of ${product.pricing.casePack} is ${formatCAD(product.pricing.caseTotalCents)}. Leftover bundles stay at the bundle price.`
            : ""}
        </p>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[18rem] text-left text-sm">
          <caption className="sr-only">Quantity prices</caption>
          <thead>
            <tr className="text-muted">
              <th className="py-2 font-semibold">When the order reaches</th>
              <th className="py-2 font-semibold">Each {product.unitLabel}</th>
            </tr>
          </thead>
          <tbody>
            {product.pricing.breaks.map((band) => (
              <tr key={band.minQty} className="border-t border-line">
                <td className="py-2">{band.label}</td>
                <td className="py-2">{formatCAD(band.unitCents)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    );
  }

  const bands = tierBands(
    product.pricing.caseSize,
    product.pricing.palletCases,
    product.pricing.capAtPallet === true,
  );
  const fivePalletNote =
    product.slug === "ral-premium"
      ? " For orders of 5 pallets or more, please contact MB1Call for special pricing."
      : " Five or more pallets are not given a lower automatic price. Contact MB1Call for special pricing.";
  return (
    <div className="space-y-3">
      <p className="text-sm text-ink-3">
        {shared} One rate then applies to every can of that product. A mixed case of different
        products stays at the single-can price until each product reaches a full case.
        {product.pricing.capAtPallet ? fivePalletNote : ""}
      </p>
      <div className="overflow-x-auto">
      <table className="w-full min-w-[22rem] text-left text-sm">
        <caption className="sr-only">Price per can by quantity</caption>
        <thead>
          <tr className="text-muted">
            <th className="py-2 font-semibold">Tier</th>
            <th className="py-2 font-semibold">Cans in the range</th>
            <th className="py-2 font-semibold">Per can</th>
          </tr>
        </thead>
        <tbody>
          {bands.map((band) => {
            if (product.pricing.mode !== "cans") return null;
            const price = product.pricing.breaks[band.tier];
            if (price === undefined) return null;
            return (
            <tr key={band.tier} className="border-t border-line">
              <td className="py-2 pr-3">{band.label}</td>
              <td className="py-2 pr-3">
                {band.max === null
                  ? `${formatCount(band.min, "can")} or more`
                  : `${formatCount(band.min, "can")}–${formatCount(band.max, "can")}`}
              </td>
              <td className="py-2">{formatCAD(price)}</td>
            </tr>
            );
          })}
        </tbody>
      </table>
      </div>
    </div>
  );
}
