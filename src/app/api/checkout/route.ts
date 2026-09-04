import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { items, promoCode } = await req.json();

    if (!items || !items.length) {
      return NextResponse.json({ error: "No items in basket" }, { status: 400 });
    }

    const subtotal = items.reduce((acc: number, item: any) => {
      const price = item.price || (item.menuItem && item.menuItem.price) || 0;
      const qty = item.quantity || 1;
      return acc + (price * qty);
    }, 0);

    let discountPercent = 0;
    const cleanPromo = (promoCode || "").trim().toUpperCase();

    if (cleanPromo === "TAJ10") {
      discountPercent = 10;
    } else if (cleanPromo === "ROYAL20") {
      discountPercent = 20;
    } else if (cleanPromo === "VIP30") {
      discountPercent = 30;
    }

    const discount = (subtotal * discountPercent) / 100;
    const deliveryFee = 15;
    const total = Math.max(0, subtotal + deliveryFee - discount);

    return NextResponse.json({
      subtotal,
      deliveryFee,
      discountPercent,
      discountAmount: discount,
      total,
      currency: "EGP",
      deliveryZones: [
        { name: "New Damietta (دمياط الجديدة)", fee: 15, estMinutes: 30 },
        { name: "Gamasa (جمصة)", fee: 15, estMinutes: 35 },
      ]
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to calculate checkout" }, { status: 500 });
  }
}
