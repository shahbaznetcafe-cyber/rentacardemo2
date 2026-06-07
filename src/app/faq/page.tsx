import type { Metadata } from "next";
import { faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about rent a car booking in Faisalabad."
};

export default function FaqPage() {
  return (
    <section className="py-14">
      <div className="section-shell">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">FAQ</p>
        <h1 className="mt-3 text-4xl font-black text-ink md:text-5xl">Frequently Asked Questions</h1>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-black/5">
              <h2 className="text-lg font-black text-ink">{faq.question}</h2>
              <p className="mt-3 text-sm leading-6 text-gray-700">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
