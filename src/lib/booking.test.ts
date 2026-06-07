import { describe, expect, it } from "vitest";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  validateBooking,
  type BookingFormValues
} from "./booking";

const validBooking: BookingFormValues = {
  name: "Ali Raza",
  phone: "03001234567",
  pickupLocation: "D Ground Faisalabad",
  dropoffLocation: "Faisalabad Airport",
  pickupDate: "2026-07-01",
  pickupTime: "09:30",
  returnDate: "2026-07-02",
  returnTime: "18:00",
  carType: "Toyota Corolla",
  rentalType: "With Driver",
  tripType: "Airport",
  message: "Need clean car with driver."
};

describe("booking helpers", () => {
  it("builds a complete WhatsApp booking message", () => {
    const message = buildWhatsAppMessage(validBooking);

    expect(message).toContain("Hello, I want to book a car.");
    expect(message).toContain("Name: Ali Raza");
    expect(message).toContain("Phone: 03001234567");
    expect(message).toContain("Pickup: D Ground Faisalabad");
    expect(message).toContain("Drop-off: Faisalabad Airport");
    expect(message).toContain("Date: 2026-07-01");
    expect(message).toContain("Time: 09:30");
    expect(message).toContain("Return: 2026-07-02 18:00");
    expect(message).toContain("Car Type: Toyota Corolla");
    expect(message).toContain("Rental Type: With Driver");
    expect(message).toContain("Trip Type: Airport");
    expect(message).toContain("Message: Need clean car with driver.");
    expect(message).toContain("Please confirm availability and price.");
  });

  it("creates an encoded WhatsApp URL", () => {
    const url = buildWhatsAppUrl(validBooking, "923001234567");

    expect(url).toMatch(/^https:\/\/wa\.me\/923001234567\?text=/);
    expect(decodeURIComponent(url)).toContain("Name: Ali Raza");
  });

  it("rejects missing required booking fields", () => {
    const result = validateBooking({
      ...validBooking,
      name: "",
      pickupLocation: "",
      rentalType: ""
    });

    expect(result.valid).toBe(false);
    expect(result.errors.name).toBe("Full name is required.");
    expect(result.errors.pickupLocation).toBe("Pickup location is required.");
    expect(result.errors.rentalType).toBe("Rental type is required.");
  });
});
