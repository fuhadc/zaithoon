import mongoose, { Schema, models, model } from "mongoose";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    ar: { type: String, required: true },
  },
  { _id: false }
);

export interface IFaq {
  _id: mongoose.Types.ObjectId;
  question: { en: string; ar: string };
  answer: { en: string; ar: string };
  category: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const FaqSchema = new Schema<IFaq>(
  {
    question: { type: LocalizedSchema, required: true },
    answer: { type: LocalizedSchema, required: true },
    category: { type: String, default: "general" },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Faq = models.Faq || model<IFaq>("Faq", FaqSchema);
