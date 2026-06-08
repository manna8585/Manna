"use client";

import Link from "next/link";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";
import { formatMYR } from "@/data/products";

export function CartDrawer() {
  const { items, open, setOpen, setQty, remove, total, count } = useCart();

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-ink/30 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-blush/40 px-5 py-4">
          <h2 className="flex items-center gap-2 text-xl font-bold">
            <ShoppingBag className="h-5 w-5 text-rosegold" /> Your Scoops
            <span className="text-sm font-semibold text-ink-soft">({count})</span>
          </h2>
          <button onClick={() => setOpen(false)} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full hover:bg-blush/30">
            <X className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <span className="text-6xl animate-float">🍨</span>
            <p className="text-lg font-bold">Your cart is empty</p>
            <p className="text-sm text-ink-soft">Time to scoop up some surprises!</p>
            <Link
              href="/products"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-rosegold px-6 py-3 text-sm font-bold text-white shadow-soft transition-transform hover:scale-105"
            >
              Browse Scoops
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {items.map((it) => (
                <div key={it.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-soft">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-petal text-2xl">{it.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{it.name}</p>
                    <p className="text-sm font-semibold text-rosegold">{formatMYR(it.price)}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <button onClick={() => setQty(it.id, it.qty - 1)} className="grid h-7 w-7 place-items-center rounded-full bg-petal hover:bg-blush" aria-label="Decrease">
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{it.qty}</span>
                      <button onClick={() => setQty(it.id, it.qty + 1)} className="grid h-7 w-7 place-items-center rounded-full bg-petal hover:bg-blush" aria-label="Increase">
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <button onClick={() => remove(it.id)} aria-label="Remove" className="grid h-9 w-9 place-items-center rounded-full text-ink-soft hover:bg-blush/30 hover:text-rosegold">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="border-t border-blush/40 bg-white/60 px-5 py-4">
              <div className="mb-3 flex items-center justify-between text-lg font-bold">
                <span>Total</span>
                <span className="rose-gold-text">{formatMYR(total)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={() => setOpen(false)}
                className="block w-full rounded-full bg-rosegold py-3.5 text-center text-base font-bold text-white shadow-soft transition-transform hover:scale-[1.02] active:scale-95"
              >
                Checkout →
              </Link>
              <p className="mt-2 text-center text-xs text-ink-soft">Free shipping over RM80 · Pay by card, FPX or WhatsApp</p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
