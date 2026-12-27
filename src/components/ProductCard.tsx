"use client";

"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice, getCategory, type Product } from "@/data/products";
import { AddToCartButton } from "./AddToCartButton";

export function ProductCard({
  product,
  badge,
  priority = false,
}: {
  product: Product;
  badge?: string;
  priority?: boolean;
}) {
  const cat = getCategory(product.category);
  const price = formatPrice(product.price);

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border-2 border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-yellow-300 hover:shadow-xl">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-square overflow-hidden bg-white"
        aria-label={`عرض تفاصيل ${product.name}`}
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-3 transition duration-300 group-hover:scale-105"
        />
        {badge && (
          <span className="absolute start-3 top-3 rounded-full bg-blue-600 px-3 py-1 text-xs font-black text-white">
            {badge}
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        {cat && <span className="text-xs font-bold text-blue-600">{cat.name}</span>}
        <h3 className="line-clamp-2 min-h-[2.8em] text-base font-black leading-snug text-slate-900">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="line-clamp-2 text-sm leading-6 text-slate-600">{product.description}</p>

        <div className="mt-1 flex flex-wrap gap-1.5 text-xs font-bold">
          {product.pieces && (
            <span className="rounded-full bg-yellow-100 px-2.5 py-1 text-yellow-800">
              {product.pieces.toLocaleString("ar-IQ")} قطعة
            </span>
          )}
          {product.age && (
            <span className="rounded-full bg-violet-100 px-2.5 py-1 text-violet-800">
              العمر {product.age}
            </span>
          )}
          <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-800">
            التوفر: نؤكده عند الطلب
          </span>
        </div>

        <div className="mt-auto pt-3">
          <p className="mb-3 text-sm font-black text-slate-900">
            {price ?? <span className="text-slate-500">السعر: عند الاستفسار</span>}
          </p>
          <div className="flex gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="rounded-full border-2 border-blue-600 px-4 py-2 text-sm font-black text-blue-600 hover:bg-blue-50"
            >
              التفاصيل
            </Link>
            <AddToCartButton slug={product.slug} />
          </div>
        </div>
      </div>
    </article>
  );
}
