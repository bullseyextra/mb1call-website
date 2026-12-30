import { site } from "@/lib/site";

type GraphConfig = {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  sender: string;
};

type TokenCache = {
  token: string;
  expiresAt: number;
};

let tokenCache: TokenCache | null = null;

export function graphMailConfig(): GraphConfig | null {
  const tenantId = process.env.MS_TENANT_ID?.trim();
  const clientId = process.env.MS_CLIENT_ID?.trim();
  const clientSecret = process.env.MS_CLIENT_SECRET?.trim();
  const sender = process.env.ORDER_SENDER_MAILBOX?.trim();
  if (!tenantId || !clientId || !clientSecret || !sender) return null;
  return { tenantId, clientId, clientSecret, sender };
}

export async function sendGraphMail({
  to,
  replyTo,
  subject,
  text,
  html,
}: {
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html?: string;
}) {
  const config = graphMailConfig();
  if (!config) return { ok: false as const, reason: "not_configured" as const };

  try {
    const token = await accessToken(config);
    const response = html
      ? await fetch(
          `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(config.sender)}/sendMail`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "text/plain",
            },
            body: Buffer.from(
              buildMultipartEmail({
                from: config.sender,
                to,
                replyTo,
                subject,
                text,
                html,
              }),
            ).toString("base64"),
            signal: AbortSignal.timeout(12_000),
          },
        )
      : await fetch(
          `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(config.sender)}/sendMail`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              message: {
                subject,
                body: { contentType: "Text", content: text },
                toRecipients: [{ emailAddress: { address: to } }],
                replyTo: [{ emailAddress: { address: replyTo } }],
              },
              saveToSentItems: true,
            }),
            signal: AbortSignal.timeout(12_000),
          },
        );
    return { ok: response.status === 202 || response.ok };
  } catch {
    return { ok: false as const, reason: "send_failed" as const };
  }
}

export function buildMultipartEmail({
  from,
  to,
  replyTo,
  subject,
  text,
  html,
}: {
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}) {
  const boundary = `mb1call-${Date.now().toString(36)}`;
  return [
    `From: ${from}`,
    `To: ${to}`,
    `Reply-To: ${replyTo}`,
    `Subject: ${encodeHeader(subject)}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: text/plain; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    wrapBase64(text),
    `--${boundary}`,
    'Content-Type: text/html; charset="UTF-8"',
    "Content-Transfer-Encoding: base64",
    "",
    wrapBase64(html),
    `--${boundary}--`,
    "",
  ].join("\r\n");
}

function encodeHeader(value: string) {
  return `=?UTF-8?B?${Buffer.from(value).toString("base64")}?=`;
}

function wrapBase64(value: string) {
  return Buffer.from(value, "utf8").toString("base64").replace(/(.{76})/g, "$1\r\n");
}

async function accessToken(config: GraphConfig) {
  const now = Date.now();
  if (tokenCache && tokenCache.expiresAt > now + 60_000) return tokenCache.token;

  const response = await fetch(
    `https://login.microsoftonline.com/${encodeURIComponent(config.tenantId)}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: config.clientId,
        client_secret: config.clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
      signal: AbortSignal.timeout(12_000),
    },
  );
  if (!response.ok) {
    tokenCache = null;
    throw new Error("Microsoft token request failed.");
  }
  const payload = (await response.json()) as { access_token?: string; expires_in?: number };
  if (!payload.access_token) {
    tokenCache = null;
    throw new Error("Microsoft token response had no access token.");
  }
  tokenCache = {
    token: payload.access_token,
    expiresAt: now + (payload.expires_in ?? 3600) * 1000,
  };
  return payload.access_token;
}

export const shopMailbox = site.email;
