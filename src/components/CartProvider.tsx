"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "@/data/products";

type CartLine = { slug: string; qty: number };

type CartCtx = {
  ready: boolean;
  lines: CartLine[];
  detailed: { product: Product; qty: number }[];
  count: number;
  total: number | null;
  add: (slug: string, qty?: number) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  toast: string | null;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "cubes-world-cart-v1";
const MAX_QTY = 99;

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        setLines(
          parsed.filter(
            (l) => l && typeof l.qty === "number" && getProduct(l.slug),
          ),
        );
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(KEY, JSON.stringify(lines));
  }, [lines, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const add = useCallback((slug: string, qty = 1) => {
    const p = getProduct(slug);
    if (!p) return;
    setLines((prev) => {
      const found = prev.find((l) => l.slug === slug);
      if (found) {
        return prev.map((l) =>
          l.slug === slug ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l,
        );
      }
      return [...prev, { slug, qty: Math.min(MAX_QTY, qty) }];
    });
    setToast(`تمت إضافة «${p.name}» إلى السلة`);
  }, []);

  const setQty = useCallback((slug: string, qty: number) => {
    setLines((prev) =>
      prev
        .map((l) =>
          l.slug === slug
            ? { ...l, qty: Math.max(0, Math.min(MAX_QTY, Math.floor(qty) || 0)) }
            : l,
        )
        .filter((l) => l.qty > 0),
    );
  }, []);

  const remove = useCallback((slug: string) => {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartCtx>(() => {
    const detailed = lines
      .map((l) => ({ product: getProduct(l.slug), qty: l.qty }))
      .filter((l): l is { product: Product; qty: number } => !!l.product);
    const count = detailed.reduce((s, l) => s + l.qty, 0);
    const allPriced =
      detailed.length > 0 &&
      detailed.every((l) => typeof l.product.price === "number");
    const total = allPriced
      ? detailed.reduce((s, l) => s + (l.product.price as number) * l.qty, 0)
      : null;
    return { ready, lines, detailed, count, total, add, setQty, remove, clear, toast };
  }, [lines, ready, add, setQty, remove, clear, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
