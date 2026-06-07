export type BookingFormValues = {
  name: string;
  phone: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  carType: string;
  rentalType: string;
  tripType: string;
  message: string;
};

export type BookingValidationResult = {
  valid: boolean;
  errors: Partial<Record<keyof BookingFormValues, string>>;
};

const requiredFields: Array<keyof BookingFormValues> = [
  "name",
  "phone",
  "pickupLocation",
  "pickupDate",
  "pickupTime",
  "carType",
  "rentalType",
  "tripType"
];

const fieldLabels: Record<keyof BookingFormValues, string> = {
  name: "Full name",
  phone: "Phone number",
  pickupLocation: "Pickup location",
  dropoffLocation: "Drop-off location",
  pickupDate: "Pickup date",
  pickupTime: "Pickup time",
  returnDate: "Return date",
  returnTime: "Return time",
  carType: "Car type",
  rentalType: "Rental type",
  tripType: "Trip type",
  message: "Message"
};

export function validateBooking(values: BookingFormValues): BookingValidationResult {
  const errors: BookingValidationResult["errors"] = {};

  for (const field of requiredFields) {
    if (!values[field]?.trim()) {
      errors[field] = `${fieldLabels[field]} is required.`;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function buildWhatsAppMessage(values: BookingFormValues): string {
  const returnDetails = [values.returnDate, values.returnTime].filter(Boolean).join(" ");
  const optionalMessage = values.message.trim() ? `\nMessage: ${values.message.trim()}` : "";

  return [
    "Hello, I want to book a car.",
    "",
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Pickup: ${values.pickupLocation}`,
    `Drop-off: ${values.dropoffLocation || "Not provided"}`,
    `Date: ${values.pickupDate}`,
    `Time: ${values.pickupTime}`,
    `Return: ${returnDetails || "Not provided"}`,
    `Car Type: ${values.carType}`,
    `Rental Type: ${values.rentalType}`,
    `Trip Type: ${values.tripType}${optionalMessage}`,
    "",
    "Please confirm availability and price."
  ].join("\n");
}

export function buildWhatsAppUrl(values: BookingFormValues, phoneNumber: string): string {
  const cleanedPhone = phoneNumber.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanedPhone}?text=${encodeURIComponent(buildWhatsAppMessage(values))}`;
}
