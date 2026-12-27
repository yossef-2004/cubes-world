import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import {
  SOCIAL,
  categories,
  countInCategory,
  getProduct,
  products,
} from "@/data/products";

const newest = products.slice(0, 8);
const featured = products.filter((p) => p.featured);

function HeroTile({
  slug,
  className,
  priority = false,
}: {
  slug: string;
  className: string;
  priority?: boolean;
}) {
  const p = getProduct(slug)!;
  return (
    <Link
      href={`/products/${p.slug}`}
      className={`group relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl ${className}`}
    >
      <Image
        src={p.images[0]}
        alt={p.name}
        fill
        priority={priority}
        sizes="(max-width: 768px) 50vw, 25vw"
        className="object-contain p-2 transition duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-x-0 bottom-0 line-clamp-1 bg-slate-900/75 px-3 py-1.5 text-xs font-bold text-white">
        {p.name}
      </span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      {/* البانر الرئيسي */}
      <section className="studs-bg relative overflow-hidden bg-gradient-to-br from-yellow-400 via-amber-400 to-orange-400">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-2 lg:py-16">
          <div>
            <span className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-black text-blue-600 shadow">
              🧱 متجر المكعبات والألعاب التركيبية – بغداد
            </span>
            <h1 className="mt-5 text-4xl font-black leading-tight text-slate-900 md:text-6xl">
              أهلاً بك في
              <span className="block text-blue-700">عالم المكعبات!</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg font-semibold leading-8 text-slate-800">
              ابنِ قلاعك، سابق بسياراتك، وجمّع ملاعبك المفضلة. مجموعات تركيب وألغاز ومجسمات
              تُسعد الأطفال والعائلات وهواة الجمع.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-full bg-red-500 px-8 py-3.5 text-lg font-black text-white shadow-[0_5px_0_#b91c1c] transition hover:bg-red-600 active:translate-y-1 active:shadow-none"
              >
                تصفّح جميع المنتجات
              </Link>
              <Link
                href="/contact"
                className="rounded-full bg-white px-8 py-3.5 text-lg font-black text-slate-900 shadow-[0_5px_0_#cbd5e1] transition hover:bg-slate-50 active:translate-y-1 active:shadow-none"
              >
                تواصل معنا
              </Link>
            </div>
            <dl className="mt-8 flex gap-8 text-slate-900">
              <div>
                <dt className="text-sm font-bold">منتج</dt>
                <dd className="text-3xl font-black">{products.length}</dd>
              </div>
              <div>
                <dt className="text-sm font-bold">تصنيف</dt>
                <dd className="text-3xl font-black">{categories.length}</dd>
              </div>
            </dl>
          </div>

          <div className="grid h-[420px] grid-cols-6 grid-rows-6 gap-3 md:h-[520px]">
            <HeroTile slug="magic-school-castle" priority className="col-span-4 row-span-4" />
            <HeroTile slug="pompompurin-carousel" className="col-span-2 row-span-3" />
            <HeroTile slug="orange-formula-one-car" className="col-span-2 row-span-3 row-start-4" />
            <HeroTile slug="succulent-bricks-planter" className="col-span-2 row-span-2 row-start-5" />
            <HeroTile slug="ice-cream-truck" className="col-span-2 row-span-2 row-start-5" />
          </div>
        </div>
      </section>

      {/* التصنيفات */}
      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h2 className="section-title text-3xl font-black">تسوّق حسب التصنيف</h2>
          <Link href="/products" className="font-black text-blue-600 hover:underline">
            عرض الكل ←
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/products?cat=${c.slug}`}
              className="group overflow-hidden rounded-3xl border-2 border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
            >
              <div className={`relative aspect-[4/3] ${c.color}`}>
                <Image
                  src={c.cover}
                  alt={c.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain p-3 transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-black">{c.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{c.tagline}</p>
                <p className="mt-2 text-xs font-black text-blue-600">
                  {countInCategory(c.slug)} منتج
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* أحدث المنتجات */}
      <section className="mx-auto max-w-7xl px-4 pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h2 className="section-title text-3xl font-black">أحدث المنتجات</h2>
          <Link href="/products" className="font-black text-blue-600 hover:underline">
            كل المنتجات ←
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {newest.map((p) => (
            <ProductCard key={p.slug} product={p} badge="جديد" />
          ))}
        </div>
      </section>

      {/* نبذة */}
      <section className="mx-auto mt-20 max-w-7xl px-4">
        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-blue-600 p-6 text-white md:grid-cols-2 md:p-10">
          <div>
            <h2 className="text-3xl font-black">عن عالم المكعبات</h2>
            <p className="mt-4 leading-8 text-blue-50">
              عالم المكعبات متجر في بغداد متخصص بالمكعبات والألعاب التركيبية: مجسمات معالم
              وقلاع، سيارات سباق، قطارات، ملاعب ثلاثية الأبعاد، شخصيات مصغّرة، ألغاز جيغسو
              وغيرها. نعرض لك صور المنتجات الحقيقية لتختار بثقة، ونتواصل معك لتأكيد الطلب.
            </p>
            <ul className="mt-5 space-y-2 font-bold">
              <li>✔ صور حقيقية لكل منتج</li>
              <li>✔ تشكيلة تناسب الأطفال والعائلات والهواة</li>
              <li>✔ تأكيد التوفر والسعر والتوصيل مباشرة معك</li>
            </ul>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {["dinosaur-island-set", "warship-8in1", "chinese-pagoda-garden"].map((s) => {
              const p = getProduct(s)!;
              return (
                <Link
                  key={s}
                  href={`/products/${s}`}
                  className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-white"
                >
                  <Image
                    src={p.images[0]}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 30vw, 15vw"
                    className="object-contain p-1.5"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* المنتجات المميزة */}
      <section className="mx-auto max-w-7xl px-4 pt-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <h2 className="section-title text-3xl font-black">منتجات مميزة</h2>
          <Link href="/products" className="font-black text-blue-600 hover:underline">
            تصفّح المزيد ←
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} badge="مميز" />
          ))}
        </div>
      </section>

      {/* التواصل والموقع */}
      <section className="mx-auto mt-20 max-w-7xl px-4">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-[2rem] bg-yellow-300 p-8">
            <h2 className="text-2xl font-black">استفسر عن أي منتج</h2>
            <p className="mt-3 leading-8">
              لمعرفة السعر والتوفر وطريقة التوصيل، أرسل لنا رسالة عبر صفحتنا على فيسبوك.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-blue-700 px-6 py-3 font-black text-white hover:bg-blue-800"
              >
                صفحتنا على فيسبوك ↗
              </a>
              <Link href="/contact" className="rounded-full bg-white px-6 py-3 font-black hover:bg-slate-50">
                صفحة التواصل
              </Link>
            </div>
          </div>
          <div className="rounded-[2rem] bg-slate-900 p-8 text-white">
            <h2 className="text-2xl font-black">📍 موقعنا: بغداد – العراق</h2>
            <p className="mt-3 leading-8 text-slate-300">
              يمكنك فتح موقع المتجر على الخريطة مباشرة.
            </p>
            <a
              href={SOCIAL.map}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block rounded-full bg-yellow-400 px-6 py-3 font-black text-slate-900 hover:bg-yellow-300"
            >
              افتح الخريطة ↗
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
