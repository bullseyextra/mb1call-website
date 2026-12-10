"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";
import { EstimateNotice } from "@/components/catalog/EstimateNotice";
import { LineThumb } from "@/components/catalog/LineThumb";
import { getVariant } from "@/lib/catalog";
import { formatCAD, formatCount } from "@/lib/money";
import { ESTIMATE_DISCLAIMER } from "@/lib/order-message";
import { CAN_TIER_LABEL, type CanTier, type Estimate } from "@/lib/pricing";
import { site } from "@/lib/site";

type SendResult = {
  ok: boolean;
  code?: string;
  message?: string;
  reference?: string;
  customerCopy?: boolean;
  emailText?: string;
  estimate?: Estimate;
};

export function OrderBuilder() {
  const { ready, lines, estimate, setQuantity, setTier, removeLine, clear } = useCart();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [fax, setFax] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<SendResult | null>(null);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setSending(true);
    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fax_number: fax,
          contact: { name, company, email, phone, notes },
          lines,
        }),
      });
      const body = (await response.json()) as SendResult;
      setResult(body);
      if (body.ok) clear();
    } catch {
      setError(
        `The order did not send. Call ${site.phoneDisplay} or email ${site.email}. Your list is still on this page.`,
      );
    } finally {
      setSending(false);
    }
  }

  if (!ready) {
    return <p className="text-ink-3">Loading your order…</p>;
  }

  if (result?.ok && result.estimate && result.reference) {
    return (
      <Confirmation
        reference={result.reference}
        email={email}
        customerCopy={result.customerCopy === true}
        estimate={result.estimate}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <EstimateNotice />
      {lines.length === 0 ? (
        <div className="rounded-3xl bg-cream p-6 ring-1 ring-line">
          <h2 className="font-display text-3xl">Your order is empty</h2>
          <p className="mt-2 text-ink-3">
            Pick a colour and quantity in the order builder. The estimate updates as you add lines.
          </p>
          <Link
            href="/order"
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-night"
          >
            Build an order
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {estimate.lines.map((line) => {
            const found = getVariant(line.variantId);
            const manual = found?.product.pricing.mode === "manual-tier" ? found.product.pricing : null;
            return (
              <li key={line.variantId} className="rounded-3xl bg-cream p-5 ring-1 ring-line">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <LineThumb variantId={line.variantId} />
                    <div>
                    <h2 className="font-display text-2xl">
                      {line.productName}
                      {line.variantName === line.productName ? null : (
                        <span className="text-ink-3"> · {line.variantName}</span>
                      )}
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      {line.sku ? `SKU ${line.sku}` : "No SKU listed"}
                    </p>
                    </div>
                  </div>
                  <p className="font-semibold">
                    {line.lineCents === null ? "Price on request" : formatCAD(line.lineCents)}
                  </p>
                </div>
                <p className="mt-3 text-sm text-ink-3">
                  {line.tierLabel}
                  {line.unitCents !== null
                    ? ` · ${formatCAD(line.unitCents)} per ${line.unitLabel}`
                    : ""}
                  . Range total: {formatCount(line.groupQuantity, line.unitLabel)} of {line.groupLabel}.
                  {line.tierNote ? ` ${line.tierNote}` : ""}
                </p>
                <div className="mt-4 flex flex-wrap items-end gap-3">
                  <label className="text-sm font-semibold">
                    Quantity
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={100000}
                      step={1}
                      value={line.quantity}
                      onChange={(event) => {
                        const next = Number(event.target.value);
                        if (Number.isInteger(next)) setQuantity(line.variantId, next);
                      }}
                      className="mt-1 block w-28 rounded-2xl border border-line bg-paper px-3 py-2 font-normal"
                    />
                  </label>
                  {manual ? (
                    <label className="text-sm font-semibold">
                      Tier
                      <select
                        value={found?.product ? lines.find((item) => item.variantId === line.variantId)?.tier ?? "unit" : "unit"}
                        onChange={(event) => setTier(line.variantId, event.target.value as CanTier)}
                        className="mt-1 block rounded-2xl border border-line bg-paper px-3 py-2 font-normal"
                      >
                        {(Object.keys(CAN_TIER_LABEL) as CanTier[]).map((tier) => (
                          <option key={tier} value={tier}>
                            {CAN_TIER_LABEL[tier]}
                          </option>
                        ))}
                      </select>
                    </label>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => removeLine(line.variantId)}
                    className="min-h-11 rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-brand"
                  >
                    Remove
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <div className="rounded-3xl bg-night p-5 text-white">
        <p className="text-sm uppercase tracking-[0.18em] text-brand">Estimated product subtotal</p>
        <p className="mt-2 font-display text-4xl">{formatCAD(estimate.subtotalCents)}</p>
        <p className="mt-2 text-sm text-white/75">Pre-tax. Shipping not included.</p>
        {estimate.unpricedCount > 0 ? (
          <p className="mt-2 text-sm text-white/75">
            {estimate.unpricedCount === 1
              ? "1 line is price on request and is not included in this estimate."
              : `${estimate.unpricedCount} lines are price on request and are not included in this estimate.`}
          </p>
        ) : null}
      </div>

      <fieldset className="space-y-4 rounded-3xl bg-cream p-5 ring-1 ring-line" disabled={lines.length === 0}>
        <legend className="px-1 font-display text-3xl">Send this estimate</legend>
        <p className="text-sm text-ink-3">
          MB1Call reads the full line list. There is no payment on this page.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Name" value={name} onChange={setName} autoComplete="name" required />
          <Field label="Company" value={company} onChange={setCompany} autoComplete="organization" />
          <Field label="Email" value={email} onChange={setEmail} type="email" autoComplete="email" required />
          <Field label="Phone" value={phone} onChange={setPhone} type="tel" autoComplete="tel" required />
        </div>
        <label className="block text-sm font-semibold">
          Notes
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            rows={4}
            className="mt-2 w-full rounded-2xl border border-line bg-paper px-3 py-2 font-normal"
          />
        </label>
        <label className="absolute -left-[9999px]" aria-hidden="true">
          Fax
          <input
            tabIndex={-1}
            autoComplete="off"
            value={fax}
            onChange={(event) => setFax(event.target.value)}
          />
        </label>
        {error ? (
          <p role="alert" className="text-sm text-brand">
            {error}
          </p>
        ) : null}
        {result && !result.ok ? <Fallback result={result} /> : null}
        <button
          type="submit"
          disabled={sending || lines.length === 0}
          className="inline-flex min-h-11 items-center rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-night hover:bg-brand-dark disabled:opacity-60"
        >
          {sending ? "Sending estimate…" : "Send estimate to MB1Call"}
        </button>
      </fieldset>
      <p className="text-sm text-muted">{ESTIMATE_DISCLAIMER}</p>
    </form>
  );
}

function Confirmation({
  reference,
  email,
  customerCopy,
  estimate,
}: {
  reference: string;
  email: string;
  customerCopy: boolean;
  estimate: Estimate;
}) {
  return (
    <div className="space-y-6" role="status">
      <div className="rounded-3xl bg-cream p-6 ring-1 ring-line">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">Estimate sent</p>
        <h2 className="mt-2 font-display text-4xl">We have your order estimate</h2>
        <p className="mt-3 text-ink-3">
          Reference <strong className="text-ink">{reference}</strong>. A copy went to {site.email}.
          {customerCopy
            ? ` Another copy went to ${email}.`
            : ` We could not send a copy to ${email}. Keep this reference and call if you do not hear back.`}
        </p>
        <p className="mt-3 text-ink-3">Nothing has been charged. Final prices to be confirmed by our sales team prior to shipping, along with stock, taxes, and shipping.</p>
      </div>
      <ul className="space-y-3">
        {estimate.lines.map((line) => (
          <li key={line.variantId} className="flex items-center gap-3 rounded-2xl bg-cream px-4 py-3 text-sm ring-1 ring-line">
            <LineThumb variantId={line.variantId} />
            <span>
            <span className="font-semibold">
              {line.variantName === line.productName
                ? line.productName
                : `${line.productName} · ${line.variantName}`}
            </span>
            <span className="mt-1 block text-ink-3">
              {formatCount(line.quantity, line.unitLabel)} · {line.tierLabel} ·{" "}
              {line.lineCents === null ? "Price on request" : formatCAD(line.lineCents)}
            </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="font-display text-3xl">
        Estimated product subtotal {formatCAD(estimate.subtotalCents)}
      </p>
      <EstimateNotice />
      <Link href="/shop" className="inline-flex text-sm font-semibold text-brand">
        Back to the catalog
      </Link>
    </div>
  );
}

function Fallback({ result }: { result: SendResult }) {
  const text = result.emailText ?? "";
  const subject = encodeURIComponent(`MB1Call order estimate ${result.reference ?? ""}`.trim());
  const mailto = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
  return (
    <div role="alert" className="space-y-3 rounded-2xl bg-paper-2 p-4 text-sm">
      <p className="font-semibold text-ink">We could not send this automatically.</p>
      <p className="text-ink-3">
        {result.message ??
          "Email sending is not available right now. Your order is still listed above."}{" "}
        Call <a className="font-semibold text-brand" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or
        email <a className="font-semibold text-brand" href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      {text ? (
        <>
          <a href={mailto} className="inline-flex font-semibold text-brand">
            Open this estimate in your email app
          </a>
          <textarea readOnly value={text} rows={8} className="w-full rounded-2xl border border-line bg-paper px-3 py-2" />
        </>
      ) : null}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-2xl border border-line bg-paper px-3 py-2 font-normal"
      />
    </label>
  );
}
