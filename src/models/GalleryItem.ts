import mongoose, { Schema, models, model } from "mongoose";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    ar: { type: String, required: true },
  },
  { _id: false }
);

export interface IGalleryItem {
  _id: mongoose.Types.ObjectId;
  src: string;
  alt: { en: string; ar: string };
  category: "clinic" | "smile" | "tech" | "team";
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GalleryItemSchema = new Schema<IGalleryItem>(
  {
    src: { type: String, required: true },
    alt: { type: LocalizedSchema, required: true },
    category: {
      type: String,
      enum: ["clinic", "smile", "tech", "team"],
      default: "clinic",
    },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const GalleryItem =
  models.GalleryItem ||
  model<IGalleryItem>("GalleryItem", GalleryItemSchema);
