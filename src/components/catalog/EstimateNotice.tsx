import { ESTIMATE_DISCLAIMER } from "@/lib/order-message";

export function EstimateNotice() {
  return (
    <p className="rounded-2xl border border-line bg-paper-2 px-4 py-3 text-sm leading-relaxed text-ink-3">
      {ESTIMATE_DISCLAIMER}
    </p>
  );
}
