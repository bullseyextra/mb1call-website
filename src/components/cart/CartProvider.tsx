"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { createContext, useContext } from "react";
import { products } from "@/lib/catalog";
import {
  estimateLines,
  MAX_ORDER_QTY,
  type CanTier,
  type CartLineInput,
  type Estimate,
} from "@/lib/pricing";

const STORAGE_KEY = "mb1call-order-v1";
const CHANGE_EVENT = "mb1call-order";

type CartContextValue = {
  ready: boolean;
  lines: CartLineInput[];
  estimate: Estimate;
  addLine: (line: CartLineInput) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  setTier: (variantId: string, tier: CanTier) => void;
  removeLine: (variantId: string) => void;
  clear: () => void;
};

const emptyEstimate: Estimate = { lines: [], subtotalCents: 0, unpricedCount: 0 };
const CartContext = createContext<CartContextValue | null>(null);

function parse(raw: string): CartLineInput[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as { v?: number; lines?: CartLineInput[] };
    if (parsed.v !== 1 || !Array.isArray(parsed.lines)) return [];
    return parsed.lines.filter((line) => {
      const known = products.some((product) =>
        product.variants.some((variant) => variant.id === line.variantId),
      );
      return (
        known &&
        Number.isInteger(line.quantity) &&
        line.quantity > 0 &&
        line.quantity <= MAX_ORDER_QTY
      );
    });
  } catch {
    return [];
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSnapshot() {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function getServerSnapshot() {
  return "";
}

function write(lines: CartLineInput[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, lines }));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribeClient(onStoreChange: () => void) {
  return () => {
    void onStoreChange;
  };
}

function getClientSnapshot() {
  return true;
}

function getServerClientSnapshot() {
  return false;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const ready = useSyncExternalStore(subscribeClient, getClientSnapshot, getServerClientSnapshot);
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const lines = useMemo(() => parse(raw), [raw]);

  const update = useCallback((recipe: (current: CartLineInput[]) => CartLineInput[]) => {
    write(recipe(parse(getSnapshot())));
  }, []);

  const addLine = useCallback(
    (line: CartLineInput) => {
      update((current) => {
        const index = current.findIndex((item) => item.variantId === line.variantId);
        if (index === -1) return [...current, line];
        const next = current.slice();
        const previous = next[index];
        next[index] = {
          ...previous,
          quantity: Math.min(MAX_ORDER_QTY, previous.quantity + line.quantity),
          tier: line.tier ?? previous.tier,
        };
        return next;
      });
    },
    [update],
  );

  const setQuantity = useCallback(
    (variantId: string, quantity: number) => {
      update((current) => {
        if (!Number.isInteger(quantity) || quantity < 1) {
          return current.filter((line) => line.variantId !== variantId);
        }
        return current.map((line) =>
          line.variantId === variantId
            ? { ...line, quantity: Math.min(MAX_ORDER_QTY, quantity) }
            : line,
        );
      });
    },
    [update],
  );

  const setTier = useCallback(
    (variantId: string, tier: CanTier) => {
      update((current) =>
        current.map((line) => (line.variantId === variantId ? { ...line, tier } : line)),
      );
    },
    [update],
  );

  const removeLine = useCallback(
    (variantId: string) => {
      update((current) => current.filter((line) => line.variantId !== variantId));
    },
    [update],
  );

  const clear = useCallback(() => write([]), []);

  const estimate = useMemo(() => {
    const result = estimateLines(lines, products);
    return result.ok ? result.estimate : emptyEstimate;
  }, [lines]);

  const value = useMemo(
    () => ({ ready, lines, estimate, addLine, setQuantity, setTier, removeLine, clear }),
    [ready, lines, estimate, addLine, setQuantity, setTier, removeLine, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider.");
  return value;
}
