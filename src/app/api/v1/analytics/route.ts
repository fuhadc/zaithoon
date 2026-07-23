import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/mongoose";
import { Appointment } from "@/models/Appointment";
import { Blog } from "@/models/Blog";
import { Contact } from "@/models/Contact";
import { Doctor } from "@/models/Doctor";
import { Media } from "@/models/Media";
import { Service } from "@/models/Service";
import { User } from "@/models/User";
import { jsonOk } from "@/lib/api/response";
import { isResponse, requireAuth } from "@/lib/auth/api-guard";

export async function GET(req: NextRequest) {
  const auth = await requireAuth(req, "appointments:read");
  if (isResponse(auth)) return auth;

  await connectDB();

  const [
    appointmentsTotal,
    appointmentsPending,
    appointmentsConfirmed,
    doctors,
    services,
    blogsPublished,
    blogsDraft,
    contactsNew,
    media,
    users,
    recentAppointments,
  ] = await Promise.all([
    Appointment.countDocuments(),
    Appointment.countDocuments({ status: "pending" }),
    Appointment.countDocuments({ status: "confirmed" }),
    Doctor.countDocuments({ isActive: true }),
    Service.countDocuments({ isActive: true }),
    Blog.countDocuments({ status: "published" }),
    Blog.countDocuments({ status: "draft" }),
    Contact.countDocuments({ status: "new" }),
    Media.countDocuments(),
    User.countDocuments({ isActive: true }),
    Appointment.find().sort("-createdAt").limit(8).lean(),
  ]);

  return jsonOk({
    totals: {
      appointmentsTotal,
      appointmentsPending,
      appointmentsConfirmed,
      doctors,
      services,
      blogsPublished,
      blogsDraft,
      contactsNew,
      media,
      users,
    },
    recentAppointments,
  });
}
