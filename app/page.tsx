import Link from "next/link";
import { Sparkles, Gift, Truck, Heart, ShieldCheck } from "lucide-react";
import { ScoopHero } from "@/components/ScoopHero";
import { ProductCard } from "@/components/ProductCard";
import { ReviewCard } from "@/components/ReviewCard";
import { TikTokFeed } from "@/components/TikTokFeed";
import { StarRating } from "@/components/StarRating";
import { products } from "@/data/products";
import { reviews, site } from "@/data/site";

export default function HomePage() {
  const steps = [
    { icon: Gift, title: "Pick Your Scoop", text: "Choose from Mini to Legendary — each tier packs more surprises." },
    { icon: Sparkles, title: "We Hand-Pack It", text: "Our team curates adorable goodies and wraps them with love." },
    { icon: Truck, title: "Unbox the Joy", text: "Delivered nationwide. The squeals when you open it? Priceless." },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero">
        <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-petal/50 blur-3xl" />
        <div className="pointer-events-none absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-blush/40 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-16 pt-10 sm:px-6 md:grid-cols-2 md:pb-24 md:pt-16">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-wider text-rosegold shadow-soft animate-fade-up">
              <Sparkles className="h-3.5 w-3.5" /> Korean-inspired mystery boxes
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.05] text-balance sm:text-5xl lg:text-6xl animate-fade-up delay-1">
              Every Scoop is a <span className="rose-gold-text">Surprise</span> 🍨
            </h1>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-soft md:mx-0 md:text-lg animate-fade-up delay-2">
              Hand-packed mystery scoops bursting with plushies, Korean stationery, beauty minis & collectibles. You never know what you'll get — that's the magic.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row md:items-start animate-fade-up delay-3">
              <Link href="/products" className="w-full rounded-full bg-rosegold px-8 py-4 text-center text-base font-bold text-white shadow-soft transition-transform hover:scale-105 active:scale-95 sm:w-auto">
                Shop Scoops →
              </Link>
              <Link href="/#how" className="w-full rounded-full bg-white px-8 py-4 text-center text-base font-bold text-ink shadow-soft transition-transform hover:scale-105 sm:w-auto">
                How it works
              </Link>
            </div>
            <div className="mt-7 flex items-center justify-center gap-3 md:justify-start animate-fade-up delay-4">
              <StarRating rating={5} />
              <p className="text-sm font-semibold text-ink-soft">4.9/5 from 2,300+ happy scoopers</p>
            </div>
          </div>

          <div className="relative grid place-items-center">
            <div className="absolute h-64 w-64 rounded-full bg-white/50 blur-2xl sm:h-80 sm:w-80" />
            <ScoopHero className="relative w-64 animate-float sm:w-80 md:w-96" />
            <span className="absolute left-2 top-6 animate-float-slow text-4xl">🎀</span>
            <span className="absolute right-4 top-24 animate-wiggle text-3xl">✨</span>
            <span className="absolute bottom-10 left-6 animate-float text-3xl">🧸</span>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-blush/40 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 md:grid-cols-4">
          {[
            { icon: Truck, label: "Free shipping over RM80" },
            { icon: Heart, label: "Hand-packed with love" },
            { icon: ShieldCheck, label: "Secure card & FPX payment" },
            { icon: Sparkles, label: "Guaranteed rare items" },
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-2.5 text-sm font-semibold text-ink">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-petal text-rosegold">
                <f.icon className="h-4 w-4" />
              </span>
              {f.label}
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="scoops" className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Choose Your <span className="rose-gold-text">Scoop</span></h2>
          <p className="mt-2 max-w-lg text-ink-soft">Four tiers of surprise. The higher you scoop, the rarer the treasures inside.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="bg-gradient-to-b from-petal/40 to-cream py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">How the Magic Works ✨</h2>
            <p className="mt-2 text-ink-soft">Three sweet little steps to surprise.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <div key={i} className="relative rounded-3xl bg-white p-7 text-center shadow-soft animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-rosegold px-3 py-1 text-xs font-bold text-white">Step {i + 1}</span>
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-petal text-rosegold">
                  <s.icon className="h-8 w-8" />
                </span>
                <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Loved by <span className="rose-gold-text">Scoopers</span></h2>
          <p className="mt-2 max-w-lg text-ink-soft">Real squeals from real customers across Malaysia.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.slice(0, 3).map((r, i) => (
            <ReviewCard key={i} review={r} index={i} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/reviews" className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-ink shadow-soft transition-transform hover:scale-105">
            Read all reviews →
          </Link>
        </div>
      </section>

      {/* TIKTOK */}
      <TikTokFeed />

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blush via-petal to-rosegold-light p-10 text-center shadow-glow sm:p-16">
          <span className="absolute left-6 top-6 text-4xl animate-float">🍦</span>
          <span className="absolute bottom-6 right-8 text-4xl animate-float-slow">🎁</span>
          <h2 className="text-3xl font-bold text-balance sm:text-4xl">Ready to scoop some joy?</h2>
          <p className="mx-auto mt-3 max-w-md text-ink/80">Your next favourite thing is hiding in a scoop. Go find it.</p>
          <Link href="/products" className="mt-6 inline-flex rounded-full bg-rosegold px-8 py-4 text-base font-bold text-white shadow-soft transition-transform hover:scale-105">
            Shop All Scoops →
          </Link>
        </div>
      </section>
    </>
  );
}
