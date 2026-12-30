import { randomInt } from "node:crypto";
import { products } from "@/lib/catalog";
import { sendWebsiteOrderToCrm } from "@/lib/crm-intake";
import { graphMailConfig, sendGraphMail, shopMailbox } from "@/lib/graph-mail";
import { renderCustomerOrderEmail } from "@/lib/customer-email";
import { cleanContact, renderOrderEmail } from "@/lib/order-message";
import { estimateLines, isCanTier, type CartLineInput } from "@/lib/pricing";
import { site } from "@/lib/site";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!sameOrigin(request)) {
    return Response.json(
      {
        ok: false,
        code: "forbidden",
        message: `Send the order from the MB1Call site, or call ${site.phoneDisplay}.`,
      },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, code: "invalid", message: "That order could not be read." }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return Response.json({ ok: false, code: "invalid", message: "That order could not be read." }, { status: 400 });
  }
  const record = body as Record<string, unknown>;
  if (typeof record.fax_number === "string" && record.fax_number.trim()) {
    return Response.json({ ok: false, code: "invalid", message: "That order could not be sent." }, { status: 400 });
  }

  const contactResult = cleanContact(record.contact);
  if (!contactResult.ok) {
    return Response.json({ ok: false, code: "invalid", message: contactResult.error }, { status: 400 });
  }
  const linesResult = parseLines(record.lines);
  if (!linesResult.ok) {
    return Response.json({ ok: false, code: "invalid", message: linesResult.error }, { status: 400 });
  }
  const priced = estimateLines(linesResult.lines, products);
  if (!priced.ok) {
    return Response.json({ ok: false, code: "invalid", message: priced.error }, { status: 400 });
  }

  const reference = makeReference();
  const shopText = renderOrderEmail({
    reference,
    contact: contactResult.contact,
    estimate: priced.estimate,
    audience: "shop",
  });
  const customerEmail = renderCustomerOrderEmail({
    reference,
    contact: contactResult.contact,
    estimate: priced.estimate,
  });

  if (!graphMailConfig()) {
    return Response.json(
      {
        ok: false,
        code: "email_not_configured",
        message: `Email is not set up on the server yet. Call ${site.phoneDisplay} or email ${site.email}. Your list is still on this page.`,
        reference,
        emailText: shopText,
        estimate: priced.estimate,
      },
      { status: 503 },
    );
  }

  const shop = await sendGraphMail({
    to: shopMailbox,
    replyTo: contactResult.contact.email,
    subject: `Order request ${reference} from ${contactResult.contact.name}`,
    text: shopText,
  });
  if (!shop.ok) {
    return Response.json(
      {
        ok: false,
        code: "send_failed",
        message: `We could not email ${site.email}. Call ${site.phoneDisplay} or use the message below.`,
        reference,
        emailText: shopText,
        estimate: priced.estimate,
      },
      { status: 502 },
    );
  }

  const copy = await sendGraphMail({
    to: contactResult.contact.email,
    replyTo: shopMailbox,
    subject: `We received your MB1Call order request ${reference}`,
    text: customerEmail.text,
    html: customerEmail.html,
  });

  try {
    await sendWebsiteOrderToCrm({
      reference,
      contact: contactResult.contact,
      estimate: priced.estimate,
    });
  } catch {
    console.error("CRM intake failed.", { reference, reason: "unexpected" });
  }

  return Response.json({
    ok: true,
    reference,
    customerCopy: copy.ok,
    estimate: priced.estimate,
  });
}

function parseLines(input: unknown): { ok: true; lines: CartLineInput[] } | { ok: false; error: string } {
  if (!Array.isArray(input) || input.length === 0) {
    return { ok: false, error: "Add at least one product before sending." };
  }
  const lines: CartLineInput[] = [];
  for (const item of input) {
    if (!item || typeof item !== "object") return { ok: false, error: "A line is incomplete." };
    const record = item as Record<string, unknown>;
    if (typeof record.variantId !== "string" || typeof record.quantity !== "number") {
      return { ok: false, error: "A line is incomplete." };
    }
    if (typeof record.tier === "string" && !isCanTier(record.tier)) {
      return { ok: false, error: "That price tier is not recognized." };
    }
    lines.push({
      variantId: record.variantId,
      quantity: record.quantity,
      tier: typeof record.tier === "string" && isCanTier(record.tier) ? record.tier : undefined,
    });
  }
  return { ok: true, lines };
}

function makeReference() {
  const day = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let index = 0; index < 4; index += 1) {
    suffix += alphabet[randomInt(alphabet.length)];
  }
  return `MB-${day}-${suffix}`;
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}
