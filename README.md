# Manna Gift Shop 🍨

> Every Scoop is a Surprise

A production-ready, mobile-first e-commerce storefront for Korean-inspired mystery scoop boxes. Built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, and **Supabase**.

## Features

- 🏠 Homepage with scoop-themed hero, "how it works", reviews & TikTok feed
- 🍦 Product catalog + dynamic product pages (Mini / Signature / Deluxe / Legendary)
- 🛒 Cart (slide-out drawer + full cart page) with localStorage persistence
- 💳 Checkout with **WhatsApp**, **ToyyibPay** & **Stripe** payment options
- 💬 WhatsApp order integration with auto-filled order messages
- ⭐ Customer reviews section
- 🎬 TikTok video feed section
- ❓ FAQ page (accordion + FAQ schema)
- 📨 Contact page with WhatsApp-powered form
- 📊 Admin order management dashboard (stats, search, status updates)
- 🔍 SEO optimized: metadata, OpenGraph, JSON-LD, sitemap.xml, robots.txt
- 📱 Fully responsive, soft pink / rose gold Korean aesthetic

## Quick Start

```bash
npm install
cp .env.example .env.local   # fill in your keys
npm run dev                  # http://localhost:3000
```

The site runs fully **without any keys** — checkout falls back to WhatsApp ordering and the admin dashboard shows demo data.

## Connecting Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Run `supabase/schema.sql` in the SQL editor (creates `orders` + `reviews` tables with RLS).
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`.

Orders placed at checkout are saved automatically; the admin dashboard reads live data.

## Payment Gateways

| Method | Status | To enable |
|--------|--------|-----------|
| WhatsApp | ✅ Works out of the box | Set `whatsappNumber` in `data/site.ts` |
| Stripe | 🔌 Placeholder | Add `STRIPE_SECRET_KEY`, `npm i stripe`, uncomment block in `app/api/checkout/route.ts` |
| ToyyibPay | 🔌 Placeholder | Add keys + wire `createBill` API in `app/checkout/page.tsx` |

## Customization

- **Brand & contact:** `data/site.ts` (WhatsApp number, socials, email)
- **Products:** `data/products.ts`
- **Reviews / FAQ / TikTok:** `data/site.ts`
- **Colors & fonts:** `app/globals.css` (`@theme` block)

## Deploy

Deploy to **Vercel** (recommended): push to GitHub, import, add env vars. Build command `next build`.

## Tech Stack

Next.js 16 · React 19 · Tailwind CSS v4 · Supabase · lucide-react · TypeScript
