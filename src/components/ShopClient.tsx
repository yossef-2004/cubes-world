"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { BackButton } from "@/components/BackButton";
import {
  categories,
  countInCategory,
  hasPrices,
  products,
  type CategorySlug,
} from "@/data/products";
import { ProductCard } from "./ProductCard";

type Sort = "newest" | "name" | "pieces" | "price-asc" | "price-desc";

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, "") // التشكيل
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim();

export function ShopClient() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const cat = (params.get("cat") ?? "all") as CategorySlug | "all";
  const urlQ = params.get("q") ?? "";
  const sort = (params.get("sort") ?? "newest") as Sort;
  const [q, setQ] = useState(urlQ);
  const [lastUrlQ, setLastUrlQ] = useState(urlQ);

  // مزامنة مربع البحث عند تغيّر الرابط (مثلاً من بحث الهيدر)
  if (urlQ !== lastUrlQ) {
    setLastUrlQ(urlQ);
    setQ(urlQ);
  }

  const update = (next: Record<string, string | null>) => {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (!v || v === "all" || (k === "sort" && v === "newest")) sp.delete(k);
      else sp.set(k, v);
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const results = useMemo(() => {
    const term = norm(urlQ);
    let list = products.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!term) return true;
      const cname = categories.find((c) => c.slug === p.category)?.name ?? "";
      const hay = norm(
        [
          p.name,
          p.description,
          cname,
          ...(p.specs?.map((s) => `${s.label} ${s.value}`) ?? []),
        ].join(" "),
      );
      return term.split(/\s+/).every((w) => hay.includes(w));
    });
    const idx = (s: string) => products.findIndex((p) => p.slug === s);
    list = [...list];
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name, "ar"));
    else if (sort === "pieces")
      list.sort((a, b) => (b.pieces ?? -1) - (a.pieces ?? -1));
    else if (sort === "price-asc")
      list.sort((a, b) => (a.price ?? Infinity) - (b.price ?? Infinity));
    else if (sort === "price-desc")
      list.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    else list.sort((a, b) => idx(a.slug) - idx(b.slug));
    return list;
  }, [cat, urlQ, sort]);

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full px-4 py-2 text-sm font-black transition ${
      active
        ? "bg-blue-600 text-white shadow"
        : "bg-white text-slate-700 hover:bg-yellow-100 border-2 border-slate-100"
    }`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      {cat !== 'all' && (
        <div className="mb-6">
          <BackButton label="← رجوع لجميع المنتجات" />
        </div>
      )}

      <div className="mb-8 overflow-hidden rounded-[2rem] bg-gradient-to-l from-blue-600 to-blue-500 p-6 text-white md:p-8">
        <h1 className="text-3xl font-black md:text-4xl">جميع المنتجات</h1>
        <p className="mt-2 text-blue-50">
          ابحث وصفِّ وتصفّح مجموعتنا الكاملة من المكعبات والألعاب التركيبية.
        </p>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            update({ q: q.trim() || null });
          }}
          className="mt-5 flex max-w-2xl"
        >
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث بالاسم أو الوصف... (قلعة، سيارة، ملعب)"
            aria-label="بحث في المنتجات"
            className="w-full rounded-s-full px-5 py-3 text-slate-900 outline-none"
          />
          <button className="rounded-e-full bg-yellow-400 px-7 font-black text-slate-900 hover:bg-yellow-300">
            بحث
          </button>
        </form>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 md:mx-0 md:flex-wrap md:px-0" role="tablist" aria-label="التصنيفات">
          <button className={chip(cat === "all")} onClick={() => update({ cat: null })}>
            الكل ({products.length})
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              className={chip(cat === c.slug)}
              onClick={() => update({ cat: c.slug })}
            >
              {c.name} ({countInCategory(c.slug)})
            </button>
          ))}
        </div>

        <label className="flex shrink-0 items-center gap-2 text-sm font-bold">
          ترتيب:
          <select
            value={sort}
            onChange={(e) => update({ sort: e.target.value })}
            className="rounded-full border-2 border-slate-200 bg-white px-4 py-2 font-bold outline-none focus:border-blue-500"
          >
            <option value="newest">الأحدث</option>
            <option value="name">الاسم (أ – ي)</option>
            <option value="pieces">الأكثر قطعاً (عند التوفر)</option>
            {hasPrices && <option value="price-asc">السعر: من الأقل</option>}
            {hasPrices && <option value="price-desc">السعر: من الأعلى</option>}
          </select>
        </label>
      </div>

      {!hasPrices && (
        <p className="mt-3 rounded-2xl bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-900">
          ℹ️ الأسعار غير معروضة حالياً — تواصل معنا للاستفسار عن سعر أي منتج، وسيُفعَّل الترتيب حسب السعر فور إضافتها.
        </p>
      )}

      <p className="mt-4 text-sm font-bold text-slate-600" aria-live="polite">
        {results.length} منتج
        {urlQ && <> لنتائج البحث عن «{urlQ}»</>}
      </p>

      {results.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl bg-white p-10 text-center shadow-sm">
          <p className="text-xl font-black">لا توجد نتائج مطابقة</p>
          <p className="mt-2 text-slate-600">جرّب كلمات أخرى أو اختر تصنيفاً مختلفاً.</p>
          <button
            onClick={() => {
              setQ("");
              router.replace(pathname, { scroll: false });
            }}
            className="mt-5 rounded-full bg-blue-600 px-6 py-2.5 font-black text-white"
          >
            مسح البحث والتصفية
          </button>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {categories.slice(0, 4).map((c) => (
              <Link
                key={c.slug}
                href={`/products?cat=${c.slug}`}
                className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${c.color}`}
              >
                <Image src={c.cover} alt={c.name} fill sizes="25vw" className="object-contain p-2" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
