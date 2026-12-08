import mongoose, { Schema, Document } from "mongoose";

export interface ICounter extends Document {
  year: number;
  sequence: number;
}

const CounterSchema = new Schema<ICounter>(
  {
    year: { type: Number, required: true, unique: true },
    sequence: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

export const Counter =
  mongoose.models.Counter || mongoose.model<ICounter>("Counter", CounterSchema);
