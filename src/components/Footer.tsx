import Link from "next/link";
import { Logo } from "./Logo";
import { SOCIAL, categories } from "@/data/products";

export function Footer() {
  return (
    <footer className="mt-20 bg-slate-900 text-slate-300">
      <div className="h-2 w-full bg-gradient-to-l from-red-500 via-yellow-400 to-blue-500" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm leading-7">
            متجر متخصص بالمكعبات والألعاب التركيبية: قلاع، سيارات، ملاعب، شخصيات وألغاز لكل العائلة.
          </p>
        </div>
        <div>
          <h3 className="mb-3 font-black text-white">التصنيفات</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link className="hover:text-yellow-300" href={`/products?cat=${c.slug}`}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-black text-white">روابط سريعة</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-yellow-300" href="/products">جميع المنتجات</Link></li>
            <li><Link className="hover:text-yellow-300" href="/cart">سلة التسوق</Link></li>
            <li><Link className="hover:text-yellow-300" href="/contact">تواصل معنا</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-black text-white">تواصل وموقع</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" className="font-bold text-yellow-300 hover:underline">
                صفحتنا على فيسبوك ↗
              </a>
            </li>
            <li>📍 بغداد – العراق</li>
            <li>
              <a href={SOCIAL.map} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-300">
                فتح الموقع على الخريطة ↗
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} عالم المكعبات – Cubes World. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}
