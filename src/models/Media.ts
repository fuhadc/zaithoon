import mongoose, { Schema, models, model } from "mongoose";

export interface IMedia {
  _id: mongoose.Types.ObjectId;
  key: string;
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  folder: string;
  tags: string[];
  alt?: string;
  uploadedBy?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const MediaSchema = new Schema<IMedia>(
  {
    key: { type: String, required: true, unique: true },
    url: { type: String, required: true },
    filename: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    folder: { type: String, default: "uploads" },
    tags: [String],
    alt: String,
    uploadedBy: { type: Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

MediaSchema.index({ folder: 1, createdAt: -1 });
MediaSchema.index({ filename: "text", tags: "text", alt: "text" });

export const Media = models.Media || model<IMedia>("Media", MediaSchema);
