import mongoose, { Schema, models, model } from "mongoose";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    ar: { type: String, required: true },
  },
  { _id: false }
);

export interface IBeforeAfter {
  _id: mongoose.Types.ObjectId;
  title: { en: string; ar: string };
  treatment: { en: string; ar: string };
  before: string;
  after: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const BeforeAfterSchema = new Schema<IBeforeAfter>(
  {
    title: { type: LocalizedSchema, required: true },
    treatment: { type: LocalizedSchema, required: true },
    before: { type: String, required: true },
    after: { type: String, required: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const BeforeAfter =
  models.BeforeAfter ||
  model<IBeforeAfter>("BeforeAfter", BeforeAfterSchema);
