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
