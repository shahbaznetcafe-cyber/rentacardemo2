import type { Metadata } from "next";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Faisalabad Rent A Car and our WhatsApp-first local car rental service."
};

export default function AboutPage() {
  return (
    <section className="py-14">
      <div className="section-shell grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">About</p>
          <h1 className="mt-3 text-4xl font-black text-ink md:text-5xl">Local Rent-a-Car Service Built Around Trust</h1>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-soft ring-1 ring-black/5">
          <p className="text-lg leading-8 text-gray-700">
            Faisalabad Rent A Car helps customers book clean vehicles for airport pickup, city travel, weddings,
            corporate use, monthly rental and out-city routes. Our booking flow is manual because local rental needs
            real availability, driver, location, document and deposit confirmation.
          </p>
          <div className="mt-6 grid gap-3">
            {["Clear prices before confirmation", "Professional driver options", "Selected self-drive cars", "Fast WhatsApp response"].map((item) => (
              <span key={item} className="flex items-center gap-2 font-bold text-ink">
                <CheckCircle size={18} className="text-gold" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
