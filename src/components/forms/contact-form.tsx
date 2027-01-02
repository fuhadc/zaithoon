"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { contactSchema, type ContactInput } from "@/schemas/forms";
import { sendContactMessage } from "@/server/actions/forms";
import { buildWhatsAppUrl, redirectToWhatsApp } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-fields";

export function ContactForm({ whatsapp }: { whatsapp?: string }) {
  const t = useTranslations("contact");
  const locale = useLocale();
  const isAr = locale === "ar";
  const [done, setDone] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [pending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = handleSubmit((data) => {
    const waUrl = buildWhatsAppUrl(whatsapp, [
      isAr
        ? "رسالة تواصل جديدة — مركز زيتون لطب الأسنان والتقويم"
        : "New Contact Message — Zaytoon Dental",
      `${t("name")}: ${data.name}`,
      `${t("email")}: ${data.email}`,
      `${t("message")}: ${data.message}`,
    ]);

    startTransition(async () => {
      const result = await sendContactMessage(data);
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
        <p className="font-display text-2xl">{t("success")}</p>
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
      <div>
        <Label htmlFor="name">{t("name")}</Label>
        <Input id="name" {...register("name")} />
        {errors.name && (
          <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor="email">{t("email")}</Label>
        <Input id="email" type="email" {...register("email")} />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>
      <div>
        <Label htmlFor="message">{t("message")}</Label>
        <Textarea id="message" {...register("message")} />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>
      <Button type="submit" variant="gold" size="lg" disabled={pending}>
        {pending ? "…" : t("submit")}
      </Button>
    </form>
  );
}
