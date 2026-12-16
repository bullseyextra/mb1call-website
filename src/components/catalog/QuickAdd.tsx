"use client";

import { useState } from "react";
import { useCart } from "@/components/cart/CartProvider";

export function QuickAdd({ variantId }: { variantId: string }) {
  const { addLine } = useCart();
  const [message, setMessage] = useState("");

  return (
    <>
      <button
        type="button"
        onClick={() => {
          addLine({ variantId, quantity: 1 });
          setMessage("Added to your order.");
        }}
        className="mt-4 inline-flex min-h-11 items-center self-start rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-brand hover:text-brand"
      >
        Add to order
      </button>
      {message ? (
        <p role="status" className="mt-2 text-sm text-ink">
          {message}
        </p>
      ) : null}
    </>
  );
}
