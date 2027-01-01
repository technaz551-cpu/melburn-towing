import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import {
  clampString,
  FIELD_LIMITS,
  isRateLimited,
} from "@/lib/publicApi";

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

function cleanString(value, maxLength = FIELD_LIMITS.medium) {
  return clampString(value, maxLength);
}

export async function POST(request) {
  try {
    if (isRateLimited(request)) {
      return NextResponse.json(
        {
          error:
            "Too many submissions from your connection. Please wait a minute and try again.",
        },
        { status: 429 },
      );
    }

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
      name: cleanString(body.name, FIELD_LIMITS.short),
      phone: cleanString(body.phone, FIELD_LIMITS.short),
      email: cleanString(email, FIELD_LIMITS.email),
      vehicleType: cleanString(body.vehicleType, FIELD_LIMITS.short),
      pickupAddress: cleanString(body.pickupAddress, FIELD_LIMITS.medium),
      pickupSuburb: cleanString(body.pickupSuburb, FIELD_LIMITS.short),
      pickupState: cleanString(body.pickupState, FIELD_LIMITS.short),
      pickupPostcode: cleanString(body.pickupPostcode, 16),
      dropoffAddress: cleanString(body.dropoffAddress, FIELD_LIMITS.medium),
      dropoffSuburb: cleanString(body.dropoffSuburb, FIELD_LIMITS.short),
      dropoffState: cleanString(body.dropoffState, FIELD_LIMITS.short),
      dropoffPostcode: cleanString(body.dropoffPostcode, 16),
      serviceType: cleanString(body.serviceType, FIELD_LIMITS.short),
      preferredDateTime: cleanString(
        body.preferredDateTime,
        FIELD_LIMITS.short,
      ),
      additionalNotes: cleanString(body.additionalNotes, FIELD_LIMITS.long),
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