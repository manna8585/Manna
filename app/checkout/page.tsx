"use client";

import { useState } from "react";
import Link from "next/link";
import { CreditCard, Building2, MessageCircle, Lock, Check } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { formatMYR } from "@/data/products";
import { buildWhatsAppOrderLink } from "@/lib/whatsapp";
import { createClient } from "@/lib/supabase";

type Pay = "whatsapp" | "toyyibpay" | "stripe";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [pay, setPay] = useState<Pay>("whatsapp");
  const [info, setInfo] = useState({ name: "", phone: "", address: "", note: "" });
  const [placing, setPlacing] = useState(false);
  const [done, setDone] = useState(false);

  const shipping = total >= 80 ? 0 : 8;
  const grand = total + shipping;
  const field = "w-full rounded-2xl border border-blush/50 bg-white px-4 py-3 outline-none transition focus:border-rosegold focus:ring-2 focus:ring-blush/60";
  const valid = info.name && info.phone && info.address && items.length > 0;

  const saveOrder = async (method: Pay) => {
    // Persist the order to Supabase if configured. Non-blocking: checkout still
    // succeeds via WhatsApp/payment gateway even without a database connection.
    const supabase = createClient();
    if (!supabase) return;
    try {
      await supabase.from("orders").insert({
        customer_name: info.name,
        phone: info.phone,
        address: info.address,
        note: info.note,
        items: items,
        total: grand,
        payment_method: method,
        status: "pending",
      });
    } catch (e) {
      console.error("Order save skipped:", e);
    }
  };

  const placeOrder = async () => {
    if (!valid) return;
    setPlacing(true);
    await saveOrder(pay);

    if (pay === "whatsapp") {
      const link = buildWhatsAppOrderLink(items, grand, `${info.note}\nName: ${info.name}\nPhone: ${info.phone}\nAddress: ${info.address}`);
      window.open(link, "_blank");
    } else if (pay === "toyyibpay") {
      // PLACEHOLDER: integrate ToyyibPay createBill API here, then redirect to bill URL.
      // Example: POST https://toyyibpay.com/index.php/api/createBill with your userSecretKey & categoryCode.
      alert("ToyyibPay integration placeholder — connect your createBill endpoint to redirect here.");
    } else {
      // PLACEHOLDER: call /api/checkout (Stripe Checkout Session) and redirect to session.url.
      try {
        const res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items, total: grand }),
        });
        const data = await res.json();
        if (data.url) window.location.href = data.url;
        else alert("Stripe placeholder — add your STRIPE_SECRET_KEY to enable live checkout.");
      } catch {
        alert("Stripe placeholder — add your STRIPE_SECRET_KEY to enable live checkout.");
      }
    }
    setDone(true);
    setPlacing(false);
    if (pay === "whatsapp") clear();
  };

  if (done && pay === "whatsapp") {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-petal text-4xl">✅</span>
        <h1 className="text-3xl font-bold">Order sent! 🎉</h1>
        <p className="text-ink-soft">We've opened WhatsApp with your order details. Send the message and our team will confirm payment & shipping. 💖</p>
        <Link href="/products" className="rounded-full bg-rosegold px-8 py-4 font-bold text-white shadow-soft transition-transform hover:scale-105">Keep Shopping</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
        <span className="text-7xl">🛒</span>
        <h1 className="text-2xl font-bold">Nothing to check out</h1>
        <Link href="/products" className="rounded-full bg-rosegold px-8 py-4 font-bold text-white shadow-soft">Browse Scoops</Link>
      </div>
    );
  }

  const payOptions: { id: Pay; icon: typeof CreditCard; label: string; desc: string }[] = [
    { id: "whatsapp", icon: MessageCircle, label: "Order via WhatsApp", desc: "Fastest — confirm & pay by transfer with our team" },
    { id: "toyyibpay", icon: Building2, label: "FPX / E-Wallet (ToyyibPay)", desc: "Online banking & Touch 'n Go" },
    { id: "stripe", icon: CreditCard, label: "Card (Stripe)", desc: "Visa, Mastercard, Amex" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold sm:text-4xl">Check<span className="rose-gold-text">out</span></h1>
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          {/* DETAILS */}
          <div className="rounded-3xl bg-white p-6 shadow-soft">
            <h2 className="mb-4 text-lg font-bold">Delivery details</h2>
            <div className="space-y-3">
              <input className={field} placeholder="Full name *" value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} />
              <input className={field} placeholder="Phone (WhatsApp) *" value={info.phone} onChange={(e) => setInfo({ ...info, phone: e.target.value })} />
              <textarea className={field} rows={3} placeholder="Full shipping address *" value={info.address} onChange={(e) => setInfo({ ...info, address: e.target.value })} />
              <textarea className={field} rows={2} placeholder="Order notes / vibe (optional)" value={info.note} onChange={(e) => setInfo({ ...info, note: e.target.value })} />
            </div>
          </div>

          {/* PAYMENT */}
          <div className="rounded-3xl bg-white p-6 shadow-soft">
            <h2 className="mb-4 text-lg font-bold">Payment method</h2>
            <div className="space-y-3">
              {payOptions.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setPay(o.id)}
                  className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                    pay === o.id ? "border-rosegold bg-petal/30" : "border-blush/40 hover:border-blush"
                  }`}
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${pay === o.id ? "bg-rosegold text-white" : "bg-petal text-rosegold"}`}>
                    <o.icon className="h-5 w-5" />
                  </span>
                  <div className="flex-1">
                    <p className="font-bold">{o.label}</p>
                    <p className="text-xs text-ink-soft">{o.desc}</p>
                  </div>
                  {pay === o.id && <Check className="h-5 w-5 text-rosegold" />}
                </button>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-soft"><Lock className="h-3.5 w-3.5" /> Payments are processed securely. We never store card details.</p>
          </div>
        </div>

        {/* SUMMARY */}
        <div className="h-fit rounded-3xl bg-white p-6 shadow-soft lg:col-span-2 lg:sticky lg:top-24">
          <h2 className="mb-4 text-lg font-bold">Order summary</h2>
          <div className="space-y-3">
            {items.map((it) => (
              <div key={it.id} className="flex items-center gap-3 text-sm">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-petal text-lg">{it.emoji}</span>
                <span className="flex-1 font-semibold">{it.name} ×{it.qty}</span>
                <span className="font-bold">{formatMYR(it.price * it.qty)}</span>
              </div>
            ))}
          </div>
          <div className="my-4 border-t border-blush/40" />
          <div className="space-y-1.5 text-sm">
            <div className="flex justify-between"><span className="text-ink-soft">Subtotal</span><span>{formatMYR(total)}</span></div>
            <div className="flex justify-between"><span className="text-ink-soft">Shipping</span><span>{shipping === 0 ? "Free 🎉" : formatMYR(shipping)}</span></div>
          </div>
          <div className="mt-3 flex justify-between border-t border-blush/40 pt-3 text-lg font-bold"><span>Total</span><span className="rose-gold-text">{formatMYR(grand)}</span></div>

          <button
            onClick={placeOrder}
            disabled={!valid || placing}
            className="mt-5 w-full rounded-full bg-rosegold py-3.5 font-bold text-white shadow-soft transition-transform enabled:hover:scale-[1.02] disabled:opacity-50"
          >
            {placing ? "Processing…" : pay === "whatsapp" ? "Place Order on WhatsApp" : "Pay Now"}
          </button>
          {!valid && <p className="mt-2 text-center text-xs text-ink-soft">Fill in your delivery details to continue</p>}
        </div>
      </div>
    </div>
  );
}
