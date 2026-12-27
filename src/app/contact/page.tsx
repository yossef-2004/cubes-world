import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SOCIAL, getProduct } from "@/data/products";

export const metadata: Metadata = {
  title: "تواصل معنا والموقع",
  description: "تواصل مع عالم المكعبات عبر فيسبوك وموقعنا في بغداد – العراق.",
};

export default function ContactPage() {
  const side = getProduct("eiffel-tower-micro")!;
  const side2 = getProduct("yellow-family-house")!;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="section-title mb-8 text-3xl font-black md:text-4xl">تواصل معنا</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="flex flex-col rounded-[2rem] bg-blue-600 p-8 text-white">
          <h2 className="text-2xl font-black">💬 صفحتنا على فيسبوك</h2>
          <p className="mt-3 leading-8 text-blue-50">
            للاستفسار عن المنتجات والأسعار والتوفر وطرق التوصيل، راسلنا عبر صفحتنا الرسمية
            على فيسبوك وسنرد عليك.
          </p>
          <a
            href={SOCIAL.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 self-start rounded-full bg-yellow-400 px-8 py-3 font-black text-slate-900 hover:bg-yellow-300"
          >
            فتح صفحة فيسبوك ↗
          </a>
          <div className="mt-auto grid grid-cols-2 gap-3 pt-8">
            {[side, side2].map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                className="relative aspect-square overflow-hidden rounded-2xl bg-white"
              >
                <Image src={p.images[0]} alt={p.name} fill sizes="25vw" className="object-contain p-2" />
              </Link>
            ))}
          </div>
        </section>

        <section className="flex flex-col rounded-[2rem] bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-black">📍 الموقع الجغرافي</h2>
          <p className="mt-3 text-lg font-bold">بغداد – العراق</p>
          <div className="mt-4 overflow-hidden rounded-2xl border-2 border-slate-100">
            <iframe
              title="خريطة موقع عالم المكعبات في بغداد"
              src={SOCIAL.mapEmbed}
              className="h-64 w-full"
              loading="lazy"
            />
          </div>
          <a
            href={SOCIAL.map}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 self-start rounded-full bg-red-500 px-8 py-3 font-black text-white shadow-[0_4px_0_#b91c1c] hover:bg-red-600"
          >
            فتح الخريطة ↗
          </a>
        </section>
      </div>

      <section className="mt-8 rounded-[2rem] bg-yellow-300 p-8 text-center">
        <h2 className="text-2xl font-black">جاهز للطلب؟</h2>
        <p className="mt-2">اختر منتجاتك وأضفها للسلة ثم أكمل الطلب بخطوات بسيطة.</p>
        <Link href="/products" className="mt-5 inline-block rounded-full bg-slate-900 px-8 py-3 font-black text-white hover:bg-slate-700">
          تصفّح المنتجات
        </Link>
      </section>
    </div>
  );
}
