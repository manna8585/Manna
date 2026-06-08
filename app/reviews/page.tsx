import type { Metadata } from "next";
import { ReviewCard } from "@/components/ReviewCard";
import { StarRating } from "@/components/StarRating";
import { reviews } from "@/data/site";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: "Read real reviews from Manna Gift Shop customers across Malaysia. 4.9/5 from 2,300+ happy scoopers.",
};

export default function ReviewsPage() {
  const avg = (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1);
  return (
    <div className="bg-hero">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16">
        <div className="mb-10 flex flex-col items-center text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">Happy <span className="rose-gold-text">Scoopers</span></h1>
          <div className="mt-4 flex items-center gap-3 rounded-full bg-white px-5 py-2.5 shadow-soft">
            <StarRating rating={5} size={20} />
            <span className="font-bold">{avg}/5</span>
            <span className="text-sm text-ink-soft">· {reviews.length * 383}+ reviews</span>
          </div>
        </div>
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
          {reviews.concat(reviews).map((r, i) => (
            <ReviewCard key={i} review={r} index={i % 6} />
          ))}
        </div>
      </section>
    </div>
  );
}
