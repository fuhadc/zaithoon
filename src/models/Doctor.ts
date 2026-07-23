import mongoose, { Schema, models, model } from "mongoose";

const LocalizedSchema = new Schema(
  {
    en: { type: String, required: true },
    ar: { type: String, required: true },
  },
  { _id: false }
);

export interface IDoctor {
  _id: mongoose.Types.ObjectId;
  slug: string;
  name: { en: string; ar: string };
  title: { en: string; ar: string };
  specialty: { en: string; ar: string };
  bio: { en: string; ar: string };
  qualifications: string[];
  experienceYears: number;
  languages: string[];
  image: string;
  featured: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const DoctorSchema = new Schema<IDoctor>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: LocalizedSchema, required: true },
    title: { type: LocalizedSchema, required: true },
    specialty: { type: LocalizedSchema, required: true },
    bio: { type: LocalizedSchema, required: true },
    qualifications: [String],
    experienceYears: { type: Number, default: 0 },
    languages: [String],
    image: { type: String, required: true },
    featured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Doctor = models.Doctor || model<IDoctor>("Doctor", DoctorSchema);
