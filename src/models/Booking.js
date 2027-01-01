import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    vehicleType: { type: String, required: true, trim: true, maxlength: 120 },
    pickupAddress: { type: String, required: true, trim: true, maxlength: 280 },
    pickupSuburb: { type: String, required: true, trim: true, maxlength: 120 },
    pickupState: { type: String, required: true, trim: true, maxlength: 120 },
    pickupPostcode: { type: String, required: true, trim: true, maxlength: 16 },
    dropoffAddress: { type: String, required: true, trim: true, maxlength: 280 },
    dropoffSuburb: { type: String, required: true, trim: true, maxlength: 120 },
    dropoffState: { type: String, required: true, trim: true, maxlength: 120 },
    dropoffPostcode: { type: String, required: true, trim: true, maxlength: 16 },
    serviceType: { type: String, required: true, trim: true, maxlength: 120 },
    preferredDateTime: { type: String, trim: true, default: "", maxlength: 120 },
    additionalNotes: { type: String, trim: true, default: "", maxlength: 2000 },
    status: { type: String, default: "New", trim: true },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Booking ||
  mongoose.model("Booking", bookingSchema);