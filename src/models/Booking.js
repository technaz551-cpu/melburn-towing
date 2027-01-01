import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    vehicleType: { type: String, required: true, trim: true },
    pickupAddress: { type: String, required: true, trim: true },
    pickupSuburb: { type: String, required: true, trim: true },
    pickupState: { type: String, required: true, trim: true },
    pickupPostcode: { type: String, required: true, trim: true },
    dropoffAddress: { type: String, required: true, trim: true },
    dropoffSuburb: { type: String, required: true, trim: true },
    dropoffState: { type: String, required: true, trim: true },
    dropoffPostcode: { type: String, required: true, trim: true },
    serviceType: { type: String, required: true, trim: true },
    preferredDateTime: { type: String, trim: true, default: "" },
    additionalNotes: { type: String, trim: true, default: "" },
    status: { type: String, default: "New", trim: true },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Booking ||
  mongoose.model("Booking", bookingSchema);