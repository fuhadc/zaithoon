import { tryConnectDB } from "@/lib/db/mongoose";
import { PageContent } from "@/models/PageContent";
import { SiteSettings } from "@/models/SiteSettings";
import { defaultSiteSettings } from "@/lib/content/db";
import { fieldsToObject, filledPagesFromDb } from "@/lib/content/page-schema";
import { PagesEditor } from "./pages-editor";

export const dynamic = "force-dynamic";

export default async function AdminPagesPage() {
  const raw: Record<string, Record<string, { en: string; ar: string }>> = {};
  const fallbackStats = defaultSiteSettings().stats;
  let initialStats = fallbackStats;

  const db = await tryConnectDB();
  if (db) {
    const [docs, settings] = await Promise.all([
      PageContent.find().lean(),
      SiteSettings.findOne({ key: "default" }).lean(),
    ]);
    for (const doc of docs) {
      raw[String(doc.page)] = fieldsToObject(doc.fields);
    }
    if (settings?.stats) {
      initialStats = {
        patients: settings.stats.patients || fallbackStats.patients,
        years: settings.stats.years || fallbackStats.years,
        specialists: settings.stats.specialists || fallbackStats.specialists,
      };
    }
  }

  return (
    <PagesEditor
      initialPages={filledPagesFromDb(raw)}
      initialStats={initialStats}
    />
  );
}
