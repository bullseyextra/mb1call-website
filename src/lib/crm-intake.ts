import type { OrderContact } from "./order-message";
import type { Estimate, EstimatedLine } from "./pricing";

export const CRM_INTAKE_URL =
  "https://mb1call-crm.apps.grok.bot/api/intake/order-request";

const CRM_TIMEOUT_MS = 4_000;
const BOARD_UNITS = ["can", "case", "pallet", "bundle", "unit"] as const;

type BoardUnit = (typeof BOARD_UNITS)[number];

export type CrmIntakeLine = {
  productName: string;
  itemCode: string;
  colour: string;
  unit: BoardUnit;
  quantity: number;
  estimatedPrice?: number;
};

export type CrmIntakePayload = {
  submissionId: string;
  customer: {
    name: string;
    company: string;
    email: string;
    phone: string;
  };
  notes: string;
  lines: CrmIntakeLine[];
};

type CrmConfig = {
  appToken: string;
  intakeSecret: string;
};

export function crmIntakeConfig(): CrmConfig | null {
  const appToken = process.env.CRM_APP_TOKEN?.trim();
  const intakeSecret = process.env.CRM_INTAKE_SECRET?.trim();
  if (!appToken || !intakeSecret) return null;
  return { appToken, intakeSecret };
}

export function boardUnit(unitLabel: string): BoardUnit {
  const unit = unitLabel.trim().toLowerCase();
  if (unit === "each") return "unit";
  return (BOARD_UNITS as readonly string[]).includes(unit)
    ? (unit as BoardUnit)
    : "unit";
}

export function crmIntakePayload({
  reference,
  contact,
  estimate,
}: {
  reference: string;
  contact: OrderContact;
  estimate: Estimate;
}): CrmIntakePayload {
  const notes = [
    `Website reference: ${reference}`,
    contact.notes.trim(),
  ]
    .filter(Boolean)
    .join("\n\n");

  return {
    submissionId: reference,
    customer: {
      name: contact.name,
      company: contact.company,
      email: contact.email,
      phone: contact.phone,
    },
    notes,
    lines: estimate.lines.map(crmIntakeLine),
  };
}

function crmIntakeLine(line: EstimatedLine): CrmIntakeLine {
  const colour =
    line.variantName && line.variantName !== line.productName
      ? line.variantName
      : "";
  const payload: CrmIntakeLine = {
    productName: line.productName,
    itemCode: line.sku ?? "",
    colour,
    unit: boardUnit(line.unitLabel),
    quantity: line.quantity,
  };
  if (line.unitCents !== null) {
    payload.estimatedPrice = line.unitCents / 100;
  }
  return payload;
}

export async function sendWebsiteOrderToCrm(input: {
  reference: string;
  contact: OrderContact;
  estimate: Estimate;
}): Promise<void> {
  const config = crmIntakeConfig();
  if (!config) {
    console.error("CRM intake skipped: server secrets are not configured.", {
      reference: input.reference,
    });
    return;
  }

  const payload = crmIntakePayload(input);
  const first = await postIntake(config, payload);
  if (first.ok) return;

  if (first.retry) {
    const second = await postIntake(config, payload);
    if (second.ok) return;
    logFailure(input.reference, second);
    return;
  }

  logFailure(input.reference, first);
}

async function postIntake(
  config: CrmConfig,
  payload: CrmIntakePayload,
): Promise<{ ok: true } | { ok: false; retry: boolean; reason: string; status?: number }> {
  try {
    const response = await fetch(CRM_INTAKE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-cursor-app-token": config.appToken,
        "x-mb1call-intake-secret": config.intakeSecret,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(CRM_TIMEOUT_MS),
    });
    if (response.ok) return { ok: true };
    return {
      ok: false,
      retry: response.status >= 500,
      reason: "http_error",
      status: response.status,
    };
  } catch (error) {
    const timedOut =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");
    return {
      ok: false,
      retry: true,
      reason: timedOut ? "timeout" : "network_error",
    };
  }
}

function logFailure(
  reference: string,
  result: { reason: string; status?: number },
) {
  console.error("CRM intake failed.", {
    reference,
    reason: result.reason,
    status: result.status ?? null,
  });
}
