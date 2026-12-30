import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  CUSTOMER_EMAIL_LOGO,
  CUSTOMER_EMAIL_LOGO_HEIGHT,
  CUSTOMER_EMAIL_LOGO_WIDTH,
  formatPhoneDisplay,
  renderCustomerOrderEmail,
} from "../src/lib/customer-email.ts";
import type { Estimate } from "../src/lib/pricing.ts";

const contact = {
  name: "Jane Doe",
  company: "Example Contracting",
  email: "jane@example.com",
  phone: "2045550100",
  notes: "Leave at the counter.",
};

const estimate: Estimate = {
  subtotalCents: 10632,
  unpricedCount: 0,
  lines: [
    {
      variantId: "541525USCAN",
      productId: "fluo-tp",
      productName: "Fluo TP",
      variantName: "Pink",
      sku: "541525USCAN",
      quantity: 12,
      unitLabel: "can",
      unitCents: 886,
      lineCents: 10632,
      tier: "case",
      tierLabel: "Case",
      groupQuantity: 12,
      groupLabel: "Fluo TP",
      priced: true,
    },
  ],
};

test("customer email is branded HTML with a matching plain-text alternative", () => {
  const email = renderCustomerOrderEmail({
    reference: "MB-20261230-AB12",
    contact,
    estimate,
  });

  assert.match(email.html, /Thanks, Jane Doe — we got your order request/);
  assert.match(email.html, /Reference MB-20261230-AB12/);
  assert.match(email.html, new RegExp(CUSTOMER_EMAIL_LOGO.replaceAll(".", "\\.")));
  assert.match(email.html, new RegExp(`width="${CUSTOMER_EMAIL_LOGO_WIDTH}"`));
  assert.match(email.html, new RegExp(`height="${CUSTOMER_EMAIL_LOGO_HEIGHT}"`));
  assert.match(email.html, /bgcolor="#000000"/);
  assert.match(email.html, /background-color:#000000/);
  assert.doesNotMatch(email.html, /background:#/);
  assert.doesNotMatch(email.html, /prefers-color-scheme/);
  assert.doesNotMatch(email.html, /logo-onDark/);
  assert.match(email.html, /#ff8800/);
  assert.match(email.html, /Barlow/);
  assert.match(email.html, /Fluo TP/);
  assert.match(email.html, /Pink/);
  assert.match(email.html, /Item code 541525USCAN/);
  assert.match(email.html, /12 cans/);
  assert.match(email.html, /\$8\.86/);
  assert.match(email.html, /\$106\.32 CAD/);
  assert.match(email.html, /What happens next/);
  assert.match(email.html, /formal estimate and confirmation/);
  assert.match(email.html, /204-555-0100/);
  assert.match(email.html, /Leave at the counter/);
  assert.match(email.html, /Mon–Fri 8 am–4 pm/);
  assert.match(email.html, /mb1call\.ca/);
  assert.doesNotMatch(email.html, /\bquote\b/i);
  assert.doesNotMatch(email.html, /Range:/);
  assert.doesNotMatch(email.html, /Every line has an estimated price/);

  assert.match(email.text, /Thanks, Jane Doe — we got your order request/);
  assert.match(email.text, /Reference: MB-20261230-AB12/);
  assert.match(email.text, /Estimated product subtotal: \$106\.32 CAD/);
  assert.match(email.text, /formal estimate and confirmation/);
  assert.doesNotMatch(email.text, /\bquote\b/i);
  assert.doesNotMatch(email.text, /Range:/);
  assert.doesNotMatch(email.text, /Every line has an estimated price/);
});

test("customer email omits empty notes and escapes HTML", () => {
  const email = renderCustomerOrderEmail({
    reference: "MB-20261230-SAFE",
    contact: {
      ...contact,
      name: 'Jane <script>alert(1)</script>',
      notes: "",
    },
    estimate,
  });
  assert.doesNotMatch(email.html, /<script>/);
  assert.match(email.html, /Jane &lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.doesNotMatch(email.html, />Notes</);
  assert.doesNotMatch(email.text, /Notes:/);
});

test("shop email stays the existing plain-text layout", () => {
  const shop = readFileSync(
    new URL("../src/lib/order-message.ts", import.meta.url),
    "utf8",
  );
  assert.match(shop, /New order request \$\{reference\} from the MB1Call website/);
  assert.match(shop, /Range: \$\{line\.groupLabel\}/);
  assert.match(shop, /Every line has an estimated price/);
  assert.equal(formatPhoneDisplay("2045550100"), "204-555-0100");
});

test("email header logo is an opaque black PNG", () => {
  const png = readFileSync(
    new URL("../public/email/mb1call-logo-email.png", import.meta.url),
  );
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(png[25], 2, "PNG colour type must be RGB, with no alpha");
  assert.equal(png.readUInt32BE(16), 336);
  assert.equal(png.readUInt32BE(20), 277);
});

test("order route sends HTML only on the customer copy", () => {
  const route = readFileSync(
    new URL("../src/app/api/order/route.ts", import.meta.url),
    "utf8",
  );
  assert.match(route, /renderCustomerOrderEmail/);
  assert.match(route, /html: customerEmail\.html/);
  assert.match(route, /audience: "shop"/);
  assert.doesNotMatch(route, /audience: "customer"/);
  assert.match(route, /sendWebsiteOrderToCrm/);
});
