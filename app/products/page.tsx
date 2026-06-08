import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "All Mystery Scoops",
  description: "Browse all Manna Gift Shop mystery scoop packages — Mini, Signature, Deluxe and Legendary. Every scoop is a surprise.",
};

export default function ProductsPage() {
  return (
    <div className="bg-hero">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">Our <span className="rose-gold-text">Scoops</span></h1>
          <p className="mx-auto mt-3 max-w-lg text-ink-soft">Pick a tier and let the surprises roll. Every box is hand-curated and bursting with cute.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
