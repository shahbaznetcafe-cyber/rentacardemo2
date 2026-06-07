"use client";

import { useMemo, useState } from "react";
import { CalendarCheck, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl, validateBooking, type BookingFormValues } from "@/lib/booking";
import { siteConfig } from "@/data/site";
import { cars } from "@/data/cars";

const initialValues: BookingFormValues = {
  name: "",
  phone: "",
  pickupLocation: "",
  dropoffLocation: "",
  pickupDate: "",
  pickupTime: "",
  returnDate: "",
  returnTime: "",
  carType: "",
  rentalType: "With Driver",
  tripType: "City",
  message: ""
};

export function BookingForm({ selectedCar = "", compact = false }: { selectedCar?: string; compact?: boolean }) {
  const [values, setValues] = useState<BookingFormValues>({ ...initialValues, carType: selectedCar });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(values, siteConfig.whatsapp), [values]);

  function updateField(field: keyof BookingFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  async function submitBooking(openWhatsApp: boolean) {
    const validation = validateBooking(values);
    if (!validation.valid) {
      setErrors(validation.errors as Record<string, string>);
      setStatus("error");
      setStatusMessage("Please complete required fields.");
      return;
    }

    setStatus("saving");
    setStatusMessage("Saving booking request...");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, whatsappUrl })
      });
      const result = (await response.json()) as { ok: boolean; message?: string };

      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Booking save failed.");
      }

      setStatus("saved");
      setStatusMessage(result.message || "Booking request saved. We will confirm availability soon.");
      if (openWhatsApp) {
        window.location.href = whatsappUrl;
      }
    } catch (error) {
      setStatus("error");
      setStatusMessage(error instanceof Error ? error.message : "Booking save failed.");
    }
  }

  return (
    <form className={`rounded-lg bg-white p-5 shadow-soft ring-1 ring-black/5 ${compact ? "" : "md:p-7"}`} onSubmit={(event) => event.preventDefault()}>
      <div className="mb-5 flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-md bg-gold text-ink">
          <CalendarCheck size={22} />
        </span>
        <div>
          <h2 className="text-xl font-black text-ink">Quick Booking Request</h2>
          <p className="text-sm text-gray-600">Save request and continue on WhatsApp.</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Full Name" error={errors.name}>
          <input value={values.name} onChange={(e) => updateField("name", e.target.value)} className="input" placeholder="Your name" />
        </Field>
        <Field label="Phone Number" error={errors.phone}>
          <input value={values.phone} onChange={(e) => updateField("phone", e.target.value)} className="input" placeholder="0300 1234567" />
        </Field>
        <Field label="Pickup Location" error={errors.pickupLocation}>
          <input value={values.pickupLocation} onChange={(e) => updateField("pickupLocation", e.target.value)} className="input" placeholder="D Ground Faisalabad" />
        </Field>
        <Field label="Drop-off Location">
          <input value={values.dropoffLocation} onChange={(e) => updateField("dropoffLocation", e.target.value)} className="input" placeholder="Airport / Lahore / city address" />
        </Field>
        <Field label="Pickup Date" error={errors.pickupDate}>
          <input type="date" value={values.pickupDate} onChange={(e) => updateField("pickupDate", e.target.value)} className="input" />
        </Field>
        <Field label="Pickup Time" error={errors.pickupTime}>
          <input type="time" value={values.pickupTime} onChange={(e) => updateField("pickupTime", e.target.value)} className="input" />
        </Field>
        <Field label="Return Date">
          <input type="date" value={values.returnDate} onChange={(e) => updateField("returnDate", e.target.value)} className="input" />
        </Field>
        <Field label="Return Time">
          <input type="time" value={values.returnTime} onChange={(e) => updateField("returnTime", e.target.value)} className="input" />
        </Field>
        <Field label="Car Type" error={errors.carType}>
          <select value={values.carType} onChange={(e) => updateField("carType", e.target.value)} className="input">
            <option value="">Select car</option>
            {cars.map((car) => (
              <option key={car.slug} value={car.name}>{car.name}</option>
            ))}
            <option value="Any Sedan">Any Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Van/Coaster">Van/Coaster</option>
          </select>
        </Field>
        <Field label="Rental Type" error={errors.rentalType}>
          <select value={values.rentalType} onChange={(e) => updateField("rentalType", e.target.value)} className="input">
            <option>With Driver</option>
            <option>Self Drive</option>
          </select>
        </Field>
        <Field label="Trip Type" error={errors.tripType}>
          <select value={values.tripType} onChange={(e) => updateField("tripType", e.target.value)} className="input">
            <option>City</option>
            <option>Out City</option>
            <option>Airport</option>
            <option>Wedding</option>
            <option>Monthly</option>
          </select>
        </Field>
        <Field label="Message">
          <textarea value={values.message} onChange={(e) => updateField("message", e.target.value)} className="input min-h-24 resize-y" placeholder="Extra details, route, driver request..." />
        </Field>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => submitBooking(false)}
          disabled={status === "saving"}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-black text-white disabled:opacity-60"
        >
          <Send size={18} />
          Submit Booking Request
        </button>
        <button
          type="button"
          onClick={() => submitBooking(true)}
          disabled={status === "saving"}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-green-600 px-5 py-3 text-sm font-black text-white disabled:opacity-60"
        >
          <MessageCircle size={18} />
          Continue on WhatsApp
        </button>
      </div>
      {statusMessage ? (
        <p className={`mt-4 rounded-md px-4 py-3 text-sm font-semibold ${status === "saved" ? "bg-green-50 text-green-800" : "bg-red-50 text-red-800"}`}>
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-ink">
      {label}
      {children}
      {error ? <span className="text-xs font-semibold text-red-700">{error}</span> : null}
    </label>
  );
}
