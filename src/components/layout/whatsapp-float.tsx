"use client";

import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { CLINIC } from "@/constants/clinic";

export function WhatsAppFloat() {
  const t = useTranslations("common");
  const href = `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(
    "Hello Zaytoon Dental, I would like to book a consultation."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={t("whatsappFloat")}
      className="fixed bottom-6 end-6 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_40px_rgba(37,211,102,0.4)] transition hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      <MessageCircle size={24} />
    </a>
  );
}
