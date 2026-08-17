import mongoose, { Schema, models, model } from "mongoose";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    ar: { type: String, required: true },
  },
  { _id: false }
);

export interface ISiteSettings {
  _id: mongoose.Types.ObjectId;
  key: string;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  address: { en: string; ar: string };
  city: { en: string; ar: string };
  hours: { en: string; ar: string };
  mapEmbedUrl: string;
  social: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  tagline: { en: string; ar: string };
  stats: {
    patients: string;
    years: string;
    specialists: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const SiteSettingsSchema = new Schema<ISiteSettings>(
  {
    key: { type: String, required: true, unique: true, default: "default" },
    phone: { type: String, required: true },
    phoneDisplay: { type: String, required: true },
    whatsapp: { type: String, required: true },
    email: { type: String, required: true },
    address: { type: LocalizedSchema, required: true },
    city: { type: LocalizedSchema, required: true },
    hours: { type: LocalizedSchema, required: true },
    mapEmbedUrl: { type: String, required: true },
    social: {
      instagram: { type: String, default: "" },
      facebook: { type: String, default: "" },
      youtube: { type: String, default: "" },
    },
    tagline: { type: LocalizedSchema, required: true },
    stats: {
      patients: { type: String, default: "12,000+" },
      years: { type: String, default: "18+" },
      specialists: { type: String, default: "8" },
    },
  },
  { timestamps: true }
);

export const SiteSettings =
  models.SiteSettings ||
  model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
