import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Faisalabad Rent A Car booking requests."
};

export default function PrivacyPage() {
  return (
    <section className="py-14">
      <div className="section-shell max-w-4xl">
        <h1 className="text-4xl font-black text-ink">Privacy Policy</h1>
        <div className="mt-6 grid gap-5 rounded-lg bg-white p-6 text-sm leading-7 text-gray-700 shadow-soft ring-1 ring-black/5">
          <p>We collect booking details such as name, phone number, pickup/drop-off location, trip timing, car type and message only to process rental requests.</p>
          <p>Booking data may be stored in Supabase and used by the business team to contact customers by phone or WhatsApp.</p>
          <p>CNIC, license or sensitive document images are not collected by this website version.</p>
          <p>We do not sell customer information. Data access should be limited to authorized business staff.</p>
          <p>Customers can request correction or deletion of booking information by contacting the business phone number.</p>
        </div>
      </div>
    </section>
  );
}
