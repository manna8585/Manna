import type { Metadata } from "next";
import { MessageCircle, Mail, Camera, MapPin, Clock } from "lucide-react";
const Instagram = Camera;
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/data/site";
import { buildWhatsAppEnquiry } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Manna Gift Shop. WhatsApp, email or send us a message — we'd love to hear from you.",
};

export default function ContactPage() {
  const wa = buildWhatsAppEnquiry("Hi Manna Gift Shop! 🌸");
  const info = [
    { icon: MessageCircle, label: "WhatsApp", value: `+${site.whatsappNumber}`, href: wa },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Instagram, label: "Instagram", value: "@mannagiftshop", href: site.instagram },
    { icon: MapPin, label: "Based in", value: "Selangor, Malaysia" },
    { icon: Clock, label: "Reply time", value: "Within a few hours, daily" },
  ];

  return (
    <div className="bg-hero">
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold sm:text-5xl">Say <span className="rose-gold-text">Hello</span> 👋</h1>
          <p className="mt-3 text-ink-soft">Questions, custom gifting or just want to chat scoops? We're here.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-3">
            {info.map((c, i) => {
              const Inner = (
                <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-soft transition-transform hover:-translate-y-0.5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-petal text-rosegold">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-soft">{c.label}</p>
                    <p className="font-bold text-ink">{c.value}</p>
                  </div>
                </div>
              );
              return c.href ? (
                <a key={i} href={c.href} target="_blank" rel="noopener">{Inner}</a>
              ) : (
                <div key={i}>{Inner}</div>
              );
            })}
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
