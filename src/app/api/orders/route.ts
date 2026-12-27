import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders, type OrderItem } from "@/db/schema";
import { getProduct } from "@/data/products";

export const dynamic = "force-dynamic";

type Body = {
  name?: unknown;
  phone?: unknown;
  city?: unknown;
  notes?: unknown;
  items?: unknown;
};

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

function makeRef() {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `CW-${Date.now().toString(36).toUpperCase().slice(-5)}${rand}`;
}

export async function POST(req: Request) {
  // Check if database is configured
  if (!db) {
    return NextResponse.json({ 
      error: "قاعدة البيانات غير مُهيأة - يرجى إعداد DATABASE_URL", 
      ref: "CW-NO-DB" 
    }, { status: 503 });
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "بيانات غير صالحة" }, { status: 400 });
  }

  const name = str(body.name, 100);
  const phone = str(body.phone, 30);
  const city = str(body.city, 100);
  const notes = str(body.notes, 500);

  if (name.length < 2) {
    return NextResponse.json({ error: "يرجى إدخال الاسم" }, { status: 400 });
  }
  if (!/^[0-9+\-\s()٠-٩]{7,20}$/.test(phone)) {
    return NextResponse.json({ error: "يرجى إدخال رقم هاتف صحيح" }, { status: 400 });
  }
  if (!Array.isArray(body.items) || body.items.length === 0) {
    return NextResponse.json({ error: "السلة فارغة" }, { status: 400 });
  }

  const items: OrderItem[] = [];
  for (const raw of body.items as { slug?: unknown; qty?: unknown }[]) {
    const product = typeof raw?.slug === "string" ? getProduct(raw.slug) : undefined;
    const qty = Number(raw?.qty);
    if (!product || !Number.isInteger(qty) || qty < 1 || qty > 99) {
      return NextResponse.json({ error: "منتج أو كمية غير صالحة" }, { status: 400 });
    }
    items.push({ slug: product.slug, name: product.name, qty });
  }

  const totalQty = items.reduce((s, i) => s + i.qty, 0);
  const ref = makeRef();

  try {
    await db.insert(orders).values({
      ref,
      customerName: name,
      phone,
      city: city || null,
      notes: notes || null,
      items,
      totalQty,
    });
  } catch (e) {
    console.error("order insert failed", e);
    return NextResponse.json({ error: "تعذّر حفظ الطلب، حاول مرة أخرى" }, { status: 500 });
  }

  return NextResponse.json({ ref, totalQty });
}
