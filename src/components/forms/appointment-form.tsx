"use client";

import { useEffect, useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { appointmentSchema, type AppointmentInput } from "@/schemas/forms";
import { bookAppointment } from "@/server/actions/forms";
import { doctors as seedDoctors, services as seedServices, t as tl } from "@/lib/content";
import { buildWhatsAppUrl, redirectToWhatsApp } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form-fields";

const times = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

type Option = { id: string; name: { en: string; ar: string } };

export function AppointmentForm({ whatsapp }: { whatsapp?: string }) {
  const t = useTranslations("book");
  const locale = useLocale();
  const isAr = locale === "ar";
  const [done, setDone] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [pending, startTransition] = useTransition();
  const [doctorOptions, setDoctorOptions] = useState<Option[]>(
    seedDoctors.map((d) => ({ id: d.id, name: d.name }))
  );
  const [serviceOptions, setServiceOptions] = useState<Option[]>(
    seedServices.map((s) => ({ id: s.id, name: s.name }))
  );

  useEffect(() => {
    async function load() {
      try {
        const [dRes, sRes] = await Promise.all([
          fetch("/api/v1/doctors?public=1&limit=50"),
          fetch("/api/v1/services?public=1&limit=50"),
        ]);
        const [dJson, sJson] = await Promise.all([dRes.json(), sRes.json()]);
        if (dJson.success && dJson.data.items.length) {
          setDoctorOptions(
            dJson.data.items.map(
              (d: { _id: string; name: { en: string; ar: string } }) => ({
                id: d._id,
                name: d.name,
              })
            )
          );
        }
        if (sJson.success && sJson.data.items.length) {
          setServiceOptions(
            sJson.data.items.map(
              (s: { _id: string; name: { en: string; ar: string } }) => ({
                id: s._id,
                name: s.name,
              })
            )
          );
        }
      } catch {
        // keep seed fallback
      }
    }
    load();
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AppointmentInput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      doctorId: "",
      serviceId: "",
      notes: "",
    },
  });

  const onSubmit = handleSubmit((data) => {
    const selectedDoctor = doctorOptions.find((d) => d.id === data.doctorId);
    const selectedService = serviceOptions.find((s) => s.id === data.serviceId);
    const doctorLabel = selectedDoctor
      ? tl(selectedDoctor.name, locale)
      : t("anyDoctor");
    const serviceLabel = selectedService
      ? tl(selectedService.name, locale)
      : t("anyService");

    const waUrl = buildWhatsAppUrl(whatsapp, [
      isAr
        ? "طلب موعد جديد — مركز زيتون لطب الأسنان والتقويم"
        : "New Appointment Request — Zaytoon Dental",
      `${t("name")}: ${data.name}`,
      `${t("phone")}: ${data.phone}`,
      `${t("email")}: ${data.email}`,
      `${t("doctor")}: ${doctorLabel}`,
      `${t("service")}: ${serviceLabel}`,
      `${t("date")}: ${data.date}`,
      `${t("time")}: ${data.time}`,
      data.notes?.trim() ? `${t("notes")}: ${data.notes.trim()}` : "",
    ]);

    startTransition(async () => {
      const result = await bookAppointment(data);
      if (result.success) {
        setWhatsappUrl(waUrl);
        setDone(true);
        redirectToWhatsApp(waUrl);
      }
    });
  });

  if (done) {
    return (
      <div data-clarity-mask="true" className="space-y-5 rounded-[2rem] border border-gold/30 bg-cream p-10 text-center dark:bg-card">
        <p className="font-display text-2xl text-foreground">{t("success")}</p>
        {whatsappUrl && (
          <button
            type="button"
            onClick={() => window.open(whatsappUrl, "_blank", "noopener,noreferrer")}
            className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
          >
            {isAr ? "إرسال عبر واتساب" : "Send on WhatsApp"}
          </button>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" data-clarity-mask="true">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">{t("name")}</Label>
          <Input id="name" {...register("name")} />
          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="phone">{t("phone")}</Label>
          <Input id="phone" type="tel" {...register("phone")} />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="email">{t("email")}</Label>
        <Input id="email" type="email" {...register("email")} />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="doctorId">{t("doctor")}</Label>
          <Select id="doctorId" {...register("doctorId")}>
            <option value="">{t("anyDoctor")}</option>
            {doctorOptions.map((d) => (
              <option key={d.id} value={d.id}>
                {tl(d.name, locale)}
              </option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="serviceId">{t("service")}</Label>
          <Select id="serviceId" {...register("serviceId")}>
            <option value="">{t("anyService")}</option>
            {serviceOptions.map((s) => (
              <option key={s.id} value={s.id}>
                {tl(s.name, locale)}
              </option>
            ))}
          </Select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="date">{t("date")}</Label>
          <Input id="date" type="date" {...register("date")} />
          {errors.date && (
            <p className="mt-1 text-xs text-red-600">{errors.date.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="time">{t("time")}</Label>
          <Select id="time" {...register("time")}>
            <option value="">—</option>
            {times.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </Select>
          {errors.time && (
            <p className="mt-1 text-xs text-red-600">{errors.time.message}</p>
          )}
        </div>
      </div>

      <div>
        <Label htmlFor="notes">{t("notes")}</Label>
        <Textarea id="notes" {...register("notes")} />
      </div>

      <Button
        type="submit"
        variant="gold"
        size="lg"
        disabled={pending}
        className="w-full sm:w-auto"
      >
        {pending ? "…" : t("submit")}
      </Button>
    </form>
  );
}
