import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import Quote from "@/models/Quote";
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
    const filter = buildNamePhoneSearch("fullName", search);

    await connectMongo();
    const quotes = await Quote.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({
      items: quotes.map(serializeDoc),
    });
  } catch {
    return NextResponse.json(
      { error: "Could not load quotes." },
      { status: 500 },
    );
  }
}