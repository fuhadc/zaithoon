"use client";

import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-fields";
import { BilingualField } from "@/components/admin/bilingual-field";

type SettingsForm = {
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  mapEmbedUrl: string;
  addressEn: string;
  addressAr: string;
  cityEn: string;
  cityAr: string;
  hoursEn: string;
  hoursAr: string;
  taglineEn: string;
  taglineAr: string;
  instagram: string;
  facebook: string;
  youtube: string;
  patients: string;
  years: string;
  specialists: string;
};

const empty: SettingsForm = {
  phone: "",
  phoneDisplay: "",
  whatsapp: "",
  email: "",
  mapEmbedUrl: "",
  addressEn: "",
  addressAr: "",
  cityEn: "",
  cityAr: "",
  hoursEn: "",
  hoursAr: "",
  taglineEn: "",
  taglineAr: "",
  instagram: "",
  facebook: "",
  youtube: "",
  patients: "",
  years: "",
  specialists: "",
};

export default function AdminSettingsPage() {
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function load() {
    startTransition(async () => {
      const res = await fetch("/api/v1/site-settings");
      const json = await res.json();
      if (!json.success) {
        setMessage(json.message ?? "Failed to load settings");
        return;
      }
      const d = json.data;
      setForm({
        phone: d.phone ?? "",
        phoneDisplay: d.phoneDisplay ?? "",
        whatsapp: d.whatsapp ?? "",
        email: d.email ?? "",
        mapEmbedUrl: d.mapEmbedUrl ?? "",
        addressEn: d.address?.en ?? "",
        addressAr: d.address?.ar ?? "",
        cityEn: d.city?.en ?? "",
        cityAr: d.city?.ar ?? "",
        hoursEn: d.hours?.en ?? "",
        hoursAr: d.hours?.ar ?? "",
        taglineEn: d.tagline?.en ?? "",
        taglineAr: d.tagline?.ar ?? "",
        instagram: d.social?.instagram ?? "",
        facebook: d.social?.facebook ?? "",
        youtube: d.social?.youtube ?? "",
        patients: d.stats?.patients ?? "",
        years: d.stats?.years ?? "",
        specialists: d.stats?.specialists ?? "",
      });
    });
  }

  useEffect(() => {
    load();
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      setMessage("");
      const res = await fetch("/api/v1/site-settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: form.phone,
          phoneDisplay: form.phoneDisplay,
          whatsapp: form.whatsapp,
          email: form.email,
          mapEmbedUrl: form.mapEmbedUrl,
          address: { en: form.addressEn, ar: form.addressAr },
          city: { en: form.cityEn, ar: form.cityAr },
          hours: { en: form.hoursEn, ar: form.hoursAr },
          tagline: { en: form.taglineEn, ar: form.taglineAr },
          social: {
            instagram: form.instagram,
            facebook: form.facebook,
            youtube: form.youtube,
          },
          stats: {
            patients: form.patients,
            years: form.years,
            specialists: form.specialists,
          },
        }),
      });
      const json = await res.json();
      setMessage(json.success ? "Clinic details saved." : json.message ?? "Save failed");
    });
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-3xl">Clinic</h1>
        <p className="mt-2 text-white/50">
          Phone, address, hours, social links, and homepage stats.
        </p>
      </div>

      {message && (
        <p className="rounded-xl border border-[#c4a574]/30 bg-[#c4a574]/10 px-4 py-3 text-sm text-[#c4a574]">
          {message}
        </p>
      )}

      <div className="space-y-4 rounded-2xl border border-white/15 bg-[#2a2119] p-5 sm:p-8">
        <h2 className="font-display text-xl">Contact</h2>
        {(
          [
            ["phone", "Phone (E.164, e.g. +9715…)"],
            ["phoneDisplay", "Phone display"],
            ["whatsapp", "WhatsApp number (no +)"],
            ["email", "Email"],
          ] as const
        ).map(([key, label]) => (
          <div key={key}>
            <Label>{label}</Label>
            <Input
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              required
            />
          </div>
        ))}
        <BilingualField
          label="Address"
          en={form.addressEn}
          ar={form.addressAr}
          multiline
          onEn={(addressEn) => setForm({ ...form, addressEn })}
          onAr={(addressAr) => setForm({ ...form, addressAr })}
        />
        <BilingualField
          label="City"
          en={form.cityEn}
          ar={form.cityAr}
          onEn={(cityEn) => setForm({ ...form, cityEn })}
          onAr={(cityAr) => setForm({ ...form, cityAr })}
        />
        <BilingualField
          label="Hours"
          en={form.hoursEn}
          ar={form.hoursAr}
          multiline
          onEn={(hoursEn) => setForm({ ...form, hoursEn })}
          onAr={(hoursAr) => setForm({ ...form, hoursAr })}
        />
        <BilingualField
          label="Tagline"
          en={form.taglineEn}
          ar={form.taglineAr}
          multiline
          onEn={(taglineEn) => setForm({ ...form, taglineEn })}
          onAr={(taglineAr) => setForm({ ...form, taglineAr })}
        />
      </div>

      <div className="space-y-4 rounded-2xl border border-white/15 bg-[#2a2119] p-5 sm:p-8">
        <h2 className="font-display text-xl">Map & social</h2>
        <div>
          <Label>Google Maps embed URL</Label>
          <Textarea
            value={form.mapEmbedUrl}
            onChange={(e) => setForm({ ...form, mapEmbedUrl: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Instagram</Label>
          <Input
            value={form.instagram}
            onChange={(e) => setForm({ ...form, instagram: e.target.value })}
          />
        </div>
        <div>
          <Label>Facebook</Label>
          <Input
            value={form.facebook}
            onChange={(e) => setForm({ ...form, facebook: e.target.value })}
          />
        </div>
        <div>
          <Label>YouTube</Label>
          <Input
            value={form.youtube}
            onChange={(e) => setForm({ ...form, youtube: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-white/15 bg-[#2a2119] p-5 sm:p-8">
        <div>
          <h2 className="font-display text-xl">Homepage stats</h2>
          <p className="mt-1 text-xs text-white/50">
            Edit the stat labels in Pages → Home (The Clinic) or About.
          </p>
        </div>
        <div>
          <Label>Stat 1 value</Label>
          <Input
            value={form.patients}
            onChange={(e) => setForm({ ...form, patients: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Stat 2 value</Label>
          <Input
            value={form.years}
            onChange={(e) => setForm({ ...form, years: e.target.value })}
            required
          />
        </div>
        <div>
          <Label>Stat 3 value</Label>
          <Input
            value={form.specialists}
            onChange={(e) => setForm({ ...form, specialists: e.target.value })}
            required
          />
        </div>
      </div>

      <Button type="submit" variant="gold" disabled={pending}>
        {pending ? "Saving…" : "Save clinic details"}
      </Button>
    </form>
  );
}
