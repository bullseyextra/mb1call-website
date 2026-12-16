export function formatCAD(cents: number): string {
  if (!Number.isInteger(cents)) {
    throw new Error("Cents must be a whole number.");
  }
  const negative = cents < 0;
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100);
  const rem = abs % 100;
  const body = `${dollars.toLocaleString("en-CA")}.${String(rem).padStart(2, "0")}`;
  return `${negative ? "-" : ""}$${body}`;
}

export function formatSingleCanPrice(unitCents: number, unitLabel: string): string {
  return `${formatCAD(unitCents)} / ${unitLabel}`;
}

/** Pallet per-can price, then the single-can price. */
export function formatPalletToSingleRange(
  palletCents: number,
  unitCents: number,
  unitLabel: string,
): string {
  return `${formatCAD(palletCents)} – ${formatCAD(unitCents)} / ${unitLabel}`;
}

/** 1-pallet price when present. Otherwise the best break below a pallet. Never 5- or 10-pallet rates. */
export function cardLowFromCanBreaks(breaks: {
  unit?: number;
  case?: number;
  tenCases?: number;
  pallet?: number;
  fivePallets?: number;
  tenPallets?: number;
}): number | null {
  if (typeof breaks.pallet === "number") return breaks.pallet;
  const below = [breaks.tenCases, breaks.case, breaks.unit].filter(
    (amount): amount is number => typeof amount === "number",
  );
  return below.length > 0 ? Math.min(...below) : null;
}

export function cardLowFromQuantityBreaks(
  breaks: readonly { minQty: number; unitCents: number; label: string }[],
  casePack?: number,
  caseTotalCents?: number,
): number | null {
  if (breaks.length === 0) return null;
  const pallet = breaks.filter((band) => /pallet/i.test(band.label));
  if (pallet.length > 0) return Math.min(...pallet.map((band) => band.unitCents));
  const singleMin = Math.min(...breaks.map((band) => band.minQty));
  const below = breaks.filter((band) => band.minQty > singleMin);
  if (below.length > 0) return Math.min(...below.map((band) => band.unitCents));
  if (
    typeof casePack === "number" &&
    typeof caseTotalCents === "number" &&
    casePack > 0 &&
    caseTotalCents % casePack === 0
  ) {
    return caseTotalCents / casePack;
  }
  return breaks.find((band) => band.minQty === singleMin)?.unitCents ?? null;
}

export function formatCardPrice(
  lowCents: number | null,
  highCents: number | null,
  unitLabel: string,
): string {
  if (lowCents === null || highCents === null) return "Price on request";
  if (lowCents >= highCents) return formatSingleCanPrice(highCents, unitLabel);
  const ends = rangeFromBreakRows([{ palletCents: lowCents, unitCents: highCents }]);
  if (!ends || ends.palletCents >= ends.unitCents) return formatSingleCanPrice(highCents, unitLabel);
  return formatPalletToSingleRange(ends.palletCents, ends.unitCents, unitLabel);
}

export function rangeFromBreakRows(
  rows: readonly { palletCents?: number; unitCents?: number }[],
): { palletCents: number; unitCents: number } | null {
  let palletCents: number | null = null;
  let unitCents: number | null = null;
  for (const row of rows) {
    if (typeof row.palletCents === "number") {
      palletCents =
        palletCents === null ? row.palletCents : Math.min(palletCents, row.palletCents);
    }
    if (typeof row.unitCents === "number") {
      unitCents = unitCents === null ? row.unitCents : Math.max(unitCents, row.unitCents);
    }
  }
  if (palletCents === null || unitCents === null) return null;
  return { palletCents, unitCents };
}

export function formatCount(count: number, unit: string): string {
  const amount = count.toLocaleString("en-CA");
  if (unit === "each") return `${amount} each`;
  return `${amount} ${count === 1 ? unit : `${unit}s`}`;
}
