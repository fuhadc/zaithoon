import mongoose, { Schema, models, model } from "mongoose";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    ar: { type: String, required: true },
  },
  { _id: false }
);

const LooseLocalizedSchema = new Schema(
  { en: { type: String, default: "" }, ar: { type: String, default: "" } },
  { _id: false }
);

const ServiceFactSchema = new Schema(
  { label: LooseLocalizedSchema, value: LooseLocalizedSchema },
  { _id: false }
);

const ServiceSectionSchema = new Schema(
  { heading: LooseLocalizedSchema, body: LooseLocalizedSchema },
  { _id: false }
);

const ServiceFaqSchema = new Schema(
  { question: LooseLocalizedSchema, answer: LooseLocalizedSchema },
  { _id: false }
);

type Loc = { en: string; ar: string };

export interface IService {
  _id: mongoose.Types.ObjectId;
  slug: string;
  name: { en: string; ar: string };
  shortDescription: { en: string; ar: string };
  description: { en: string; ar: string };
  summary?: Loc;
  facts?: { label: Loc; value: Loc }[];
  sections?: { heading: Loc; body: Loc }[];
  faqs?: { question: Loc; answer: Loc }[];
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
    summary: { type: LooseLocalizedSchema, default: undefined },
    facts: { type: [ServiceFactSchema], default: [] },
    sections: { type: [ServiceSectionSchema], default: [] },
    faqs: { type: [ServiceFaqSchema], default: [] },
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
