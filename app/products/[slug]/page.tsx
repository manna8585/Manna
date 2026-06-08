import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Check, Truck, ShieldCheck, MessageCircle } from "lucide-react";
import { getProduct, products, rarityStyles, formatMYR } from "@/data/products";
import { AddToCartButton } from "@/components/AddToCartButton";
import { StarRating } from "@/components/StarRating";
import { ReviewCard } from "@/components/ReviewCard";
import { reviews } from "@/data/site";
import { buildWhatsAppEnquiry } from "@/lib/whatsapp";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Scoop not found" };
  return {
    title: p.name,
    description: p.description,
    openGraph: { title: p.name, description: p.description },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const r = rarityStyles[product.rarity];
  const wa = buildWhatsAppEnquiry(`Hi Manna Gift Shop! I'm interested in the ${product.name} (${formatMYR(product.price)}) 🍨`);
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    offers: { "@type": "Offer", price: product.price, priceCurrency: "MYR", availability: "https://schema.org/InStock" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "2300" },
  };

  return (
    <div className="bg-cream">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12">
        <nav className="mb-6 text-sm text-ink-soft">
          <Link href="/" className="hover:text-rosegold">Home</Link> /{" "}
          <Link href="/products" className="hover:text-rosegold">Scoops</Link> /{" "}
          <span className="font-semibold text-ink">{product.name}</span>
        </nav>

        <div className="grid gap-8 md:grid-cols-2 md:gap-12">
          {/* IMAGE */}
          <div className="md:sticky md:top-24 md:self-start">
            <div
              className="relative grid aspect-square place-items-center overflow-hidden rounded-[2rem] shadow-glow"
              style={{ background: `radial-gradient(circle at 50% 35%, ${product.accent}, #FFFFFF)` }}
            >
              <span className="text-[10rem] scoop-shadow animate-float">{product.emoji}</span>
              <span className={`absolute left-5 top-5 rounded-full px-4 py-1.5 text-sm font-bold ${r.bg} ${r.text}`}>
                {product.rarity}
              </span>
              {product.badge && (
                <span className="absolute right-5 top-5 rounded-full bg-rosegold px-4 py-1.5 text-sm font-bold text-white">
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* INFO */}
          <div>
            <h1 className="text-3xl font-bold sm:text-4xl">{product.name}</h1>
            <p className="mt-1 text-lg text-ink-soft">{product.tagline}</p>

            <div className="mt-3 flex items-center gap-3">
              <StarRating rating={5} />
              <span className="text-sm font-semibold text-ink-soft">4.9 · 2,300+ reviews</span>
            </div>

            <div className="mt-5 flex items-end gap-3">
              <span className="text-4xl font-bold rose-gold-text">{formatMYR(product.price)}</span>
              {product.compareAt && (
                <span className="pb-1 text-xl text-ink-soft line-through">{formatMYR(product.compareAt)}</span>
              )}
            </div>

            <p className="mt-5 leading-relaxed text-ink">{product.description}</p>

            <div className="mt-6 rounded-2xl bg-petal/40 p-5">
              <h3 className="mb-3 font-bold">What's inside 🎁</h3>
              <ul className="space-y-2">
                {product.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-rosegold" /> {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <AddToCartButton product={product} className="flex-1" />
              <a
                href={wa}
                target="_blank"
                rel="noopener"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-bold text-white shadow-soft transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="h-5 w-5" /> Order on WhatsApp
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-ink-soft">
              <span className="flex items-center gap-1.5"><Truck className="h-4 w-4 text-rosegold" /> Ships in 2–4 days</span>
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-rosegold" /> Secure checkout</span>
              <span className="flex items-center gap-1.5">🔥 Only {product.stock} left</span>
            </div>
          </div>
        </div>

        {/* REVIEWS */}
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">What scoopers are saying 💬</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {reviews.slice(0, 3).map((rv, i) => (
              <ReviewCard key={i} review={rv} index={i} />
            ))}
          </div>
        </div>

        {/* RELATED */}
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">You might also love 💕</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p, i) => (
              <Link key={p.id} href={`/products/${p.slug}`} className="group rounded-2xl bg-white p-4 shadow-soft transition-transform hover:-translate-y-1">
                <div className="grid aspect-square place-items-center rounded-xl" style={{ background: `radial-gradient(circle at 50% 35%, ${p.accent}, #fff)` }}>
                  <span className="text-5xl transition-transform group-hover:scale-110">{p.emoji}</span>
                </div>
                <p className="mt-2 text-sm font-bold">{p.name}</p>
                <p className="text-sm font-semibold rose-gold-text">{formatMYR(p.price)}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
