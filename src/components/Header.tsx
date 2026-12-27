"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Logo } from "./Logo";
import { useCart } from "./CartProvider";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/contact", label: "تواصل معنا" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    setOpen(false);
    router.push(term ? `/products?q=${encodeURIComponent(term)}` : "/products");
  };

  return (
    <header className="sticky top-0 z-40 border-b-4 border-yellow-400 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        <Link href="/" aria-label="الصفحة الرئيسية" className="shrink-0">
          <Logo />
        </Link>

        <nav className="mr-6 hidden items-center gap-1 lg:flex" aria-label="التنقل الرئيسي">
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-blue-600 text-white"
                    : "text-slate-700 hover:bg-yellow-100"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <form onSubmit={onSearch} className="mx-auto hidden max-w-md flex-1 md:flex" role="search">
          <label htmlFor="hdr-search" className="sr-only">
            ابحث عن منتج
          </label>
          <input
            id="hdr-search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث عن مكعبات، سيارات، قلاع..."
            className="w-full rounded-s-full border-2 border-e-0 border-slate-200 bg-slate-50 px-5 py-2 text-sm outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="rounded-e-full bg-blue-600 px-5 text-sm font-bold text-white hover:bg-blue-700"
          >
            بحث
          </button>
        </form>

        <div className="ms-auto flex items-center gap-2 md:ms-0">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-sm font-black text-slate-900 shadow hover:bg-yellow-300"
            aria-label={`سلة التسوق، ${count} منتج`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6" />
            </svg>
            <span className="hidden sm:inline">السلة</span>
            <span
              className="grid min-w-6 place-items-center rounded-full bg-red-500 px-1.5 text-xs font-black text-white"
              data-testid="cart-count"
            >
              {count}
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 lg:hidden"
            aria-label="القائمة"
            aria-expanded={open}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 pb-4 lg:hidden">
          <form onSubmit={onSearch} className="mt-3 flex" role="search">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ابحث عن منتج..."
              aria-label="ابحث عن منتج"
              className="w-full rounded-s-full border-2 border-e-0 border-slate-200 bg-slate-50 px-4 py-2 text-sm outline-none focus:border-blue-500"
            />
            <button className="rounded-e-full bg-blue-600 px-5 text-sm font-bold text-white">
              بحث
            </button>
          </form>
          <nav className="mt-3 grid gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 font-bold text-slate-800 hover:bg-yellow-100"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
