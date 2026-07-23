import mongoose, { Schema, models, model } from "mongoose";

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed"
  | "no_show";

export interface IAppointment {
  _id: mongoose.Types.ObjectId;
  patientName: string;
  email: string;
  phone: string;
  doctorId?: mongoose.Types.ObjectId;
  serviceId?: mongoose.Types.ObjectId;
  date: string;
  time: string;
  notes?: string;
  status: AppointmentStatus;
  source: "website" | "admin" | "whatsapp" | "phone";
  createdAt: Date;
  updatedAt: Date;
}

const AppointmentSchema = new Schema<IAppointment>(
  {
    patientName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    doctorId: { type: Schema.Types.ObjectId, ref: "Doctor" },
    serviceId: { type: Schema.Types.ObjectId, ref: "Service" },
    date: { type: String, required: true },
    time: { type: String, required: true },
    notes: String,
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "completed", "no_show"],
      default: "pending",
    },
    source: {
      type: String,
      enum: ["website", "admin", "whatsapp", "phone"],
      default: "website",
    },
  },
  { timestamps: true }
);

AppointmentSchema.index({ date: 1, status: 1 });
AppointmentSchema.index({ email: 1 });

export const Appointment =
  models.Appointment || model<IAppointment>("Appointment", AppointmentSchema);
