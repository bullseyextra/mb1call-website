import { site } from "@/lib/site";
import { formatCAD, formatCount } from "@/lib/money";
import type { Estimate } from "@/lib/pricing";

export type OrderContact = {
  name: string;
  company: string;
  email: string;
  phone: string;
  notes: string;
};

export const ESTIMATE_DISCLAIMER = [
  "This is a real-time estimate of the product subtotal. It is pre-tax.",
  "Prices are in Canadian dollars. Applicable taxes are extra.",
  "Pallet orders to a major Canadian city include free shipping on the 2027 retail list. Shipping is extra on other orders.",
  "Ordering 5 or more pallets: contact MB1Call for special pricing.",
  "Final prices and availability to be confirmed by our sales team prior to shipping.",
  "SOPPEC suggested resale prices, where they still apply, are effective January 1, 2027.",
  "Nothing is charged on this website.",
].join(" ");

export function renderOrderEmail({
  reference,
  contact,
  estimate,
  audience,
}: {
  reference: string;
  contact: OrderContact;
  estimate: Estimate;
  audience: "shop" | "customer";
}) {
  const intro =
    audience === "shop"
      ? `New order estimate ${reference} from the MB1Call website.`
      : `We received your MB1Call order estimate ${reference}. Our sales team will confirm the final price and stock prior to shipping.`;

  const lines = estimate.lines.map((line, index) => {
    const sku = line.sku ? `SKU ${line.sku}` : "No SKU listed";
    const money =
      line.lineCents === null
        ? "Price on request — not included in the estimate"
        : line.unitCents === null
          ? `${formatCount(line.quantity, line.unitLabel)} = ${formatCAD(line.lineCents)}`
          : `${formatCount(line.quantity, line.unitLabel)} × ${formatCAD(line.unitCents)} = ${formatCAD(line.lineCents)}`;
    return [
      `${index + 1}. ${line.productName} — ${line.variantName} (${sku})`,
      `   ${money}`,
      `   Tier: ${line.tierLabel}${line.tierNote ? `. ${line.tierNote}` : ""}`,
      `   Range: ${line.groupLabel}, ${formatCount(line.groupQuantity, line.unitLabel)} in this order`,
    ].join("\n");
  });

  return [
    intro,
    "",
    ESTIMATE_DISCLAIMER,
    "",
    `Reference: ${reference}`,
    `Name: ${contact.name}`,
    `Company: ${contact.company || "—"}`,
    `Email: ${contact.email}`,
    `Phone: ${contact.phone || "—"}`,
    `Notes: ${contact.notes || "—"}`,
    "",
    "Lines:",
    lines.join("\n\n"),
    "",
    `Estimated product subtotal: ${formatCAD(estimate.subtotalCents)} CAD`,
    estimate.unpricedCount
      ? `${estimate.unpricedCount} line(s) are price on request and are not in that subtotal.`
      : "Every line has an estimated price.",
    "",
    `${site.legalName}`,
    site.address.line,
    site.phoneDisplay,
    site.email,
  ].join("\n");
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function cleanContact(input: unknown): { ok: true; contact: OrderContact } | { ok: false; error: string } {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Add your contact details." };
  }
  const record = input as Record<string, unknown>;
  const name = oneLine(record.name);
  const company = oneLine(record.company);
  const email = oneLine(record.email).toLowerCase();
  const phone = oneLine(record.phone);
  const notes = typeof record.notes === "string" ? record.notes.replace(/\r/g, "").trim() : "";
  if (name.length < 2 || name.length > 120) {
    return { ok: false, error: "Enter the name we should put on the order." };
  }
  if (!EMAIL.test(email) || email.length > 200) {
    return { ok: false, error: "Enter a valid email so we can reply." };
  }
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7 || phone.length > 40) {
    return { ok: false, error: "Enter a phone number we can reach you on." };
  }
  if (company.length > 160) return { ok: false, error: "Company name is too long." };
  if (notes.length > 2000) return { ok: false, error: "Notes are too long." };
  return { ok: true, contact: { name, company, email, phone, notes } };
}

function oneLine(value: unknown) {
  return typeof value === "string" ? value.replace(/[\r\n]+/g, " ").trim() : "";
}
