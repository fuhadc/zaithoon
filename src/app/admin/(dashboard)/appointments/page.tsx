"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";

type Appointment = {
  _id: string;
  patientName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  status: string;
  notes?: string;
};

export default function AdminAppointmentsPage() {
  const [items, setItems] = useState<Appointment[]>([]);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/appointments?limit=50");
      const json = await res.json();
      if (!json.success) {
        setError(json.message ?? "Failed to load");
        return;
      }
      setItems(json.data.items);
    });
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: string, status: string) {
    const res = await fetch("/api/v1/appointments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const json = await res.json();
    if (json.success) load();
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl">Appointments</h1>
          <p className="mt-2 text-white/50">Review and confirm bookings.</p>
        </div>
        <Button variant="outline" onClick={load} disabled={pending} className="border-white/20 text-white">
          Refresh
        </Button>
      </div>

      {error && (
        <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      )}

      <div className="mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-[#221a14]">
        <table className="w-full text-left text-sm">
          <thead className="text-xs text-white/40">
            <tr>
              <th className="px-4 py-3">Patient</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Schedule</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id} className="border-t border-white/5 align-top">
                <td className="px-4 py-3">
                  <p>{item.patientName}</p>
                  {item.notes && (
                    <p className="mt-1 text-xs text-white/40">{item.notes}</p>
                  )}
                </td>
                <td className="px-4 py-3 text-white/60">
                  <p>{item.email}</p>
                  <p>{item.phone}</p>
                </td>
                <td className="px-4 py-3 text-white/60">
                  {item.date} · {item.time}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-white/5 px-2 py-1 text-xs text-[#c4a574]">
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="text-xs text-[#c4a574] hover:underline"
                      onClick={() => updateStatus(item._id, "confirmed")}
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      className="text-xs text-white/50 hover:underline"
                      onClick={() => updateStatus(item._id, "cancelled")}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="text-xs text-white/50 hover:underline"
                      onClick={() => updateStatus(item._id, "completed")}
                    >
                      Complete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && !error && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-white/40">
                  No appointments yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
