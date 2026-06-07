import { NextResponse } from "next/server";
import { buildWhatsAppUrl, validateBooking, type BookingFormValues } from "@/lib/booking";
import { getSupabaseAdminClient } from "@/lib/supabase";
import { siteConfig } from "@/data/site";

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<BookingFormValues> & { whatsappUrl?: string };
  const values: BookingFormValues = {
    name: body.name || "",
    phone: body.phone || "",
    pickupLocation: body.pickupLocation || "",
    dropoffLocation: body.dropoffLocation || "",
    pickupDate: body.pickupDate || "",
    pickupTime: body.pickupTime || "",
    returnDate: body.returnDate || "",
    returnTime: body.returnTime || "",
    carType: body.carType || "",
    rentalType: body.rentalType || "",
    tripType: body.tripType || "",
    message: body.message || ""
  };

  const validation = validateBooking(values);
  if (!validation.valid) {
    return NextResponse.json({ ok: false, message: "Please complete required fields.", errors: validation.errors }, { status: 400 });
  }

  const whatsappUrl = body.whatsappUrl || buildWhatsAppUrl(values, siteConfig.whatsapp);
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    return NextResponse.json({
      ok: true,
      message: "Booking request validated. Add Supabase environment variables to save requests in database.",
      whatsappUrl
    });
  }

  const { error } = await supabase.from("bookings").insert({
    name: values.name,
    phone: values.phone,
    pickup_location: values.pickupLocation,
    dropoff_location: values.dropoffLocation,
    pickup_date: values.pickupDate,
    pickup_time: values.pickupTime,
    return_date: values.returnDate || null,
    return_time: values.returnTime || null,
    car_type: values.carType,
    rental_type: values.rentalType,
    trip_type: values.tripType,
    message: values.message,
    whatsapp_url: whatsappUrl,
    status: "New"
  });

  if (error) {
    return NextResponse.json({ ok: false, message: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, message: "Booking request saved. Continue on WhatsApp for fast confirmation.", whatsappUrl });
}
