import mongoose, { Schema, models, model } from "mongoose";
import type { Role } from "@/lib/auth/rbac";

export interface IUser {
  _id: mongoose.Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  doctorProfileId?: mongoose.Types.ObjectId;
  isActive: boolean;
  refreshTokenHash?: string;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ["admin", "doctor", "editor", "receptionist"],
      default: "receptionist",
    },
    doctorProfileId: { type: Schema.Types.ObjectId, ref: "Doctor" },
    isActive: { type: Boolean, default: true },
    refreshTokenHash: String,
    lastLoginAt: Date,
  },
  { timestamps: true }
);

export const User = models.User || model<IUser>("User", UserSchema);
