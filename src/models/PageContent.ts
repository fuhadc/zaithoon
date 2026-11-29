import mongoose, { Schema, models, model } from "mongoose";

export const PAGE_KEYS = [
  "home",
  "about",
  "services",
  "technology",
  "doctors",
  "gallery",
  "faq",
  "blog",
  "contact",
  "book",
  "footer",
  "cta",
  "meta",
] as const;

export type PageKey = (typeof PAGE_KEYS)[number];

export interface IPageContent {
  _id: mongoose.Types.ObjectId;
  page: PageKey;
  fields: Record<string, { en: string; ar: string }>;
  createdAt: Date;
  updatedAt: Date;
}

const PageContentSchema = new Schema<IPageContent>(
  {
    page: {
      type: String,
      required: true,
      unique: true,
      enum: PAGE_KEYS,
    },
    fields: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  { timestamps: true }
);

export const PageContent =
  models.PageContent ||
  model<IPageContent>("PageContent", PageContentSchema);
