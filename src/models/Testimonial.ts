import mongoose, { Schema, models, model } from "mongoose";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    ar: { type: String, required: true },
  },
  { _id: false }
);

export interface ITestimonial {
  _id: mongoose.Types.ObjectId;
  name: string;
  role: { en: string; ar: string };
  quote: { en: string; ar: string };
  rating: number;
  image?: string;
  featured: boolean;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TestimonialSchema = new Schema<ITestimonial>(
  {
    name: { type: String, required: true },
    role: { type: LocalizedSchema, required: true },
    quote: { type: LocalizedSchema, required: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    image: String,
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Testimonial =
  models.Testimonial ||
  model<ITestimonial>("Testimonial", TestimonialSchema);
