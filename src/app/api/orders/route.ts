import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, doc, setDoc, getDoc, Timestamp } from "firebase/firestore";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { items, customer, deliveryAddress, paymentMethod, notes, promoCode, discountPercent } = body;

    if (!items || !items.length) {
      return NextResponse.json({ error: "Order must contain at least one item" }, { status: 400 });
    }

    // Calculate subtotal and delivery fee
    const subtotal = items.reduce((acc: number, item: any) => {
      const price = item.price || (item.menuItem && item.menuItem.price) || 0;
      const qty = item.quantity || 1;
      return acc + (price * qty);
    }, 0);

    const discount = discountPercent ? (subtotal * discountPercent) / 100 : 0;
    const deliveryFee = 15; // Standard 15 EGP for Damietta / Gamasa
    const total = Math.max(0, subtotal + deliveryFee - discount);

    // Generate unique royal order ID
    const orderNumber = `TAJ-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString();

    const orderData = {
      orderId: orderNumber,
      createdAt: now,
      status: "preparing", // pending -> confirmed -> preparing -> delivering -> delivered
      customer: customer || {
        name: "Guest",
        phone: deliveryAddress?.phone || "+201000000000",
      },
      deliveryAddress: deliveryAddress || {
        city: "New Damietta",
        district: "Central Zone",
        notes: notes || "",
      },
      items,
      subtotal,
      deliveryFee,
      discount,
      total,
      payment: {
        method: paymentMethod || "cash",
        status: paymentMethod === "cash" ? "pending_on_delivery" : "paid",
      },
      estimatedDeliveryMinutes: 35,
    };

    // If Firebase is configured and available, write to Firestore
    try {
      if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID && db) {
        const orderRef = doc(collection(db, "orders"), orderNumber);
        await setDoc(orderRef, {
          ...orderData,
          firestoreTimestamp: Timestamp.now(),
        });
      }
    } catch (dbError) {
      console.warn("Firestore save fallback (running in mock/offline mode):", dbError);
    }

    return NextResponse.json({
      success: true,
      message: "Order placed successfully",
      order: orderData,
    }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to process order" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const orderId = searchParams.get("id");

  if (orderId) {
    try {
      if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID && db) {
        const docRef = doc(db, "orders", orderId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return NextResponse.json({ order: docSnap.data() });
        }
      }
    } catch (e) {
      console.warn("Error fetching from DB:", e);
    }

    // Default mock response if not in db
    return NextResponse.json({
      order: {
        orderId,
        status: "preparing",
        estimatedMinutes: 30,
        city: "New Damietta",
      }
    });
  }

  return NextResponse.json({ orders: [] });
}
