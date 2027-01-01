import mongoose from "mongoose";

const quoteSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    vehicle: { type: String, required: true, trim: true },
    pickup: { type: String, required: true, trim: true },
    dropoff: { type: String, required: true, trim: true },
    service: { type: String, required: true, trim: true },
    preferredDateTime: { type: String, trim: true, default: "" },
    additionalDetails: { type: String, trim: true, default: "" },
    status: { type: String, default: "New", trim: true },
  },
  {
    timestamps: true,
  },
);

export default mongoose.models.Quote || mongoose.model("Quote", quoteSchema);