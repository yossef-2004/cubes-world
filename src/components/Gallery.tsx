"use client";

import Image from "next/image";
import { useState } from "react";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);

  return (
    <div>
      <button
        type="button"
        onClick={() => setZoom(true)}
        className="relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-3xl border-2 border-slate-100 bg-white"
        aria-label="تكبير الصورة"
      >
        <Image
          src={images[active]}
          alt={`${name} – صورة ${active + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain p-4"
        />
        <span className="absolute bottom-3 start-3 rounded-full bg-slate-900/70 px-3 py-1 text-xs font-bold text-white">
          🔍 اضغط للتكبير
        </span>
      </button>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`عرض الصورة ${i + 1}`}
              className={`relative aspect-square overflow-hidden rounded-2xl border-2 bg-white ${
                i === active ? "border-blue-600" : "border-slate-200"
              }`}
            >
              <Image src={src} alt="" fill sizes="120px" className="object-contain p-1" />
            </button>
          ))}
        </div>
      )}

      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={name}
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4"
          onClick={() => setZoom(false)}
        >
          <button
            type="button"
            className="absolute end-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-xl font-black"
            aria-label="إغلاق"
            onClick={() => setZoom(false)}
          >
            ✕
          </button>
          <div className="relative h-[85vh] w-full max-w-4xl rounded-2xl bg-white">
            <Image
              src={images[active]}
              alt={name}
              fill
              sizes="90vw"
              className="object-contain p-2"
            />
          </div>
        </div>
      )}
    </div>
  );
}
