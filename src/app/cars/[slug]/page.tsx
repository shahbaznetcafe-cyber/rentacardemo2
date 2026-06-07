import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BookingForm } from "@/components/booking-form";
import { AppButton } from "@/components/buttons";
import { CarCard } from "@/components/car-card";
import { cars, getCarBySlug } from "@/data/cars";

export function generateStaticParams() {
  return cars.map((car) => ({ slug: car.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const car = getCarBySlug(params.slug);
  if (!car) return {};
  return {
    title: `${car.name} Rent in Faisalabad`,
    description: `${car.name} rent in Faisalabad from Rs ${car.dailyPrice.toLocaleString()} per day with booking form and WhatsApp confirmation.`
  };
}

export default function CarDetailPage({ params }: { params: { slug: string } }) {
  const car = getCarBySlug(params.slug);
  if (!car) notFound();

  const relatedCars = cars.filter((item) => item.slug !== car.slug && item.category === car.category).slice(0, 3);

  return (
    <section className="py-14">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-white shadow-soft">
              <Image src={car.image} alt={`${car.name} rent in Faisalabad`} fill className="object-cover" sizes="(min-width: 1024px) 58vw, 100vw" priority />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              {car.gallery.map((image) => (
                <div key={image} className="relative aspect-[16/10] overflow-hidden rounded-lg">
                  <Image src={image} alt={`${car.name} gallery`} fill className="object-cover" sizes="50vw" />
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg bg-white p-6 shadow-soft ring-1 ring-black/5">
            <p className="text-sm font-black uppercase text-gold">{car.category}</p>
            <h1 className="mt-2 text-4xl font-black text-ink">{car.name}</h1>
            <p className="mt-3 text-gray-600">{car.description}</p>
            <div className="mt-6 rounded-lg bg-road p-5">
              <p className="text-sm text-gray-600">Daily rent</p>
              <p className="text-3xl font-black text-ink">Rs {car.dailyPrice.toLocaleString()}</p>
              <p className="mt-2 text-sm text-gray-600">Availability: {car.availability}</p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[
                ["Brand", car.brand],
                ["Model", car.model],
                ["Year", car.year],
                ["Seats", car.seats],
                ["Transmission", car.transmission],
                ["Fuel", car.fuelType],
                ["AC", car.ac ? "Yes" : "No"],
                ["Self Drive", car.selfDrive ? "Available" : "Not available"],
                ["Security Deposit", car.securityDeposit ? `Rs ${car.securityDeposit.toLocaleString()}` : "Route based"],
                ["Mileage Limit", car.mileageLimit]
              ].map(([label, value]) => (
                <div key={label} className="rounded-md bg-road px-3 py-2">
                  <p className="text-xs font-bold uppercase text-gray-500">{label}</p>
                  <p className="font-black text-ink">{value}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <AppButton href={`/booking?car=${encodeURIComponent(car.name)}`}>Book This Car</AppButton>
              <AppButton href="/cars" variant="light">View Fleet</AppButton>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-lg bg-white p-6 shadow-soft ring-1 ring-black/5">
            <h2 className="text-2xl font-black text-ink">Terms</h2>
            <ul className="mt-4 grid gap-3 text-sm leading-6 text-gray-700">
              {car.terms.map((term) => <li key={term}>- {term}</li>)}
            </ul>
          </div>
          <BookingForm selectedCar={car.name} />
        </div>

        {relatedCars.length ? (
          <div className="mt-14">
            <h2 className="text-3xl font-black text-ink">Related Cars</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedCars.map((item) => <CarCard key={item.slug} car={item} />)}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
