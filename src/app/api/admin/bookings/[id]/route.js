import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectMongo } from "@/lib/mongodb";
import Booking from "@/models/Booking";
import {
  isValidAdminStatus,
  requireAdmin,
  unauthorizedResponse,
} from "@/lib/apiAuth";
import { serializeDoc } from "@/lib/adminApi";

function invalidIdResponse() {
  return NextResponse.json({ error: "Invalid booking id." }, { status: 400 });
}

export async function GET(_request, { params }) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return unauthorizedResponse();
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return invalidIdResponse();
  }

  try {
    await connectMongo();
    const booking = await Booking.findById(id).lean();
    if (!booking) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }
    return NextResponse.json({ item: serializeDoc(booking) });
  } catch {
    return NextResponse.json(
      { error: "Could not load booking." },
      { status: 500 },
    );
  }
}

export async function PATCH(request, { params }) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return unauthorizedResponse();
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return invalidIdResponse();
  }

  try {
    const body = await request.json();
    const status =
      typeof body.status === "string" ? body.status.trim() : "";

    if (!isValidAdminStatus(status)) {
      return NextResponse.json(
        { error: "Invalid status." },
        { status: 400 },
      );
    }

    await connectMongo();
    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    ).lean();

    if (!booking) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }

    return NextResponse.json({ item: serializeDoc(booking) });
  } catch {
    return NextResponse.json(
      { error: "Could not update booking." },
      { status: 500 },
    );
  }
}

export async function DELETE(_request, { params }) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return unauthorizedResponse();
  }

  const { id } = await params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return invalidIdResponse();
  }

  try {
    await connectMongo();
    const deleted = await Booking.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Booking not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Could not delete booking." },
      { status: 500 },
    );
  }
}