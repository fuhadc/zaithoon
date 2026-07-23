import mongoose, { Schema, models, model } from "mongoose";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    ar: { type: String, required: true },
  },
  { _id: false }
);

export type BlogStatus = "draft" | "scheduled" | "published";

export interface IBlog {
  _id: mongoose.Types.ObjectId;
  slug: string;
  title: { en: string; ar: string };
  excerpt: { en: string; ar: string };
  content: { en: string; ar: string };
  coverImage: string;
  author: string;
  category: string;
  tags: string[];
  status: BlogStatus;
  publishedAt?: Date;
  scheduledAt?: Date;
  featured: boolean;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSchema = new Schema<IBlog>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: LocalizedSchema, required: true },
    excerpt: { type: LocalizedSchema, required: true },
    content: { type: LocalizedSchema, required: true },
    coverImage: { type: String, required: true },
    author: { type: String, required: true },
    category: { type: String, default: "General" },
    tags: [String],
    status: {
      type: String,
      enum: ["draft", "scheduled", "published"],
      default: "draft",
    },
    publishedAt: Date,
    scheduledAt: Date,
    featured: { type: Boolean, default: false },
    seoTitle: String,
    seoDescription: String,
  },
  { timestamps: true }
);

export const Blog = models.Blog || model<IBlog>("Blog", BlogSchema);
