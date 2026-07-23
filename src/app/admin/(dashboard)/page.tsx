import { connectDB } from "@/lib/db/mongoose";
import { Appointment } from "@/models/Appointment";
import { Blog } from "@/models/Blog";
import { Contact } from "@/models/Contact";
import { Doctor } from "@/models/Doctor";
import { Media } from "@/models/Media";
import { Service } from "@/models/Service";
import Link from "next/link";

async function getStats() {
  await connectDB();
  const [
    appointmentsTotal,
    appointmentsPending,
    doctors,
    services,
    blogsPublished,
    contactsNew,
    media,
    recent,
  ] = await Promise.all([
    Appointment.countDocuments(),
    Appointment.countDocuments({ status: "pending" }),
    Doctor.countDocuments({ isActive: true }),
    Service.countDocuments({ isActive: true }),
    Blog.countDocuments({ status: "published" }),
    Contact.countDocuments({ status: "new" }),
    Media.countDocuments(),
    Appointment.find().sort("-createdAt").limit(6).lean(),
  ]);

  return {
    cards: [
      { label: "Appointments", value: appointmentsTotal, href: "/admin/appointments" },
      { label: "Pending", value: appointmentsPending, href: "/admin/appointments" },
      { label: "Doctors", value: doctors, href: "/admin/doctors" },
      { label: "Services", value: services, href: "/admin/services" },
      { label: "Published posts", value: blogsPublished, href: "/admin/blogs" },
      { label: "New messages", value: contactsNew, href: "/admin" },
      { label: "Media files", value: media, href: "/admin/media" },
    ],
    recent,
  };
}

export default async function AdminDashboardPage() {
  let stats;
  try {
    stats = await getStats();
  } catch {
    return (
      <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 text-amber-100">
        <h1 className="font-display text-2xl">Database offline</h1>
        <p className="mt-2 text-sm opacity-80">
          Ensure <code className="text-[#c4a574]">MONGODB_URI</code> is set, then{" "}
          <code className="text-[#c4a574]">npm run seed</code>.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-3xl">Dashboard</h1>
      <p className="mt-2 text-white/50">Clinic operations at a glance.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-2xl border border-white/10 bg-[#221a14] p-5 transition hover:border-[#c4a574]/40"
          >
            <p className="text-xs tracking-widest text-white/40 uppercase">
              {card.label}
            </p>
            <p className="mt-3 font-display text-3xl text-[#c4a574]">
              {card.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-white/10 bg-[#221a14]">
        <div className="border-b border-white/10 px-6 py-4">
          <h2 className="font-display text-xl">Recent appointments</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-white/40">
              <tr>
                <th className="px-6 py-3 font-medium">Patient</th>
                <th className="px-6 py-3 font-medium">Date</th>
                <th className="px-6 py-3 font-medium">Time</th>
                <th className="px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {stats.recent.map((row) => (
                <tr key={String(row._id)} className="border-t border-white/5">
                  <td className="px-6 py-3">{row.patientName}</td>
                  <td className="px-6 py-3 text-white/60">{row.date}</td>
                  <td className="px-6 py-3 text-white/60">{row.time}</td>
                  <td className="px-6 py-3">
                    <span className="rounded-full bg-white/5 px-2 py-1 text-xs text-[#c4a574]">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
              {stats.recent.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-white/40">
                    No appointments yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
