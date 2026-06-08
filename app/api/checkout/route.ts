import { NextResponse } from "next/server";

/**
 * Stripe Checkout placeholder.
 *
 * To go live:
 *   1. npm install stripe
 *   2. Add STRIPE_SECRET_KEY to your environment.
 *   3. Uncomment the Stripe block below.
 */
export async function POST(req: Request) {
  const { items, total } = await req.json();

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey) {
    return NextResponse.json(
      { error: "Stripe not configured", placeholder: true, total },
      { status: 200 }
    );
  }

  // --- LIVE STRIPE INTEGRATION (uncomment after installing `stripe`) ---
  /*
  const Stripe = (await import("stripe")).default;
  const stripe = new Stripe(stripeKey);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: items.map((it: any) => ({
      quantity: it.qty,
      price_data: {
        currency: "myr",
        unit_amount: Math.round(it.price * 100),
        product_data: { name: it.name },
      },
    })),
    success_url: `${req.headers.get("origin")}/checkout?success=1`,
    cancel_url: `${req.headers.get("origin")}/checkout?canceled=1`,
  });
  return NextResponse.json({ url: session.url });
  */

  return NextResponse.json({ placeholder: true });
}
