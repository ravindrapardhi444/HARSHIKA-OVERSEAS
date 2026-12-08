import mongoose, { Schema, Document } from "mongoose";

export interface IInquiry extends Document {
  inquiryId: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  destinationPort: string;
  businessType: string;
  riceVariety: string;
  quantityMetricTons: number;
  incoterm: "FOB" | "CIF" | "CFR" | "EXW";
  packagingType: string;
  targetPricePerTonUSD?: number;
  paymentTermPreference?: string;
  specialInstructions?: string;
  status: "New" | "Under Review" | "Quote Sent" | "Negotiation" | "Confirmed" | "Cancelled";
  priority: "Low" | "Medium" | "High";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    inquiryId: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    companyName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    country: { type: String, required: true },
    destinationPort: { type: String, required: true },
    businessType: { type: String, required: true },
    riceVariety: { type: String, required: true },
    quantityMetricTons: { type: Number, required: true },
    incoterm: { type: String, enum: ["FOB", "CIF", "CFR", "EXW"], default: "CIF" },
    packagingType: { type: String, required: true },
    targetPricePerTonUSD: { type: Number },
    paymentTermPreference: { type: String },
    specialInstructions: { type: String },
    status: {
      type: String,
      enum: ["New", "Under Review", "Quote Sent", "Negotiation", "Confirmed", "Cancelled"],
      default: "New",
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    notes: { type: String },
  },
  { timestamps: true }
);

export const Inquiry =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);
