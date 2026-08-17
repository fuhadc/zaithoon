"use client";

import { Input, Label, Textarea } from "@/components/ui/form-fields";

export function BilingualField({
  label,
  en,
  ar,
  onEn,
  onAr,
  multiline = false,
  required = false,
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
    <div className="space-y-2">
      <Label className="mb-0">{label}</Label>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <p className="mb-1.5 text-xs text-white/40">English</p>
          <Field
            value={en}
            onChange={(e) => onEn(e.target.value)}
            placeholder="English"
            dir="ltr"
            required={required}
          />
        </div>
        <div>
          <p className="mb-1.5 text-xs text-white/40">Arabic</p>
          <Field
            value={ar}
            onChange={(e) => onAr(e.target.value)}
            placeholder="العربية"
            dir="rtl"
            required={required}
          />
        </div>
      </div>
    </div>
  );
}
