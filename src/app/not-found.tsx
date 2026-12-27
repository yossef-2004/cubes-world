import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="text-7xl">🧱</div>
      <h1 className="mt-4 text-3xl font-black">الصفحة غير موجودة</h1>
      <p className="mt-2 text-slate-600">يبدو أن هذه القطعة ضاعت من المجموعة.</p>
      <Link href="/products" className="mt-6 inline-block rounded-full bg-blue-600 px-8 py-3 font-black text-white">
        تصفّح المنتجات
      </Link>
    </div>
  );
}
