import mongoose, { Schema, Document } from "mongoose";

export interface IBuyer extends Document {
  buyerId: string;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  destinationPort: string;
  businessType: string;
  preferredRiceVarieties: string[];
  totalInquiries: number;
  totalOrders: number;
  totalVolumeMetricTons: number;
  tags: string[];
  status: "Active" | "Lead" | "VIP" | "Blacklisted";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BuyerSchema = new Schema<IBuyer>(
  {
    buyerId: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    companyName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    country: { type: String, required: true },
    destinationPort: { type: String, required: true },
    businessType: { type: String, required: true },
    preferredRiceVarieties: [{ type: String }],
    totalInquiries: { type: Number, default: 1 },
    totalOrders: { type: Number, default: 0 },
    totalVolumeMetricTons: { type: Number, default: 0 },
    tags: [{ type: String }],
    status: {
      type: String,
      enum: ["Active", "Lead", "VIP", "Blacklisted"],
      default: "Lead",
    },
    notes: { type: String },
  },
  { timestamps: true }
);

export const Buyer =
  mongoose.models.Buyer || mongoose.model<IBuyer>("Buyer", BuyerSchema);
