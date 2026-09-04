import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { amount, currency = "EGP", orderId, customer, paymentType = "card" } = await req.json();

    const apiKey = process.env.PAYMOB_API_KEY || process.env.NEXT_PUBLIC_PAYMOB_API_KEY;
    const integrationId = paymentType === "wallet" 
      ? process.env.PAYMOB_INTEGRATION_ID_WALLET || process.env.NEXT_PUBLIC_PAYMOB_INTEGRATION_ID_WALLET
      : process.env.PAYMOB_INTEGRATION_ID_CARD || process.env.NEXT_PUBLIC_PAYMOB_INTEGRATION_ID_CARD;
    const iframeId = process.env.PAYMOB_IFRAME_ID || process.env.NEXT_PUBLIC_PAYMOB_IFRAME_ID;

    // In production with valid Paymob credentials:
    if (apiKey && integrationId && !apiKey.startsWith("your_")) {
      // 1. Authentication Request
      const authRes = await fetch("https://accept.paymob.com/api/auth/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ api_key: apiKey }),
      });
      const authData = await authRes.json();
      const token = authData.token;

      // 2. Order Registration Request
      const amountCents = Math.round(amount * 100);
      const orderRes = await fetch("https://accept.paymob.com/api/ecommerce/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          auth_token: token,
          delivery_needed: "false",
          amount_cents: amountCents,
          currency: currency,
          merchant_order_id: orderId || `TAJ-${Date.now()}`,
          items: [],
        }),
      });
      const orderData = await orderRes.json();

      // 3. Payment Key Request
      const keyRes = await fetch("https://accept.paymob.com/api/acceptance/payment_keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          auth_token: token,
          amount_cents: amountCents,
          expiration: 3600,
          order_id: orderData.id,
          billing_data: {
            apartment: customer?.apartment || "NA",
            email: customer?.email || "guest@tajmahal.com",
            floor: customer?.floor || "NA",
            first_name: customer?.firstName || "Taj",
            street: customer?.street || "Damietta Central",
            building: customer?.building || "NA",
            phone_number: customer?.phone || "+201000000000",
            shipping_method: "PKG",
            postal_code: "NA",
            city: "Damietta",
            country: "EG",
            last_name: customer?.lastName || "Guest",
            state: "Damietta",
          },
          currency: currency,
          integration_id: integrationId,
        }),
      });
      const keyData = await keyRes.json();

      return NextResponse.json({
        success: true,
        paymentKey: keyData.token,
        iframeUrl: `https://accept.paymob.com/api/acceptance/iframes/${iframeId}?payment_token=${keyData.token}`,
      });
    }

    // Demo/Sandbox fallback mode if credentials not provided
    return NextResponse.json({
      success: true,
      demoMode: true,
      message: "Running in sandbox demo mode (Add Paymob keys to .env.local for live processing)",
      orderId: orderId || `TAJ-${Date.now()}`,
      amount,
      currency,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Failed to initiate payment" }, { status: 500 });
  }
}
