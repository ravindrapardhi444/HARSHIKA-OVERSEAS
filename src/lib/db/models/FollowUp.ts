import mongoose, { Schema, Document } from "mongoose";

export interface IFollowUp extends Document {
  followUpId: string;
  inquiryId?: string;
  buyerId?: string;
  buyerName: string;
  companyName: string;
  scheduledDate: string;
  reminderType: "Email" | "WhatsApp" | "Call" | "Contract" | "Samples";
  subject: string;
  notes?: string;
  isCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const FollowUpSchema = new Schema<IFollowUp>(
  {
    followUpId: { type: String, required: true, unique: true },
    inquiryId: { type: String },
    buyerId: { type: String },
    buyerName: { type: String, required: true },
    companyName: { type: String, required: true },
    scheduledDate: { type: String, required: true },
    reminderType: {
      type: String,
      enum: ["Email", "WhatsApp", "Call", "Contract", "Samples"],
      default: "WhatsApp",
    },
    subject: { type: String, required: true },
    notes: { type: String },
    isCompleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const FollowUp =
  mongoose.models.FollowUp || mongoose.model<IFollowUp>("FollowUp", FollowUpSchema);
