import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import { requireAdmin, unauthorizedResponse } from "@/lib/apiAuth";
import { buildNamePhoneSearch, serializeDoc } from "@/lib/adminApi";

export async function GET(request) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return unauthorizedResponse();
  }

  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";
    const filter = buildNamePhoneSearch("name", search);

    await connectMongo();
    const bookings = await Booking.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      items: bookings.map(serializeDoc),
    });
  } catch {
    return NextResponse.json(
      { error: "Could not load bookings." },
      { status: 500 },
    );
  }
}