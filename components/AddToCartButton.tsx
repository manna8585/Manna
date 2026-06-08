"use client";

import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { useCart } from "./CartContext";
import type { Product } from "@/data/products";

export function AddToCartButton({ product, className = "" }: { product: Product; className?: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const onClick = () => {
    add({ id: product.id, slug: product.slug, name: product.name, price: product.price, emoji: product.emoji });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-rosegold px-6 py-3.5 text-base font-bold text-white shadow-soft transition-all hover:scale-[1.03] active:scale-95 ${className}`}
    >
      {added ? <Check className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
      {added ? "Added!" : "Add to Cart"}
    </button>
  );
}
