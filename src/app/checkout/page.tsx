"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "@/components/CartProvider";
import { SOCIAL, formatPrice } from "@/data/products";

type Done = { ref: string; message: string };

export default function CheckoutPage() {
  const { ready, detailed, count, total, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const [copied, setCopied] = useState(false);

  const buildMessage = (ref: string) =>
    [
      `مرحباً عالم المكعبات، أود تأكيد طلبي رقم ${ref}`,
      `الاسم: ${name.trim()}`,
      `الهاتف: ${phone.trim()}`,
      city.trim() ? `المنطقة: ${city.trim()}` : "",
      "المنتجات:",
      ...detailed.map(({ product, qty }) => `• ${product.name} × ${qty}`),
      notes.trim() ? `ملاحظات: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          city,
          notes,
          items: detailed.map((l) => ({ slug: l.product.slug, qty: l.qty })),
        }),
      });
      const data = (await res.json()) as { ref?: string; error?: string };
      if (!res.ok || !data.ref) {
        setError(data.error ?? "حدث خطأ غير متوقع");
        return;
      }
      setDone({ ref: data.ref, message: buildMessage(data.ref) });
      clear();
    } catch {
      setError("تعذّر الاتصال بالخادم، حاول مرة أخرى");
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    if (!done) return;
    try {
      await navigator.clipboard.writeText(done.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  if (done) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12">
        <div className="rounded-[2rem] bg-white p-8 text-center shadow-lg">
          <div className="text-6xl">🎉</div>
          <h1 className="mt-3 text-3xl font-black">تم استلام طلبك!</h1>
          <p className="mt-2 text-slate-600">رقم الطلب</p>
          <p className="mt-1 inline-block rounded-full bg-yellow-300 px-6 py-2 text-2xl font-black tracking-widest" dir="ltr">
            {done.ref}
          </p>
          <p className="mt-6 leading-8 text-slate-700">
            الخطوة التالية: أرسل لنا ملخص الطلب عبر صفحتنا على فيسبوك لنؤكد التوفر والسعر
            وطريقة الدفع والتوصيل معك.
          </p>
          <pre className="mt-4 whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 text-start text-sm leading-7">
            {done.message}
          </pre>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              onClick={copy}
              className="rounded-full bg-slate-900 px-6 py-3 font-black text-white hover:bg-slate-700"
            >
              {copied ? "✅ تم النسخ" : "📋 نسخ ملخص الطلب"}
            </button>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-blue-600 px-6 py-3 font-black text-white hover:bg-blue-700"
            >
              فتح صفحة فيسبوك ↗
            </a>
          </div>
          <Link href="/products" className="mt-6 inline-block font-black text-blue-600 hover:underline">
            ← متابعة التسوق
          </Link>
        </div>
      </div>
    );
  }

  if (!ready) return <div className="p-20 text-center font-bold">جارٍ التحميل...</div>;

  if (detailed.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-black">لا توجد منتجات في السلة</h1>
        <Link href="/products" className="mt-5 inline-block rounded-full bg-blue-600 px-7 py-3 font-black text-white">
          تصفّح المنتجات
        </Link>
      </div>
    );
  }

  const field =
    "w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500";

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="section-title mb-8 text-3xl font-black">إتمام الطلب</h1>
      <div className="grid gap-8 md:grid-cols-[1fr_340px]">
        <form onSubmit={submit} className="space-y-5 rounded-3xl bg-white p-6 shadow-sm">
          <div className="rounded-2xl bg-blue-50 p-4 text-sm leading-7 text-blue-900">
            <b>كيف يتم الطلب؟</b>
            <ol className="mt-1 list-decimal ps-5">
              <li>أدخل بياناتك واضغط «تأكيد الطلب» ليُسجَّل طلبك.</li>
              <li>نتواصل معك لتأكيد التوفر والسعر والتوصيل.</li>
              <li>الدفع والشحن يُتفَق عليهما مباشرة (لا يوجد دفع إلكتروني في الموقع).</li>
            </ol>
          </div>

          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-black">الاسم الكامل *</label>
            <input id="name" required minLength={2} value={name} onChange={(e) => setName(e.target.value)} className={field} autoComplete="name" />
          </div>
          <div>
            <label htmlFor="phone" className="mb-1 block text-sm font-black">رقم الهاتف *</label>
            <input id="phone" required type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={field} autoComplete="tel" dir="ltr" placeholder="07XXXXXXXXX" />
          </div>
          <div>
            <label htmlFor="city" className="mb-1 block text-sm font-black">المنطقة / العنوان (اختياري)</label>
            <input id="city" value={city} onChange={(e) => setCity(e.target.value)} className={field} />
          </div>
          <div>
            <label htmlFor="notes" className="mb-1 block text-sm font-black">ملاحظات (اختياري)</label>
            <textarea id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} className={field} />
          </div>

          {error && (
            <p role="alert" className="rounded-2xl bg-red-50 p-3 text-sm font-bold text-red-700">
              {error}
            </p>
          )}

          <button
            disabled={busy}
            className="w-full rounded-full bg-red-500 py-3.5 text-lg font-black text-white shadow-[0_4px_0_#b91c1c] hover:bg-red-600 disabled:opacity-60"
          >
            {busy ? "جارٍ إرسال الطلب..." : "تأكيد الطلب"}
          </button>
        </form>

        <aside className="h-fit rounded-3xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-black">طلبك ({count} قطعة)</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {detailed.map(({ product, qty }) => (
              <li key={product.slug} className="flex justify-between gap-3">
                <span className="line-clamp-2">{product.name}</span>
                <span className="shrink-0 font-black">× {qty}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex justify-between border-t pt-3 font-black">
            <span>المجموع</span>
            <span>{total !== null ? formatPrice(total) : "يُحدَّد عند التأكيد"}</span>
          </p>
          <Link href="/cart" className="mt-3 block text-center text-sm font-black text-blue-600 hover:underline">
            تعديل السلة
          </Link>
        </aside>
      </div>
    </div>
  );
}
