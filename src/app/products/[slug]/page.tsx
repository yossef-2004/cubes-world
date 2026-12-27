import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { Gallery } from "@/components/Gallery";
import { ProductCard } from "@/components/ProductCard";
import { SOCIAL, formatPrice, getCategory, getProduct, products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "منتج غير موجود" };
  return {
    title: p.name,
    description: p.description,
    openGraph: { images: [p.images[0]] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const cat = getCategory(product.category);
  const price = formatPrice(product.price);
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 4);

  const specs = [
    ...(cat ? [{ label: "التصنيف", value: cat.name }] : []),
    ...(product.pieces
      ? [{ label: "عدد القطع", value: `${product.pieces.toLocaleString("ar-IQ")} قطعة` }]
      : []),
    ...(product.age ? [{ label: "الفئة العمرية", value: product.age }] : []),
    ...(product.specs?.filter(
      (s) => s.label !== "عدد القطع" && !s.label.startsWith("العمر"),
    ) ?? []),
    { label: "حالة التوفر", value: "تُؤكَّد عند التواصل" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <nav aria-label="مسار التنقل" className="mb-6 text-sm font-bold text-slate-500">
        <Link href="/" className="hover:text-blue-600">الرئيسية</Link> /{" "}
        <Link href="/products" className="hover:text-blue-600">المنتجات</Link> /{" "}
        {cat && (
          <>
            <Link href={`/products?cat=${cat.slug}`} className="hover:text-blue-600">
              {cat.name}
            </Link>{" "}
            /{" "}
          </>
        )}
        <span className="text-slate-900">{product.name}</span>
      </nav>

      <div className="mb-6">
        <button
          onClick={() => window.history.back()}
          className="inline-flex items-center gap-2 rounded-full border-2 border-slate-200 px-4 py-2 text-sm font-black text-slate-700 hover:bg-yellow-100 transition"
          aria-label="الرجوع للصفحة السابقة"
        >
          ← رجوع
        </button>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <Gallery images={product.images} name={product.name} />

        <div>
          {cat && (
            <Link
              href={`/products?cat=${cat.slug}`}
              className="inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-black text-blue-700"
            >
              {cat.name}
            </Link>
          )}
          <h1 className="mt-3 text-3xl font-black leading-tight md:text-4xl">{product.name}</h1>
          <p className="mt-4 text-lg leading-8 text-slate-700">{product.description}</p>

          <p className="mt-5 text-2xl font-black">
            {price ?? <span className="text-lg text-slate-500">السعر: عند الاستفسار</span>}
          </p>

          <div className="mt-6">
            <AddToCartButton slug={product.slug} withQty />
          </div>

          <div className="mt-4 flex flex-wrap gap-3 text-sm font-black">
            <Link href="/cart" className="rounded-full bg-slate-900 px-5 py-2.5 text-white hover:bg-slate-700">
              الذهاب إلى السلة
            </Link>
            <a
              href={SOCIAL.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-blue-100 px-5 py-2.5 text-blue-700 hover:bg-blue-200"
            >
              استفسر عن هذا المنتج على فيسبوك ↗
            </a>
          </div>

          <section className="mt-8 overflow-hidden rounded-3xl border-2 border-slate-100 bg-white">
            <h2 className="bg-yellow-300 px-5 py-3 font-black">المواصفات المتاحة</h2>
            <dl className="divide-y divide-slate-100">
              {specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-4 px-5 py-3 text-sm">
                  <dt className="font-bold text-slate-500">{s.label}</dt>
                  <dd className="font-black">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="bg-slate-50 px-5 py-3 text-xs text-slate-500">
              المواصفات مأخوذة من صور المنتج والعبوة. للمزيد من التفاصيل تواصل معنا.
            </p>
          </section>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="section-title mb-8 text-2xl font-black">منتجات مشابهة</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
