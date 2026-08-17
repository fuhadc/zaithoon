"use client";

import { Input, Label, Textarea } from "@/components/ui/form-fields";

export function BilingualField({
  label,
  en,
  ar,
  onEn,
  onAr,
  multiline = false,
  required = true,
}: {
  label: string;
  en: string;
  ar: string;
  onEn: (value: string) => void;
  onAr: (value: string) => void;
  multiline?: boolean;
  required?: boolean;
}) {
  const Field = multiline ? Textarea : Input;
  return (
    <div>
      <Label>{label}</Label>
      <div className="grid gap-2 md:grid-cols-2">
        <Field
          value={en}
          onChange={(e) => onEn(e.target.value)}
          placeholder="English"
          dir="ltr"
          required={required}
        />
        <Field
          value={ar}
          onChange={(e) => onAr(e.target.value)}
          placeholder="العربية"
          dir="rtl"
          required={required}
        />
      </div>
    </div>
  );
}
