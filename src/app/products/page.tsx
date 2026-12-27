import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "جميع المنتجات",
  description: "تصفّح جميع مكعبات وألعاب التركيب في متجر عالم المكعبات.",
};

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="p-20 text-center font-bold">جارٍ التحميل...</div>}>
      <ShopClient />
    </Suspense>
  );
}
