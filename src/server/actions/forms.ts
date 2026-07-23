"use server";

import {
  appointmentSchema,
  contactSchema,
  type AppointmentInput,
  type ContactInput,
} from "@/schemas/forms";
import mongoose from "mongoose";
import { tryConnectDB } from "@/lib/db/mongoose";
import { Appointment } from "@/models/Appointment";
import { Contact } from "@/models/Contact";

export type ActionResult =
  | { success: true; message: string }
  | { success: false; message: string; errors?: Record<string, string[]> };

export async function bookAppointment(
  raw: AppointmentInput
): Promise<ActionResult> {
  const parsed = appointmentSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please check the form fields.",
      errors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const db = await tryConnectDB();
  if (db) {
    const doctorId =
      parsed.data.doctorId && mongoose.isValidObjectId(parsed.data.doctorId)
        ? parsed.data.doctorId
        : undefined;
    const serviceId =
      parsed.data.serviceId && mongoose.isValidObjectId(parsed.data.serviceId)
        ? parsed.data.serviceId
        : undefined;

    await Appointment.create({
      patientName: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone,
      doctorId,
      serviceId,
      date: parsed.data.date,
      time: parsed.data.time,
      notes: parsed.data.notes,
      status: "pending",
      source: "website",
    });
  } else {
    console.info("[appointment:fallback]", parsed.data);
  }

  return {
    success: true,
    message: "Appointment request received.",
  };
}

export async function sendContactMessage(
  raw: ContactInput
): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please check the form fields.",
      errors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const db = await tryConnectDB();
  if (db) {
    await Contact.create(parsed.data);
  } else {
    console.info("[contact:fallback]", parsed.data);
  }

  return {
    success: true,
    message: "Message received.",
  };
}
