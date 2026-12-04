import Link from "next/link";
import { site } from "@/lib/site";

export function RetailPromo() {
  return (
    <div className="rounded-3xl bg-night p-5 text-white ring-1 ring-white/10">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">New for 2027</p>
      <p className="mt-2 font-display text-3xl leading-tight">
        Free shipping on all pallet orders to any major Canadian city
      </p>
      <p className="mt-3 text-white/80">
        Ordering 5+ pallets?{" "}
        <Link href="/contact" className="font-semibold text-brand">
          Contact us
        </Link>{" "}
        for special pricing.
      </p>
      <p className="mt-3 text-sm text-white/70">
        Prices in Canadian dollars + applicable taxes. Call {site.phoneDisplay} or email{" "}
        {site.email} for an estimate.
      </p>
    </div>
  );
}
