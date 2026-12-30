import { formatCAD, formatCount } from "./money";
import type { OrderContact } from "./order-message";
import type { Estimate, EstimatedLine } from "./pricing";
import { site } from "./site";

export const CUSTOMER_EMAIL_LOGO =
  "https://mb1call.ca/email/mb1call-logo-email.png";
export const CUSTOMER_EMAIL_LOGO_WIDTH = 168;
export const CUSTOMER_EMAIL_LOGO_HEIGHT = 139;

const FONT = "Barlow, Arial, Helvetica, sans-serif";
const DISPLAY = "'Barlow Condensed', Arial, Helvetica, sans-serif";

export const CUSTOMER_FINE_PRINT = [
  "This is a pre-tax estimate of the product subtotal, using 2027 MB1Call prices in Canadian dollars.",
  "Taxes are extra.",
  "Pallet orders to major Canadian cities ship free in 2027.",
  "Shipping is extra on other orders.",
  "For 5 or more pallets, contact MB1Call for special pricing.",
].join(" ");

export function renderCustomerOrderEmail({
  reference,
  contact,
  estimate,
}: {
  reference: string;
  contact: OrderContact;
  estimate: Estimate;
}) {
  return {
    html: renderCustomerHtml({ reference, contact, estimate }),
    text: renderCustomerText({ reference, contact, estimate }),
  };
}

export function formatPhoneDisplay(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const local = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  if (local.length === 10) {
    return `${local.slice(0, 3)}-${local.slice(3, 6)}-${local.slice(6)}`;
  }
  return phone;
}

function renderCustomerText({
  reference,
  contact,
  estimate,
}: {
  reference: string;
  contact: OrderContact;
  estimate: Estimate;
}) {
  const lines = estimate.lines.map((line, index) => {
    const colour =
      line.variantName && line.variantName !== line.productName
        ? `, ${line.variantName}`
        : "";
    const sku = line.sku ? ` (item code ${line.sku})` : "";
    return [
      `${index + 1}. ${line.productName}${colour}${sku}`,
      `   Qty: ${formatCount(line.quantity, line.unitLabel)}`,
      `   Unit price: ${unitPriceLabel(line)}`,
      `   Line total: ${lineTotalLabel(line)}`,
    ].join("\n");
  });

  const details = [
    contact.company ? `Company: ${contact.company}` : "",
    `Email: ${contact.email}`,
    contact.phone ? `Phone: ${formatPhoneDisplay(contact.phone)}` : "",
    contact.notes ? `Notes: ${contact.notes}` : "",
  ].filter(Boolean);

  return [
    `Thanks, ${contact.name} — we got your order request`,
    "",
    `Reference: ${reference}`,
    "",
    "Order summary",
    lines.join("\n\n"),
    "",
    `Estimated product subtotal: ${formatCAD(estimate.subtotalCents)} CAD`,
    unpricedNote(estimate),
    "",
    "What happens next",
    "1. We confirm stock and final pricing.",
    "2. We send you a formal estimate and confirmation.",
    "3. Then we ship, or arrange pickup or delivery.",
    "",
    "Your details",
    ...details,
    "",
    CUSTOMER_FINE_PRINT,
    "",
    site.legalName,
    site.address.line,
    site.phoneDisplay,
    site.email,
    "Mon–Fri 8 am–4 pm",
    site.url.replace("https://", ""),
  ]
    .filter((line) => line !== "")
    .join("\n");
}

