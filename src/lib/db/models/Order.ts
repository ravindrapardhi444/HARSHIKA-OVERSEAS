import mongoose, { Schema, Document } from "mongoose";

export interface IOrder extends Document {
  orderId: string;
  inquiryId?: string;
  buyerName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  destinationPort: string;
  riceVariety: string;
  quantityMetricTons: number;
  incoterm: "FOB" | "CIF" | "CFR" | "EXW";
  pricePerTonUSD: number;
  totalValueUSD: number;
  packagingType: string;
  containerDetails?: string;
  blNumber?: string;
  shippingLine?: string;
  etd?: string;
  eta?: string;
  paymentStatus: "Pending" | "Advance Paid" | "LC Opened" | "Full Paid";
  orderStatus:
    | "Order Confirmed"
    | "Processing & Milling"
    | "Quality Inspection & Sortex"
    | "Packaging & Bagging"
    | "Port Transport"
    | "Customs Cleared"
    | "Container Loaded"
    | "On Vessel"
    | "Arrived Destination Port"
    | "Delivered";
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    orderId: { type: String, required: true, unique: true },
    inquiryId: { type: String },
    buyerName: { type: String, required: true },
    companyName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    country: { type: String, required: true },
    destinationPort: { type: String, required: true },
    riceVariety: { type: String, required: true },
    quantityMetricTons: { type: Number, required: true },
    incoterm: { type: String, enum: ["FOB", "CIF", "CFR", "EXW"], default: "CIF" },
    pricePerTonUSD: { type: Number, required: true },
    totalValueUSD: { type: Number, required: true },
    packagingType: { type: String, required: true },
    containerDetails: { type: String },
    blNumber: { type: String },
    shippingLine: { type: String },
    etd: { type: String },
    eta: { type: String },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Advance Paid", "LC Opened", "Full Paid"],
      default: "Pending",
    },
    orderStatus: {
      type: String,
      enum: [
        "Order Confirmed",
        "Processing & Milling",
        "Quality Inspection & Sortex",
        "Packaging & Bagging",
        "Port Transport",
        "Customs Cleared",
        "Container Loaded",
        "On Vessel",
        "Arrived Destination Port",
        "Delivered",
      ],
      default: "Order Confirmed",
    },
    notes: { type: String },
  },
  { timestamps: true }
);

export const Order =
  mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);
