"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export function AddToCartButton({
  slug,
  withQty = false,
  className = "",
}: {
  slug: string;
  withQty?: boolean;
  className?: string;
}) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  const button = (
    <button
      type="button"
      onClick={() => add(slug, qty)}
      className={`flex-1 rounded-full bg-red-500 px-4 py-2.5 text-sm font-black text-white shadow-[0_4px_0_#b91c1c] transition active:translate-y-0.5 active:shadow-none hover:bg-red-600 ${className}`}
    >
      🛒 إضافة إلى السلة
    </button>
  );

  if (!withQty) return button;

  return (
    <div className="flex items-stretch gap-3">
      <div className="flex items-center rounded-full border-2 border-slate-200 bg-white">
        <button
          type="button"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="h-11 w-11 text-xl font-black text-slate-700 hover:text-blue-600"
          aria-label="إنقاص الكمية"
        >
          −
        </button>
        <span className="w-8 text-center font-black" aria-live="polite">{qty}</span>
        <button
          type="button"
          onClick={() => setQty((q) => Math.min(99, q + 1))}
          className="h-11 w-11 text-xl font-black text-slate-700 hover:text-blue-600"
          aria-label="زيادة الكمية"
        >
          +
        </button>
      </div>
      {button}
    </div>
  );
}
