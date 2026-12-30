import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  CRM_INTAKE_URL,
  boardUnit,
  crmIntakePayload,
  sendWebsiteOrderToCrm,
} from "../src/lib/crm-intake.ts";
import type { Estimate } from "../src/lib/pricing.ts";

const contact = {
  name: "Jane Doe",
  company: "Example Contracting",
  email: "jane@example.com",
  phone: "204-555-0100",
  notes: "Leave at the counter.",
};

const estimate: Estimate = {
  subtotalCents: 10632,
  unpricedCount: 1,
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
    {
      variantId: "duo-marking-wand",
      productId: "duo-marking-wand",
      productName: "Duo marking wand",
      variantName: "Duo marking wand",
      sku: "442617USCAN",
      quantity: 1,
      unitLabel: "each",
      unitCents: null,
      lineCents: null,
      tier: "unit",
      tierLabel: "Each",
      groupQuantity: 1,
      groupLabel: "Duo marking wand",
      priced: false,
    },
  ],
};

function withEnv(values: Record<string, string | undefined>, run: () => Promise<void>) {
  const previous = new Map<string, string | undefined>();
  for (const [key, value] of Object.entries(values)) {
    previous.set(key, process.env[key]);
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  return run().finally(() => {
    for (const [key, value] of previous) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });
}

test("intake payload uses the website reference, contact, and cart lines", () => {
  const payload = crmIntakePayload({
    reference: "MB-20261230-AB12",
    contact,
    estimate,
  });
  assert.equal(payload.submissionId, "MB-20261230-AB12");
  assert.deepEqual(payload.customer, {
    name: "Jane Doe",
    company: "Example Contracting",
    email: "jane@example.com",
    phone: "204-555-0100",
  });
  assert.match(payload.notes, /Website reference: MB-20261230-AB12/);
  assert.match(payload.notes, /Leave at the counter/);
  assert.equal(payload.lines[0]?.productName, "Fluo TP");
  assert.equal(payload.lines[0]?.itemCode, "541525USCAN");
  assert.equal(payload.lines[0]?.colour, "Pink");
  assert.equal(payload.lines[0]?.unit, "can");
  assert.equal(payload.lines[0]?.quantity, 12);
  assert.equal(payload.lines[0]?.estimatedPrice, 8.86);
  assert.equal(payload.lines[1]?.unit, "unit");
  assert.equal(payload.lines[1]?.colour, "");
  assert.equal(payload.lines[1]?.estimatedPrice, undefined);
  assert.equal(boardUnit("bundle"), "bundle");
});

test("successful CRM intake posts from the server with both headers", async () => {
  const calls: { url: string; headers: Headers; body: unknown }[] = [];
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (input, init) => {
    calls.push({
      url: String(input),
      headers: new Headers(init?.headers),
      body: JSON.parse(String(init?.body)),
    });
    return new Response(JSON.stringify({ cardId: "1", duplicate: false }), {
      status: 201,
    });
  }) as typeof fetch;

  try {
    await withEnv(
      {
        CRM_APP_TOKEN: "test-app-token",
        CRM_INTAKE_SECRET: "test-intake-secret",
      },
      async () => {
        await sendWebsiteOrderToCrm({
          reference: "MB-20261230-AB12",
          contact,
          estimate,
        });
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
  }

  assert.equal(calls.length, 1);
  assert.equal(calls[0]?.url, CRM_INTAKE_URL);
  assert.equal(calls[0]?.headers.get("content-type"), "application/json");
  assert.equal(calls[0]?.headers.get("x-cursor-app-token"), "test-app-token");
  assert.equal(
    calls[0]?.headers.get("x-mb1call-intake-secret"),
    "test-intake-secret",
  );
  assert.equal(
    (calls[0]?.body as { submissionId: string }).submissionId,
    "MB-20261230-AB12",
  );
});

test("CRM failure retries once and does not throw", async () => {
  let calls = 0;
  const originalFetch = globalThis.fetch;
  const errors: unknown[][] = [];
  const originalError = console.error;
  console.error = (...args: unknown[]) => {
    errors.push(args);
  };
  globalThis.fetch = (async () => {
    calls += 1;
    return new Response("nope", { status: 503 });
  }) as typeof fetch;

  try {
    await withEnv(
      {
        CRM_APP_TOKEN: "test-app-token",
        CRM_INTAKE_SECRET: "test-intake-secret",
      },
      async () => {
        await sendWebsiteOrderToCrm({
          reference: "MB-20261230-FAIL",
          contact,
          estimate,
        });
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
    console.error = originalError;
  }

  assert.equal(calls, 2);
  const logged = JSON.stringify(errors);
  assert.match(logged, /CRM intake failed/);
  assert.match(logged, /MB-20261230-FAIL/);
  assert.equal(logged.includes("test-app-token"), false);
  assert.equal(logged.includes("test-intake-secret"), false);
});

test("CRM timeout retries once and does not throw", async () => {
  let calls = 0;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    calls += 1;
    const error = new Error("The operation was aborted due to timeout");
    error.name = "TimeoutError";
    throw error;
  }) as typeof fetch;

  try {
    await withEnv(
      {
        CRM_APP_TOKEN: "test-app-token",
        CRM_INTAKE_SECRET: "test-intake-secret",
      },
      async () => {
        await sendWebsiteOrderToCrm({
          reference: "MB-20261230-TIME",
          contact,
          estimate,
        });
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
  }

  assert.equal(calls, 2);
});

test("missing CRM secrets skip the board call", async () => {
  let calls = 0;
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => {
    calls += 1;
    return new Response("{}", { status: 201 });
  }) as typeof fetch;

  try {
    await withEnv(
      { CRM_APP_TOKEN: undefined, CRM_INTAKE_SECRET: undefined },
      async () => {
        await sendWebsiteOrderToCrm({
          reference: "MB-20261230-SKIP",
          contact,
          estimate,
        });
      },
    );
  } finally {
    globalThis.fetch = originalFetch;
  }

  assert.equal(calls, 0);
});

test("order route still emails first and keeps CRM off the browser", () => {
  const route = readFileSync(
    new URL("../src/app/api/order/route.ts", import.meta.url),
    "utf8",
  );
  const builder = readFileSync(
    new URL("../src/components/order/OrderBuilder.tsx", import.meta.url),
    "utf8",
  );
  assert.match(route, /sendWebsiteOrderToCrm/);
  assert.match(route, /sendGraphMail/);
  assert.ok(
    route.indexOf("await sendGraphMail") < route.indexOf("await sendWebsiteOrderToCrm"),
  );
  assert.match(route, /if \(!shop\.ok\)/);
  assert.doesNotMatch(builder, /crm-intake|CRM_APP_TOKEN|CRM_INTAKE_SECRET|mb1call-crm/);
  assert.doesNotMatch(route, /CRM_APP_TOKEN\s*=\s*["']/);
});
