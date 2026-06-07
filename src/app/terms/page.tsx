import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Rent a car terms and conditions for Faisalabad bookings."
};

export default function TermsPage() {
  return (
    <section className="py-14">
      <div className="section-shell max-w-4xl">
        <h1 className="text-4xl font-black text-ink">Terms & Conditions</h1>
        <div className="mt-6 grid gap-5 rounded-lg bg-white p-6 text-sm leading-7 text-gray-700 shadow-soft ring-1 ring-black/5">
          <p>All bookings are requests until availability, price, driver, route, documents and deposit are confirmed by the team.</p>
          <p>Fuel, tolls, parking, overtime, waiting and out-city charges may apply depending on the route and rental package.</p>
          <p>Self-drive bookings require valid license, identity verification, security deposit and signed rental terms.</p>
          <p>Vehicle damage, traffic violations, extra mileage and late return charges are the customer responsibility where applicable.</p>
          <p>Prices shown on the website are guide prices and can change based on date, demand, car condition and trip details.</p>
        </div>
      </div>
    </section>
  );
}
