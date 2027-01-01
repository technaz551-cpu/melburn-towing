import mongoose from "mongoose";

const quoteSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    vehicle: { type: String, required: true, trim: true, maxlength: 280 },
    pickup: { type: String, required: true, trim: true, maxlength: 280 },
    dropoff: { type: String, required: true, trim: true, maxlength: 280 },
    service: { type: String, required: true, trim: true, maxlength: 120 },
    preferredDateTime: { type: String, trim: true, default: "", maxlength: 120 },
    additionalDetails: { type: String, trim: true, default: "", maxlength: 2000 },
    status: { type: String, default: "New", trim: true },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Quote || mongoose.model("Quote", quoteSchema);