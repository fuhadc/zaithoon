import mongoose, { Schema, models, model } from "mongoose";

const LocalizedSchema = new Schema(
  { en: { type: String, required: true }, ar: { type: String, required: true } },
  { _id: false }
);
const LooseLocalizedSchema = new Schema(
  { en: { type: String, default: "" }, ar: { type: String, default: "" } },
  { _id: false }
);
const FactSchema = new Schema({ label: LooseLocalizedSchema, value: LooseLocalizedSchema }, { _id: false });
const SectionSchema = new Schema({ heading: LooseLocalizedSchema, body: LooseLocalizedSchema }, { _id: false });
const FaqSchema = new Schema({ question: LooseLocalizedSchema, answer: LooseLocalizedSchema }, { _id: false });

type Loc = { en: string; ar: string };

export interface ITechnology {
  _id: mongoose.Types.ObjectId;
  slug: string;
  name: Loc;
  shortDescription: Loc;
  description: Loc;
  image: string;
  featured: boolean;
  order: number;
  summary?: Loc;
  facts?: { label: Loc; value: Loc }[];
  sections?: { heading: Loc; body: Loc }[];
  faqs?: { question: Loc; answer: Loc }[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TechnologySchema = new Schema<ITechnology>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: LocalizedSchema, required: true },
    shortDescription: { type: LocalizedSchema, required: true },
    description: { type: LocalizedSchema, required: true },
    image: { type: String, required: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    summary: { type: LooseLocalizedSchema, default: undefined },
    facts: { type: [FactSchema], default: [] },
    sections: { type: [SectionSchema], default: [] },
    faqs: { type: [FaqSchema], default: [] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Technology =
  models.Technology || model<ITechnology>("Technology", TechnologySchema);
