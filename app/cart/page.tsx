"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { formatMYR } from "@/data/products";

export default function CartPage() {
  const { items, setQty, remove, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-24 text-center">
        <span className="text-7xl animate-float">🍨</span>
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <p className="text-ink-soft">Go scoop up something sweet!</p>
        <Link href="/products" className="rounded-full bg-rosegold px-8 py-4 font-bold text-white shadow-soft transition-transform hover:scale-105">Browse Scoops</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold sm:text-4xl">Your <span className="rose-gold-text">Cart</span></h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          {items.map((it) => (
            <div key={it.id} className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-soft">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-petal text-3xl">{it.emoji}</span>
              <div className="min-w-0 flex-1">
                <Link href={`/products/${it.slug}`} className="font-bold hover:text-rosegold">{it.name}</Link>
                <p className="text-sm font-semibold text-rosegold">{formatMYR(it.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setQty(it.id, it.qty - 1)} className="grid h-8 w-8 place-items-center rounded-full bg-petal hover:bg-blush"><Minus className="h-4 w-4" /></button>
                <span className="w-6 text-center font-bold">{it.qty}</span>
                <button onClick={() => setQty(it.id, it.qty + 1)} className="grid h-8 w-8 place-items-center rounded-full bg-petal hover:bg-blush"><Plus className="h-4 w-4" /></button>
              </div>
              <p className="w-20 text-right font-bold">{formatMYR(it.price * it.qty)}</p>
              <button onClick={() => remove(it.id)} aria-label="Remove" className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:text-rosegold"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-3xl bg-white p-6 shadow-soft">
          <h2 className="mb-4 text-xl font-bold">Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-ink-soft">Subtotal</span><span className="font-semibold">{formatMYR(total)}</span></div>
            <div className="flex justify-between"><span className="text-ink-soft">Shipping</span><span className="font-semibold">{total >= 80 ? "Free 🎉" : formatMYR(8)}</span></div>
            <div className="my-3 border-t border-blush/40" />
            <div className="flex justify-between text-lg font-bold"><span>Total</span><span className="rose-gold-text">{formatMYR(total >= 80 ? total : total + 8)}</span></div>
          </div>
          <Link href="/checkout" className="mt-5 block w-full rounded-full bg-rosegold py-3.5 text-center font-bold text-white shadow-soft transition-transform hover:scale-[1.02]">Checkout →</Link>
          <Link href="/products" className="mt-2 block text-center text-sm font-semibold text-ink-soft hover:text-rosegold">Continue shopping</Link>
        </div>
      </div>
    </div>
  );
}
