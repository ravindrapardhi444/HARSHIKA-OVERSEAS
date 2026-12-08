import mongoose, { Schema, Document } from "mongoose";

export interface ISettings extends Document {
  key: string;
  brandName: string;
  legalCompanyName: string;
  email: string;
  phone: string;
  whatsapp: string;
  officeAddress: string;
  gstin?: string;
  iec?: string;
  pan?: string;
  fssai?: string;
  apeda?: string;
  udyam?: string;
  updatedAt: Date;
}

const SettingsSchema = new Schema<ISettings>(
  {
    key: { type: String, default: "company_settings", unique: true },
    brandName: { type: String, default: "Harshika Overseas" },
    legalCompanyName: { type: String, default: "Harshika Overseas Proprietorship" },
    email: { type: String, default: "harshikaoversas02@gmail.com" },
    phone: { type: String, default: "+91 7972548961" },
    whatsapp: { type: String, default: "+91 7972548961" },
    officeAddress: {
      type: String,
      default:
        "Plot No. 30 A, 2nd Floor, Jai Durga Colony, Bhoge Layout, Bhamti, Nagpur, Maharashtra, Pin - 440022, India",
    },
    gstin: { type: String, default: "" },
    iec: { type: String, default: "" },
    pan: { type: String, default: "" },
    fssai: { type: String, default: "" },
    apeda: { type: String, default: "" },
    udyam: { type: String, default: "UDYAM-MH-20-0353501" },
  },
  { timestamps: true }
);

export const Settings =
  mongoose.models.Settings || mongoose.model<ISettings>("Settings", SettingsSchema);
