"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatPrice, products } from "@/data/products";

export default function CartPage() {
  const { ready, detailed, count, total, setQty, remove, clear } = useCart();

  if (!ready) {
    return <div className="p-20 text-center font-bold">جارٍ تحميل السلة...</div>;
  }

  if (detailed.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="text-6xl">🧺</div>
        <h1 className="mt-4 text-3xl font-black">سلتك فارغة</h1>
        <p className="mt-2 text-slate-600">ابدأ بإضافة مكعباتك المفضلة إلى السلة.</p>
        <Link
          href="/products"
          className="mt-6 inline-block rounded-full bg-red-500 px-8 py-3 font-black text-white shadow-[0_4px_0_#b91c1c] hover:bg-red-600"
        >
          تصفّح المنتجات
        </Link>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="relative aspect-square overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <Image src={p.images[0]} alt={p.name} fill sizes="25vw" className="object-contain p-2" />
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="section-title text-3xl font-black">سلة التسوق</h1>
        <button
          onClick={() => {
            if (confirm("هل تريد إفراغ السلة بالكامل؟")) clear();
          }}
          className="text-sm font-black text-red-600 hover:underline"
        >
          إفراغ السلة
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {detailed.map(({ product, qty }) => {
            const price = formatPrice(product.price);
            return (
              <li
                key={product.slug}
                className="flex gap-4 rounded-3xl border-2 border-slate-100 bg-white p-3 sm:p-4"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-white sm:h-32 sm:w-32"
                >
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="128px"
                    className="object-contain p-1"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <Link
                    href={`/products/${product.slug}`}
                    className="line-clamp-2 font-black leading-snug hover:text-blue-600"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-sm text-slate-500">
                    {price ?? "السعر: عند الاستفسار"}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
                    <div className="flex items-center rounded-full border-2 border-slate-200">
                      <button
                        onClick={() => setQty(product.slug, qty - 1)}
                        className="h-9 w-9 text-lg font-black hover:text-blue-600"
                        aria-label="إنقاص الكمية"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min={1}
                        max={99}
                        value={qty}
                        onChange={(e) => setQty(product.slug, Number(e.target.value))}
                        aria-label={`كمية ${product.name}`}
                        className="w-12 bg-transparent text-center font-black outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        onClick={() => setQty(product.slug, qty + 1)}
                        className="h-9 w-9 text-lg font-black hover:text-blue-600"
                        aria-label="زيادة الكمية"
                      >
                        +
                      </button>
                    </div>
                    {typeof product.price === "number" && (
                      <span className="font-black">
                        {formatPrice(product.price * qty)}
                      </span>
                    )}
                    <button
                      onClick={() => remove(product.slug)}
                      className="rounded-full bg-red-50 px-4 py-1.5 text-sm font-black text-red-600 hover:bg-red-100"
                    >
                      🗑 حذف
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="h-fit rounded-3xl bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 className="text-xl font-black">ملخص الطلب</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">عدد المنتجات المختلفة</dt>
              <dd className="font-black">{detailed.length}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">إجمالي القطع المطلوبة</dt>
              <dd className="font-black">{count}</dd>
            </div>
            <div className="flex justify-between border-t pt-3 text-base">
              <dt className="font-black">المجموع</dt>
              <dd className="font-black">
                {total !== null ? formatPrice(total) : "يُحدَّد عند التأكيد"}
              </dd>
            </div>
          </dl>
          {total === null && (
            <p className="mt-3 rounded-2xl bg-amber-50 p-3 text-xs leading-6 text-amber-900">
              أسعار المنتجات غير معروضة حالياً؛ سنؤكد لك السعر النهائي وكلفة التوصيل عند التواصل.
            </p>
          )}
          <Link
            href="/checkout"
            className="mt-5 block rounded-full bg-red-500 py-3.5 text-center text-lg font-black text-white shadow-[0_4px_0_#b91c1c] hover:bg-red-600"
          >
            إتمام الطلب
          </Link>
          <Link href="/products" className="mt-3 block text-center text-sm font-black text-blue-600 hover:underline">
            ← متابعة التسوق
          </Link>
        </aside>
      </div>
    </div>
  );
}
