import mongoose, { Schema, models, model } from "mongoose";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    ar: { type: String, required: true },
  },
  { _id: false }
);

export interface IService {
  _id: mongoose.Types.ObjectId;
  slug: string;
  name: { en: string; ar: string };
  shortDescription: { en: string; ar: string };
  description: { en: string; ar: string };
  duration: string;
  price?: number;
  image: string;
  featured: boolean;
  category: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: LocalizedSchema, required: true },
    shortDescription: { type: LocalizedSchema, required: true },
    description: { type: LocalizedSchema, required: true },
    duration: String,
    price: Number,
    image: { type: String, required: true },
    featured: { type: Boolean, default: false },
    category: {
      type: String,
      enum: ["orthodontics", "implants", "cosmetic", "general", "pediatric"],
      default: "general",
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Service =
  models.Service || model<IService>("Service", ServiceSchema);
