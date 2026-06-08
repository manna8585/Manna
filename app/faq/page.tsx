import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { faqs } from "@/data/site";
import { buildWhatsAppEnquiry } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Manna Gift Shop mystery scoops — ordering, payment, shipping and more.",
};

export default function FaqPage() {
  const wa = buildWhatsAppEnquiry("Hi Manna Gift Shop! I have a question 🌸");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="bg-hero">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">Sweet <span className="rose-gold-text">Questions</span> 🍓</h1>
          <p className="mt-3 text-ink-soft">Everything you need to know before you scoop.</p>
        </div>
        <FaqAccordion />
        <div className="mt-10 rounded-3xl bg-white p-8 text-center shadow-soft">
          <p className="text-lg font-bold">Still curious?</p>
          <p className="mt-1 text-sm text-ink-soft">Our team replies fast on WhatsApp 💬</p>
          <div className="mt-4 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={wa} target="_blank" rel="noopener" className="rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-soft transition-transform hover:scale-105">Chat on WhatsApp</a>
            <Link href="/contact" className="rounded-full bg-petal px-6 py-3 text-sm font-bold text-ink shadow-soft transition-transform hover:scale-105">Contact us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
