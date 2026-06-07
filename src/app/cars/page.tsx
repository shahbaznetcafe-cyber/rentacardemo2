import type { Metadata } from "next";
import { CarCard } from "@/components/car-card";
import { SectionHeading } from "@/components/section-heading";
import { cars } from "@/data/cars";

export const metadata: Metadata = {
  title: "Cars and Fleet",
  description: "Compare rent a car fleet in Faisalabad with daily prices, seats, transmission, fuel type and booking options."
};

export default function CarsPage() {
  const categories = Array.from(new Set(cars.map((car) => car.category)));

  return (
    <section className="py-14">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Cars/Fleet"
          title="Rent a Car Fleet in Faisalabad"
          copy="Compare economy cars, sedans, luxury cars, SUVs, vans and coasters. Final availability is confirmed manually before booking."
        />
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => (
            <span key={category} className="rounded-md bg-white px-4 py-2 text-sm font-black text-ink ring-1 ring-black/5">
              {category}
            </span>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => <CarCard key={car.slug} car={car} />)}
        </div>
      </div>
    </section>
  );
}
