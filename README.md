# MB1Call website

A production rebuild of [mb1call.ca](https://mb1call.ca) for review before it replaces the live WordPress site.

This is a marketing catalog plus an order estimate. Customers build a line list and see a real-time pre-tax product subtotal. There is no payment.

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

mb1call.ca mail is on Microsoft 365. The site sends the estimate with the Microsoft Graph `sendMail` API, as `info@mb1call.ca`, to `info@mb1call.ca`. Reply-To is the customer. A second message tries to copy the customer.

On Vercel, add these four values as Secrets (Production and Preview). Do not commit them.

| Name | What it is |
| --- | --- |
| `MS_TENANT_ID` | Directory (tenant) ID |
| `MS_CLIENT_ID` | Application (client) ID |
| `MS_CLIENT_SECRET` | Client secret value, not the secret ID |
| `ORDER_SENDER_MAILBOX` | `info@mb1call.ca` |

If any of them is missing, or Microsoft refuses the send, the order stays in the browser. The page tells the customer to call 204-777-6590 or email info@mb1call.ca.

## Order board

After the shop email succeeds, the same server route also posts the order to the MB1Call order board. The browser never calls the board. A board failure is logged on the server and does not change the customer result.

On Vercel, add these two values as Secrets (Production and Preview). Do not commit them.

| Name | What it is |
| --- | --- |
| `CRM_APP_TOKEN` | Grok Build team API key. Sent as `x-cursor-app-token`. |
| `CRM_INTAKE_SECRET` | The CRM app secret `MB1CALL_INTAKE_SECRET`. Sent as `x-mb1call-intake-secret`. |

### Set this up in Microsoft (no coding)

These steps follow the current Microsoft Learn guides linked below. You need someone who can register apps and grant admin consent, and someone who can run Exchange Online PowerShell if you lock the app to one mailbox.

1. Open the [Microsoft Entra admin center](https://entra.microsoft.com) and go to **Identity > Applications > App registrations > New registration**. Name it something like “MB1Call website orders”. Choose **Accounts in this organizational directory only**. You can leave the redirect URI empty. Select **Register**. See [Register an application](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app).
2. On the app’s **Overview** page, copy **Application (client) ID** into `MS_CLIENT_ID` and **Directory (tenant) ID** into `MS_TENANT_ID`.
3. Open **API permissions > Add a permission > Microsoft Graph > Application permissions**. Search for **Mail.Send**, check it, and select **Add permissions**. This must be the Application permission, not the Delegated one. See [Get access without a user](https://learn.microsoft.com/en-us/graph/auth-v2-service) and [sendMail](https://learn.microsoft.com/en-us/graph/api/user-sendmail?view=graph-rest-1.0).
4. On **API permissions**, select **Grant admin consent** for the organization. The Mail.Send row should say **Granted**. If you change permissions later, grant consent again.
5. Open **Certificates & secrets > Client secrets > New client secret**. Add a description and an expiry. Microsoft limits a secret to **24 months or less** and recommends **less than 12 months**. Select **Add**, then copy the **Value** immediately. That value is `MS_CLIENT_SECRET`. It is not shown again. Write down the expiry and renew the secret before that date, then update Vercel. See [Add and manage app credentials](https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-credentials?tabs=client-secret). Microsoft prefers a certificate over a secret for production; this site uses the secret the steps above create.
6. Set `ORDER_SENDER_MAILBOX` to `info@mb1call.ca`. The mailbox needs an Exchange Online license. The app sends as that mailbox.
7. Limit the app so it can send only as `info@mb1call.ca`, not as every mailbox in the tenant. A tenant-wide Mail.Send grant can send as anyone. Microsoft’s current way to scope an app is [Exchange Online RBAC for Applications](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac), which replaces application access policies. An Exchange administrator, in Exchange Online PowerShell, creates a management scope for that one mailbox and assigns the role **Application Mail.Send** to this app with that scope. Important: permissions granted in Entra and permissions granted in Exchange are added together. An unscoped Mail.Send consent in Entra is **not** limited by the Exchange scope. If you use the Exchange role assignment, remove the organization-wide Mail.Send consent in Entra so the Exchange scope is what actually applies. The older option, which does limit an Entra Mail.Send grant, is an [application access policy](https://learn.microsoft.com/en-us/graph/auth-limit-mailbox-access): put only `info@mb1call.ca` in a mail-enabled security group, then run `New-ApplicationAccessPolicy` with `AccessRight RestrictAccess` for this app’s client ID. Test with `Test-ApplicationAccessPolicy`. Policy changes can take more than an hour to apply.

The order list is stored in the browser under `mb1call-order-v1`.

## Prices

`src/data/catalog.json` is the public price file.

- SOPPEC paint uses minimum suggested resale per can, effective January 1, 2027.
- The 2027 MB1Call retail list prices a single can or mixed case, a case, 10+ cases, and a pallet. Aerosols packed 12 to a case still start the pallet price at 76 cases (912 cans). Fluo TP and Pro Marker do not share a case price. Their pallet rate is $6.67 per can. RAL Premium and Galva Zinc Matte 97% are 6 per case, and a pallet is 168 cases (1,008 cans). Galva Zinc Alu Gloss uses that same pallet and is not on the retail list. Five or more pallets are special pricing by request, not an automatic lower rate. Products not on the retail list keep their earlier prices.
- Primer 500 ml has no SKU and no listed case size. The customer picks the tier.
- Accessories are price on request, except the duo marking wand at the 2027 retail price ($68.99 each, $63.99 at 10 or more).
- Fluo TP and Pro Marker pallet price on the MB1Call 2027 retail list is $6.67 per can. Do not change it to $6.66.
- Pin flags and survey stakes keep the June 2026 retail prices.

Do not put distributor tier prices in this repository. The word on the site is estimate, not quote.

## What’s included

- Next.js App Router, TypeScript, Tailwind CSS
- Full 2027 SOPPEC catalog, pin flags, and survey stakes
- Order builder with a real-time pre-tax product estimate and no payment
- Permanent redirects from old WordPress URLs (see `next.config.ts`)
- Live-site logo (`public/media/logos/MB1Call-MarkingPaints.png`) for header chrome, OG, and JSON-LD; homepage hero and about use a transparent lockup (`MB1Call-MarkingPaints-hero.png`) so white “Marking Supplies” reads on a dark surface
- Product photography already on the site. New lines use colour swatches until photos are added
- Unique titles, Open Graph image, JSON-LD, `sitemap.xml`, `robots.txt`
- Canonical host: `https://mb1call.ca`
- Mailto contact form. The old Jotform order link is not part of the main flow
- The June 2026 paint price PDF is no longer linked. Flag and stake prices are on the site

## Deploy

Point DNS at the new host only after this rebuild has been reviewed. Keep `www.mb1call.ca` redirecting to the apex host.