function renderCustomerHtml({
  reference,
  contact,
  estimate,
}: {
  reference: string;
  contact: OrderContact;
  estimate: Estimate;
}) {
  const rows = estimate.lines.map(htmlLine).join("");
  const notes = contact.notes
    ? `<tr>
        <td style="padding:6px 0 0;font-family:${FONT};font-size:14px;line-height:20px;color:#3d3a46;">
          <strong style="color:#1b1a27;">Notes</strong><br>${escapeHtml(contact.notes).replaceAll("\n", "<br>")}
        </td>
      </tr>`
    : "";
  const company = contact.company
    ? `<tr>
        <td style="padding:0 0 6px;font-family:${FONT};font-size:14px;line-height:20px;color:#3d3a46;">
          <strong style="color:#1b1a27;">Company</strong><br>${escapeHtml(contact.company)}
        </td>
      </tr>`
    : "";

  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>We received your MB1Call order request ${escapeHtml(reference)}</title>
  <!--[if mso]>
  <style type="text/css">
    body, table, td { font-family: Arial, Helvetica, sans-serif !important; }
  </style>
  <![endif]-->
</head>
<body style="margin:0;padding:0;background-color:#efeae3;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#efeae3" style="background-color:#efeae3;">
    <tr>
      <td align="center" bgcolor="#efeae3" style="padding:24px 12px;background-color:#efeae3;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:600px;background-color:#ffffff;">
          <tr>
            <td bgcolor="#000000" style="background-color:#000000;padding:0;border-bottom:4px solid #ff8800;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#000000" style="background-color:#000000;">
                <tr>
                  <td bgcolor="#000000" style="background-color:#000000;padding:22px 24px;">
                    <img src="${CUSTOMER_EMAIL_LOGO}" width="${CUSTOMER_EMAIL_LOGO_WIDTH}" height="${CUSTOMER_EMAIL_LOGO_HEIGHT}" alt="MB1Call" style="display:block;width:${CUSTOMER_EMAIL_LOGO_WIDTH}px;height:${CUSTOMER_EMAIL_LOGO_HEIGHT}px;border:0;">
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 24px 8px;font-family:${DISPLAY};font-size:28px;line-height:34px;color:#1b1a27;font-weight:700;">
              Thanks, ${escapeHtml(contact.name)} — we got your order request
            </td>
          </tr>
          <tr>
            <td style="padding:0 24px 20px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td bgcolor="#ff8800" style="background-color:#ff8800;color:#000000;font-family:${FONT};font-size:13px;font-weight:700;letter-spacing:0.04em;padding:8px 12px;">
                    Reference ${escapeHtml(reference)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:0 24px 8px;font-family:${DISPLAY};font-size:20px;line-height:26px;color:#1b1a27;font-weight:700;">
              Order summary
            </td>
          </tr>
          <tr>
            <td style="padding:0 24px 8px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
                <tr>
                  <th align="left" style="padding:8px 6px;border-bottom:2px solid #1b1a27;font-family:${FONT};font-size:12px;color:#5c5868;font-weight:700;">Product</th>
                  <th align="right" style="padding:8px 6px;border-bottom:2px solid #1b1a27;font-family:${FONT};font-size:12px;color:#5c5868;font-weight:700;">Qty</th>
                  <th align="right" style="padding:8px 6px;border-bottom:2px solid #1b1a27;font-family:${FONT};font-size:12px;color:#5c5868;font-weight:700;">Unit price</th>
                  <th align="right" style="padding:8px 6px;border-bottom:2px solid #1b1a27;font-family:${FONT};font-size:12px;color:#5c5868;font-weight:700;">Line total</th>
                </tr>
                ${rows}
                <tr>
                  <td colspan="3" align="right" style="padding:14px 6px 4px;font-family:${FONT};font-size:15px;color:#1b1a27;font-weight:700;">Estimated product subtotal</td>
                  <td align="right" style="padding:14px 6px 4px;font-family:${FONT};font-size:15px;color:#1b1a27;font-weight:700;white-space:nowrap;">${escapeHtml(formatCAD(estimate.subtotalCents))} CAD</td>
                </tr>
              </table>
              ${
                estimate.unpricedCount
                  ? `<p style="margin:8px 0 0;font-family:${FONT};font-size:13px;line-height:18px;color:#5c5868;">${escapeHtml(unpricedNote(estimate))}</p>`
                  : ""
              }
            </td>
          </tr>
          <tr>
            <td style="padding:20px 24px 8px;font-family:${DISPLAY};font-size:20px;line-height:26px;color:#1b1a27;font-weight:700;">
              What happens next
            </td>
          </tr>
          <tr>
            <td style="padding:0 24px 8px;font-family:${FONT};font-size:15px;line-height:22px;color:#3d3a46;">
              1. We confirm stock and final pricing.<br>
              2. We send you a formal estimate and confirmation.<br>
              3. Then we ship, or arrange pickup or delivery.
            </td>
          </tr>
          <tr>
            <td style="padding:20px 24px 8px;font-family:${DISPLAY};font-size:20px;line-height:26px;color:#1b1a27;font-weight:700;">
              Your details
            </td>
          </tr>
          <tr>
            <td style="padding:0 24px 16px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${company}
                <tr>
                  <td style="padding:0 0 6px;font-family:${FONT};font-size:14px;line-height:20px;color:#3d3a46;">
                    <strong style="color:#1b1a27;">Email</strong><br>${escapeHtml(contact.email)}
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 0 6px;font-family:${FONT};font-size:14px;line-height:20px;color:#3d3a46;">
                    <strong style="color:#1b1a27;">Phone</strong><br>${escapeHtml(formatPhoneDisplay(contact.phone))}
                  </td>
                </tr>
                ${notes}
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:8px 24px 20px;font-family:${FONT};font-size:12px;line-height:18px;color:#6b6776;">
              ${escapeHtml(CUSTOMER_FINE_PRINT)}
            </td>
          </tr>
          <tr>
            <td bgcolor="#000000" style="background-color:#000000;padding:20px 24px;border-top:4px solid #ff8800;font-family:${FONT};font-size:13px;line-height:20px;color:#f6f3ee;">
              ${escapeHtml(site.legalName)}<br>
              ${escapeHtml(site.address.line)}<br>
              <a href="tel:${site.phoneTel}" style="color:#ff8800;text-decoration:none;">${escapeHtml(site.phoneDisplay)}</a><br>
              <a href="mailto:${site.email}" style="color:#ff8800;text-decoration:none;">${escapeHtml(site.email)}</a><br>
              Mon–Fri 8 am–4 pm<br>
              <a href="${site.url}" style="color:#ff8800;text-decoration:none;">mb1call.ca</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function htmlLine(line: EstimatedLine) {
  const colour =
    line.variantName && line.variantName !== line.productName
      ? `<div style="font-family:${FONT};font-size:13px;line-height:18px;color:#3d3a46;">${escapeHtml(line.variantName)}</div>`
      : "";
  const sku = line.sku
    ? `<div style="font-family:${FONT};font-size:12px;line-height:16px;color:#6b6776;">Item code ${escapeHtml(line.sku)}</div>`
    : "";
  return `<tr>
    <td style="padding:10px 6px;border-bottom:1px solid #e4dfd6;vertical-align:top;">
      <div style="font-family:${FONT};font-size:14px;line-height:20px;color:#1b1a27;font-weight:700;">${escapeHtml(line.productName)}</div>
      ${colour}
      ${sku}
    </td>
    <td align="right" style="padding:10px 6px;border-bottom:1px solid #e4dfd6;vertical-align:top;font-family:${FONT};font-size:13px;line-height:18px;color:#1b1a27;white-space:nowrap;">${escapeHtml(formatCount(line.quantity, line.unitLabel))}</td>
    <td align="right" style="padding:10px 6px;border-bottom:1px solid #e4dfd6;vertical-align:top;font-family:${FONT};font-size:13px;line-height:18px;color:#1b1a27;">${escapeHtml(unitPriceLabel(line))}</td>
    <td align="right" style="padding:10px 6px;border-bottom:1px solid #e4dfd6;vertical-align:top;font-family:${FONT};font-size:13px;line-height:18px;color:#1b1a27;">${escapeHtml(lineTotalLabel(line))}</td>
  </tr>`;
}

function unitPriceLabel(line: EstimatedLine) {
  return line.unitCents === null ? "Price on request" : formatCAD(line.unitCents);
}

function lineTotalLabel(line: EstimatedLine) {
  return line.lineCents === null ? "Price on request" : formatCAD(line.lineCents);
}

function unpricedNote(estimate: Estimate) {
  if (!estimate.unpricedCount) return "";
  return `${estimate.unpricedCount} line(s) are price on request and are not in that subtotal.`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
