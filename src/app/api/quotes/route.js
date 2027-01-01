import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import Quote from "@/models/Quote";

const REQUIRED_FIELDS = [
  "fullName",
  "phone",
  "email",
  "vehicle",
  "pickup",
  "dropoff",
  "service",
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

    await Quote.create({
      fullName: cleanString(body.fullName),
      phone: cleanString(body.phone),
      email,
      vehicle: cleanString(body.vehicle),
      pickup: cleanString(body.pickup),
      dropoff: cleanString(body.dropoff),
      service: cleanString(body.service),
      preferredDateTime: cleanString(body.preferredDateTime),
      additionalDetails: cleanString(body.additionalDetails),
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