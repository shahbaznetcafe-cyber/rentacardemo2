import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/booking-form";
import { AppButton } from "@/components/buttons";
import { services, getServiceBySlug } from "@/data/services";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.intro} Starting from Rs ${service.startingPrice.toLocaleString()} in Faisalabad.`
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  return (
    <section className="py-14">
      <div className="section-shell">
        <div className="rounded-lg bg-ink p-8 text-white md:p-12">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-gold">Service</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-black md:text-5xl">{service.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/75">{service.intro}</p>
          <p className="mt-5 text-2xl font-black text-gold">Starting from Rs {service.startingPrice.toLocaleString()}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <AppButton href="/booking">Book Now</AppButton>
            <AppButton href="/cars" variant="light">View Cars</AppButton>
          </div>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <h2 className="text-2xl font-black text-ink">Best For</h2>
            <div className="mt-4 grid gap-3">
              {service.useCases.map((useCase) => (
                <div key={useCase} className="rounded-md bg-white px-4 py-3 font-bold text-ink shadow-sm ring-1 ring-black/5">
                  {useCase}
                </div>
              ))}
            </div>
            <h2 className="mt-8 text-2xl font-black text-ink">FAQ</h2>
            <div className="mt-4 grid gap-4">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="rounded-lg bg-white p-5 shadow-sm ring-1 ring-black/5">
                  <h3 className="font-black text-ink">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-700">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
