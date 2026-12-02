# MB1Call website

A production rebuild of [mb1call.ca](https://mb1call.ca) for review before it replaces the live WordPress site.

This is a marketing catalog plus an order estimate. Customers build a line list and see a rough pre-tax product subtotal. There is no payment.

## Local preview

Requires Node.js 20+.

```
npm install
npm run dev
```

Open http://localhost:3000.

```
npm test
npm run build
npm start
```

## Order email

Sending an estimate needs two server environment variables. Add `RESEND_API_KEY` on Vercel as a Secret. Set `ORDER_FROM_EMAIL` to a sender on a domain verified in Resend, for example `MB1Call <info@mb1call.ca>`. `ORDER_TO_EMAIL` is optional and defaults to `info@mb1call.ca`.

See `.env.example`. Do not commit real keys. If the key or from-address is missing, or Resend rejects the send, the order stays in the browser and the page tells the customer to call 204-777-6590 or email info@mb1call.ca.

The order list is stored in the browser under `mb1call-order-v1`.

## Prices

`src/data/catalog.json` is the public price file.

- SOPPEC paint uses minimum suggested resale per can, effective January 1, 2027.
- Quantity breaks (single can, case, 10+ cases, pallet, 5+ pallets, 10+ pallets) use the total cans in that range. Fluo TP and Pro Marker are one range. Marking aerosols are 12 per case and 76 cases per pallet. RAL and Galva are 6 per case and 168 cases per pallet.
- Primer 500 ml has no SKU and no listed case size. The customer picks the tier.
- Accessories are price on request, except the duo marking wand at the 2026 retail price ($66.99 each, $62.99 at 10 or more).
- Pin flags and survey stakes keep the June 2026 retail prices.

Do not put distributor tier prices in this repository. The word on the site is estimate, not quote.

## What’s included

- Next.js App Router, TypeScript, Tailwind CSS
- Full 2027 SOPPEC catalog, pin flags, and survey stakes
- Order builder with a rough pre-tax product estimate and no payment
- Permanent redirects from old WordPress URLs (see `next.config.ts`)
- Live-site logo (`public/media/logos/MB1Call-MarkingPaints.png`) for header chrome, OG, and JSON-LD; homepage hero and about use a transparent lockup (`MB1Call-MarkingPaints-hero.png`) so white “Marking Supplies” reads on a dark surface
- Product photography already on the site. New lines use colour swatches until photos are added
- Unique titles, Open Graph image, JSON-LD, `sitemap.xml`, `robots.txt`
- Canonical host: `https://mb1call.ca`
- Mailto contact form. The old Jotform order link is not part of the main flow
- The June 2026 paint price PDF is no longer linked. Flag and stake prices are on the site

## Deploy

Point DNS at the new host only after this rebuild has been reviewed. Keep `www.mb1call.ca` redirecting to the apex host.
