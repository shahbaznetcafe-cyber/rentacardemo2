import Image from "next/image";
import Link from "next/link";
import { Fuel, Gauge, MessageCircle, Snowflake, Users } from "lucide-react";
import type { Car } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/booking";
import { siteConfig } from "@/data/site";

export function CarCard({ car }: { car: Car }) {
  const whatsappUrl = buildWhatsAppUrl(
    {
      name: "",
      phone: "",
      pickupLocation: "Faisalabad",
      dropoffLocation: "",
      pickupDate: "",
      pickupTime: "",
      returnDate: "",
      returnTime: "",
      carType: car.name,
      rentalType: car.withDriver ? "With Driver" : "Self Drive",
      tripType: "City",
      message: `Please confirm availability and price for ${car.name}.`
    },
    siteConfig.whatsapp
  );

  return (
    <article className="overflow-hidden rounded-lg bg-white shadow-soft ring-1 ring-black/5">
      <div className="relative aspect-[16/10]">
        <Image src={car.image} alt={`${car.name} rent in Faisalabad`} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
        <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1 text-xs font-black text-ink shadow">
          {car.availability}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase text-gold">{car.category}</p>
            <h3 className="mt-1 text-xl font-black text-ink">{car.name}</h3>
            <p className="text-sm text-gray-600">{car.year} model</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Daily rent</p>
            <p className="text-lg font-black text-ink">Rs {car.dailyPrice.toLocaleString()}</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-700">
          <span className="flex items-center gap-2"><Users size={16} /> {car.seats} seats</span>
          <span className="flex items-center gap-2"><Gauge size={16} /> {car.transmission}</span>
          <span className="flex items-center gap-2"><Fuel size={16} /> {car.fuelType}</span>
          <span className="flex items-center gap-2"><Snowflake size={16} /> AC</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-2">
          <Link href={`/cars/${car.slug}`} className="rounded-md bg-ink px-3 py-3 text-center text-sm font-bold text-white">
            Details
          </Link>
          <Link href={`/booking?car=${encodeURIComponent(car.name)}`} className="rounded-md bg-gold px-3 py-3 text-center text-sm font-bold text-ink">
            Book
          </Link>
          <a href={whatsappUrl} className="flex items-center justify-center rounded-md bg-green-600 px-3 py-3 text-white" aria-label={`WhatsApp booking for ${car.name}`}>
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}
