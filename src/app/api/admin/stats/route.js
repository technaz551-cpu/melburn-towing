import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import Quote from "@/models/Quote";
import Booking from "@/models/Booking";
import { requireAdmin, unauthorizedResponse } from "@/lib/apiAuth";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return unauthorizedResponse();
  }

  try {
    await connectMongo();

    const [
      totalQuotes,
      totalBookings,
      newQuotes,
      newBookings,
    ] = await Promise.all([
      Quote.countDocuments(),
      Booking.countDocuments(),
      Quote.countDocuments({ status: "New" }),
      Booking.countDocuments({ status: "New" }),
    ]);

    return NextResponse.json({
      totalQuotes,
      totalBookings,
      newQueries: newQuotes + newBookings,
    });
  } catch {
    return NextResponse.json(
      { error: "Could not load dashboard stats." },
      { status: 500 },
    );
  }
}