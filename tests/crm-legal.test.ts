import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function read(path: string) {
  return readFileSync(new URL(path, import.meta.url), "utf8");
}

const terms = read("../src/app/(catalog)/crm-terms/page.tsx");
const privacy = read("../src/app/(catalog)/crm-privacy/page.tsx");
const footer = read("../src/components/Footer.tsx");
const header = read("../src/components/Header.tsx");
const sitemap = read("../src/app/sitemap.ts");
const seo = read("../src/lib/seo.ts");

test("CRM legal pages use estimate wording and today's last-updated date", () => {
  for (const source of [terms, privacy]) {
    assert.match(source, /Last updated: December 30, 2026/);
    assert.doesNotMatch(source, /\bquote\b/i);
    assert.match(source, /info@mb1call\.ca|site\.email/);
  }
});

test("CRM terms cover staff-only use, QuickBooks, as-is, and Manitoba law", () => {
  assert.match(terms, /authorized/);
  assert.match(terms, /QuickBooks Online/);
  assert.match(terms, /pending estimates/);
  assert.match(terms, /no public access/i);
  assert.match(terms, /no fees/i);
  assert.match(terms, /as-is/);
  assert.match(terms, /Manitoba/);
  assert.match(terms, /Canada/);
});

test("CRM privacy covers QuickBooks data, storage, tokens, disconnect, and PIPEDA", () => {
  assert.match(privacy, /Customers/);
  assert.match(privacy, /Contact details/);
  assert.match(privacy, /Items/);
  assert.match(privacy, /Estimates/);
  assert.match(privacy, /Invoices/);
  assert.match(privacy, /internal order tracking/);
  assert.match(privacy, /secure hosted/);
  assert.match(privacy, /staff sign-in/);
  assert.match(privacy, /never sell/i);
  assert.match(privacy, /never share/i);
  assert.match(privacy, /OAuth tokens are stored/);
  assert.match(privacy, /encrypted/);
  assert.match(privacy, /disconnect QuickBooks/);
  assert.match(privacy, /delete data/);
  assert.match(privacy, /PIPEDA/);
});

test("CRM pages stay out of main navigation and remain linked and indexable", () => {
  assert.doesNotMatch(header, /crm-terms|crm-privacy/);
  assert.match(footer, /href="\/crm-terms"/);
  assert.match(footer, /href="\/crm-privacy"/);
  assert.match(sitemap, /\/crm-terms/);
  assert.match(sitemap, /\/crm-privacy/);
  assert.match(seo, /path: "\/crm-terms"/);
  assert.match(seo, /path: "\/crm-privacy"/);
});
