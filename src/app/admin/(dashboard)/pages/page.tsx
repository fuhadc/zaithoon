import { tryConnectDB } from "@/lib/db/mongoose";
import { PageContent } from "@/models/PageContent";
import { fieldsToObject, filledPagesFromDb } from "@/lib/content/page-schema";
import { PagesEditor } from "./pages-editor";

export const dynamic = "force-dynamic";

export default async function AdminPagesPage() {
  const raw: Record<string, Record<string, { en: string; ar: string }>> = {};
  const db = await tryConnectDB();
  if (db) {
    const docs = await PageContent.find().lean();
    for (const doc of docs) {
      raw[String(doc.page)] = fieldsToObject(doc.fields);
    }
  }

  return <PagesEditor initialPages={filledPagesFromDb(raw)} />;
}
