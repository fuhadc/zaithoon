import mongoose, { Schema, models, model } from "mongoose";

export interface IContact {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  message: string;
  status: "new" | "read" | "replied" | "archived";
  createdAt: Date;
  updatedAt: Date;
}

const ContactSchema = new Schema<IContact>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "read", "replied", "archived"],
      default: "new",
    },
  },
  { timestamps: true }
);

export const Contact =
  models.Contact || model<IContact>("Contact", ContactSchema);
