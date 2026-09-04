import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/lib/firebase";
import { doc, updateDoc } from "firebase/firestore";

export async function POST(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const hmacParam = searchParams.get("hmac");
    const body = await req.json();

    const hmacSecret = process.env.PAYMOB_HMAC_SECRET;

    // Verify HMAC if secret is configured
    if (hmacSecret && hmacParam && body.obj) {
      const obj = body.obj;
      const concatenatedString = [
        obj.amount_cents,
        obj.created_at,
        obj.currency,
        obj.error_occured,
        obj.has_parent_transaction,
        obj.id,
        obj.integration_id,
        obj.is_3d_secure,
        obj.is_auth,
        obj.is_capture,
        obj.is_refunded,
        obj.is_standalone_payment,
        obj.is_voided,
        obj.order?.id,
        obj.owner,
        obj.pending,
        obj.source_data?.pan,
        obj.source_data?.sub_type,
        obj.source_data?.type,
        obj.success,
      ].join("");

      const calculatedHmac = crypto
        .createHmac("sha512", hmacSecret)
        .update(concatenatedString)
        .digest("hex");

      if (calculatedHmac !== hmacParam) {
        return NextResponse.json({ error: "Invalid HMAC signature" }, { status: 403 });
      }

      // If transaction succeeded, update order in Firestore
      if (obj.success === true && obj.order?.merchant_order_id && db) {
        try {
          const orderRef = doc(db, "orders", obj.order.merchant_order_id);
          await updateDoc(orderRef, {
            "payment.status": "paid",
            "payment.transactionId": obj.id,
            status: "confirmed",
          });
        } catch (dbErr) {
          console.warn("Could not update order in Firestore:", dbErr);
        }
      }
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
