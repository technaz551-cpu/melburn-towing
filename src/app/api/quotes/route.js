import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import Quote from "@/models/Quote";
import {
  clampString,
  FIELD_LIMITS,
  isRateLimited,
} from "@/lib/publicApi";

const REQUIRED_FIELDS = [
  "fullName",
  "phone",
  "email",
  "vehicle",
  "pickup",
  "dropoff",
  "service",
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

    await Quote.create({
      fullName: cleanString(body.fullName, FIELD_LIMITS.short),
      phone: cleanString(body.phone, FIELD_LIMITS.short),
      email: cleanString(email, FIELD_LIMITS.email),
      vehicle: cleanString(body.vehicle, FIELD_LIMITS.medium),
      pickup: cleanString(body.pickup, FIELD_LIMITS.medium),
      dropoff: cleanString(body.dropoff, FIELD_LIMITS.medium),
      service: cleanString(body.service, FIELD_LIMITS.short),
      preferredDateTime: cleanString(
        body.preferredDateTime,
        FIELD_LIMITS.short,
      ),
      additionalDetails: cleanString(
        body.additionalDetails,
        FIELD_LIMITS.long,
      ),
      status: "New",
    });

    return NextResponse.json(
      {
        message:
          "Thank you. Your quote request has been received and our team will contact you about the next steps.",
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "We could not submit your quote request right now. Please try again shortly.",
      },
      { status: 500 },
    );
  }
}