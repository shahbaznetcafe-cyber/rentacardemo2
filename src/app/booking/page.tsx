import type { Metadata } from "next";
import { BookingForm } from "@/components/booking-form";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Booking",
  description: "Submit a rent a car booking request in Faisalabad and continue with WhatsApp confirmation."
};

export default function BookingPage({ searchParams }: { searchParams: { car?: string } }) {
  return (
    <section className="py-14">
      <div className="section-shell grid gap-8 lg:grid-cols-[.75fr_1.25fr]">
        <SectionHeading
          eyebrow="Booking"
          title="Send Booking Request"
          copy="Submit your trip details. The request will be saved and you can continue the same booking on WhatsApp for fast confirmation."
        />
        <BookingForm selectedCar={searchParams.car || ""} />
      </div>
    </section>
  );
}
