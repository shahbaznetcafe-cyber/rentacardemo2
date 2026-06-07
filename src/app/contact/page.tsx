import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BookingForm } from "@/components/booking-form";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Faisalabad Rent A Car by phone, WhatsApp or booking form."
};

export default function ContactPage() {
  return (
    <section className="py-14">
      <div className="section-shell grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">Contact</p>
          <h1 className="mt-3 text-4xl font-black text-ink md:text-5xl">Call or WhatsApp for Fast Confirmation</h1>
          <div className="mt-6 grid gap-4">
            <a href={`tel:+${siteConfig.phone}`} className="flex items-center gap-3 rounded-lg bg-white p-4 font-black text-ink shadow-sm ring-1 ring-black/5">
              <Phone className="text-gold" /> +{siteConfig.phone}
            </a>
            <a href={`https://wa.me/${siteConfig.whatsapp}`} className="flex items-center gap-3 rounded-lg bg-white p-4 font-black text-ink shadow-sm ring-1 ring-black/5">
              <MessageCircle className="text-gold" /> WhatsApp Booking
            </a>
            <span className="flex items-center gap-3 rounded-lg bg-white p-4 font-black text-ink shadow-sm ring-1 ring-black/5">
              <Mail className="text-gold" /> {siteConfig.email}
            </span>
            <span className="flex items-center gap-3 rounded-lg bg-white p-4 font-black text-ink shadow-sm ring-1 ring-black/5">
              <MapPin className="text-gold" /> {siteConfig.address}
            </span>
          </div>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
