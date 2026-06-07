import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Rent a Car Services",
  description: "Rent a car with driver, self-drive, airport pickup, wedding cars, monthly rental, out-city drops and vans in Faisalabad."
};

export default function ServicesPage() {
  return (
    <section className="py-14">
      <div className="section-shell">
        <SectionHeading eyebrow="Services" title="Rent a Car Services in Faisalabad" copy="Choose the rental service that fits your trip, then send a booking request for confirmation." />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
        </div>
      </div>
    </section>
  );
}
