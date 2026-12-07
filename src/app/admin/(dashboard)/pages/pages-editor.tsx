"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/form-fields";
import { BilingualField } from "@/components/admin/bilingual-field";
import {
  PAGE_EDITORS,
  mergeEditorFields,
  groupFieldsByPage,
  type LocalizedField,
  type PageEditorDef,
} from "@/lib/content/page-schema";
import { cn } from "@/lib/utils";

type StoredPages = Record<string, Record<string, LocalizedField>>;
type ClinicStats = { patients: string; years: string; specialists: string };

export function PagesEditor({
  initialPages,
  initialStats,
}: {
  initialPages: StoredPages;
  initialStats: ClinicStats;
}) {
  const router = useRouter();
  const [activeId, setActiveId] = useState(PAGE_EDITORS[0].id);
  const [stored, setStored] = useState<StoredPages>(initialPages);
  const [stats, setStats] = useState<ClinicStats>(initialStats);
  const [fields, setFields] = useState<Record<string, LocalizedField>>(() =>
    mergeEditorFields(PAGE_EDITORS[0], initialPages)
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const editor = useMemo(
    () => PAGE_EDITORS.find((item) => item.id === activeId) ?? PAGE_EDITORS[0],
    [activeId]
  );

  const [prevProps, setPrevProps] = useState({ initialPages, initialStats });
  if (
    prevProps.initialPages !== initialPages ||
    prevProps.initialStats !== initialStats
  ) {
    setPrevProps({ initialPages, initialStats });
    setStored(initialPages);
    setStats(initialStats);
    setFields(mergeEditorFields(editor, initialPages));
  }

  function applyEditor(nextEditor: PageEditorDef, pages: StoredPages) {
    setFields(mergeEditorFields(nextEditor, pages));
  }

  function selectPage(id: string) {
    setActiveId(id);
    setMessage("");
    setError("");
    const nextEditor = PAGE_EDITORS.find((item) => item.id === id) ?? PAGE_EDITORS[0];
    applyEditor(nextEditor, stored);
  }

  function updateField(key: string, locale: "en" | "ar", value: string) {
    setFields((prev) => ({
      ...prev,
      [key]: { ...(prev[key] ?? { en: "", ar: "" }), [locale]: value },
    }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    startTransition(async () => {
      setMessage("");
      setError("");
      const grouped = groupFieldsByPage(editor, fields);
      const requests: Promise<{ success: boolean; data?: { page?: string; fields?: Record<string, LocalizedField> } }>[] =
        Object.entries(grouped).map(async ([page, pageFields]) => {
          const res = await fetch("/api/v1/page-content", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ page, fields: pageFields }),
          });
          return res.json();
        });

      if (editor.id === "home" || editor.id === "about") {
        requests.push(
          fetch("/api/v1/site-settings", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ stats }),
          }).then((res) => res.json())
        );
      }

      const results = await Promise.all(requests);
      if (results.some((json) => !json.success)) {
        setError("Could not save. Check your session and try again.");
        return;
      }
      const nextStored: StoredPages = { ...stored };
      for (const json of results) {
        if (json.data?.page && json.data?.fields) {
          nextStored[json.data.page] = {
            ...(nextStored[json.data.page] ?? {}),
            ...json.data.fields,
          };
        }
      }
      setStored(nextStored);
      applyEditor(editor, nextStored);
      setMessage("Saved.");
      router.refresh();
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[200px_minmax(0,1fr)]">
      <aside>
        <h1 className="font-display text-3xl">Pages</h1>
        <p className="mt-2 text-sm text-white/50">
          Change the text that appears on the website.
        </p>
        <nav className="mt-6 space-y-1">
          {PAGE_EDITORS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectPage(item.id)}
              className={cn(
                "flex w-full rounded-xl px-3 py-2.5 text-left text-sm transition",
                item.id === activeId
                  ? "bg-[#c4a574]/15 text-[#c4a574]"
                  : "text-white/70 hover:bg-white/5 hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <form
        onSubmit={onSubmit}
        className="space-y-8 rounded-2xl border border-white/15 bg-[#2a2119] p-5 sm:p-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl">{editor.label}</h2>
            <p className="mt-1 text-sm text-white/50">{editor.description}</p>
          </div>
          <Button type="submit" variant="gold" disabled={pending}>
            {pending ? "Saving…" : "Save"}
          </Button>
        </div>

        {error && (
          <p className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-200">
            {error}
          </p>
        )}
        {message && (
          <p className="rounded-xl border border-[#c4a574]/30 bg-[#c4a574]/10 px-4 py-3 text-sm text-[#c4a574]">
            {message}
          </p>
        )}

        {editor.sections.map((section) => (
          <section key={section.id} className="space-y-5">
            <h3 className="border-b border-white/10 pb-2 text-sm font-medium text-white/70">
              {section.label}
            </h3>
            {(section.id === "home-clinic" || section.id === "about-stats") && (
              <div className="grid gap-4 rounded-xl border border-white/10 bg-[#221a14] p-4 sm:grid-cols-3">
                <div>
                  <Label>Stat 1 number</Label>
                  <Input
                    value={stats.patients}
                    onChange={(e) =>
                      setStats((s) => ({ ...s, patients: e.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <Label>Stat 2 number</Label>
                  <Input
                    value={stats.years}
                    onChange={(e) =>
                      setStats((s) => ({ ...s, years: e.target.value }))
                    }
                    required
                  />
                </div>
                <div>
                  <Label>Stat 3 number</Label>
                  <Input
                    value={stats.specialists}
                    onChange={(e) =>
                      setStats((s) => ({ ...s, specialists: e.target.value }))
                    }
                    required
                  />
                </div>
              </div>
            )}
            {section.fields.map((field) => {
              const value = fields[field.key] ?? { en: "", ar: "" };
              return (
                <BilingualField
                  key={field.key}
                  label={field.label}
                  en={value.en}
                  ar={value.ar}
                  multiline={field.type === "textarea"}
                  onEn={(en) => updateField(field.key, "en", en)}
                  onAr={(ar) => updateField(field.key, "ar", ar)}
                />
              );
            })}
          </section>
        ))}

        <Button type="submit" variant="gold" disabled={pending}>
          {pending ? "Saving…" : "Save"}
        </Button>
      </form>
    </div>
  );
}
