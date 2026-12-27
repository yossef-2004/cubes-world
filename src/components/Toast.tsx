"use client";

import { useCart } from "./CartProvider";

export function Toast() {
  const { toast } = useCart();
  return (
    <div
      aria-live="polite"
      className={`pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 transition-all duration-300 ${
        toast ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {toast && (
        <div className="rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white shadow-2xl">
          ✅ {toast}
        </div>
      )}
    </div>
  );
}
