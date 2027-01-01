import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import Booking from "@/models/Booking";

const REQUIRED_FIELDS = [
  "name",
  "phone",
  "email",
  "vehicleType",
  "pickupAddress",
  "pickupSuburb",
  "pickupState",
  "pickupPostcode",
  "dropoffAddress",
  "dropoffSuburb",
  "dropoffState",
  "dropoffPostcode",
  "serviceType",
];

function cleanString(value) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request) {
  try {
    const body = await request.json();
    const missing = REQUIRED_FIELDS.filter(
      (field) => !cleanString(body[field]),
    );

    if (missing.length > 0) {
      return NextResponse.json(
        {
          error: "Please complete all required fields before submitting.",
          fields: missing,
        },
        { status: 400 },
      );
    }

    const email = cleanString(body.email);
    if (!email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    await connectMongo();

    await Booking.create({
      name: cleanString(body.name),
      phone: cleanString(body.phone),
      email,
      vehicleType: cleanString(body.vehicleType),
      pickupAddress: cleanString(body.pickupAddress),
      pickupSuburb: cleanString(body.pickupSuburb),
      pickupState: cleanString(body.pickupState),
      pickupPostcode: cleanString(body.pickupPostcode),
      dropoffAddress: cleanString(body.dropoffAddress),
      dropoffSuburb: cleanString(body.dropoffSuburb),
      dropoffState: cleanString(body.dropoffState),
      dropoffPostcode: cleanString(body.dropoffPostcode),
      serviceType: cleanString(body.serviceType),
      preferredDateTime: cleanString(body.preferredDateTime),
      additionalNotes: cleanString(body.additionalNotes),
      status: "New",
    });

    return NextResponse.json(
      {
        message:
          "Thank you. Your booking request has been received. Our team will contact you to confirm availability.",
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "We could not submit your booking request right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}