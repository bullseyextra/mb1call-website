import { randomInt } from "node:crypto";
import { products } from "@/lib/catalog";
import { cleanContact, renderOrderEmail } from "@/lib/order-message";
import { estimateLines, isCanTier, type CartLineInput } from "@/lib/pricing";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const SHOP_EMAIL = process.env.ORDER_TO_EMAIL || site.email;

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
  const customerText = renderOrderEmail({
    reference,
    contact: contactResult.contact,
    estimate: priced.estimate,
    audience: "customer",
  });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ORDER_FROM_EMAIL;
  if (!apiKey || !from) {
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

  const shop = await sendEmail(apiKey, {
    from,
    to: [SHOP_EMAIL],
    reply_to: contactResult.contact.email,
    subject: `Order estimate ${reference} from ${contactResult.contact.name}`,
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

  const copy = await sendEmail(apiKey, {
    from,
    to: [contactResult.contact.email],
    reply_to: SHOP_EMAIL,
    subject: `We received your MB1Call order estimate ${reference}`,
    text: customerText,
  });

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

async function sendEmail(
  apiKey: string,
  payload: {
    from: string;
    to: string[];
    reply_to: string;
    subject: string;
    text: string;
  },
) {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(12_000),
    });
    return { ok: response.ok };
  } catch {
    return { ok: false };
  }
}
