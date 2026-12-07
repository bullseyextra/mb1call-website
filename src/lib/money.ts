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

export function formatCount(count: number, unit: string): string {
  const amount = count.toLocaleString("en-CA");
  if (unit === "each") return `${amount} each`;
  return `${amount} ${count === 1 ? unit : `${unit}s`}`;
}
