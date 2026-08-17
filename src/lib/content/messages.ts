import { unstable_cache } from "next/cache";
import { tryConnectDB } from "@/lib/db/mongoose";
import { PageContent } from "@/models/PageContent";
import { fieldsToObject, type LocalizedField } from "@/lib/content/page-schema";

type MessageTree = Record<string, unknown>;

function deepMerge(base: MessageTree, overlay: MessageTree): MessageTree {
  const out: MessageTree = { ...base };
  for (const [key, value] of Object.entries(overlay)) {
    const current = out[key];
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      current &&
      typeof current === "object" &&
      !Array.isArray(current)
    ) {
      out[key] = deepMerge(current as MessageTree, value as MessageTree);
    } else {
      out[key] = value;
    }
  }
  return out;
}

function setPath(tree: MessageTree, path: string, value: string) {
  const parts = path.split(".");
  let cursor = tree;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const part = parts[i];
    const next = cursor[part];
    if (!next || typeof next !== "object" || Array.isArray(next)) {
      cursor[part] = {};
    }
    cursor = cursor[part] as MessageTree;
  }
  cursor[parts[parts.length - 1]] = value;
}

export const getStoredPageOverlays = unstable_cache(
  async (): Promise<Array<{ page: string; fields: Record<string, LocalizedField> }>> => {
    const db = await tryConnectDB();
    if (!db) return [];
    const docs = await PageContent.find().lean();
    return docs.map((doc) => ({
      page: String(doc.page),
      fields: fieldsToObject(doc.fields as never),
    }));
  },
  ["page-content-overlays"],
  { tags: ["page-content"], revalidate: 60 }
);

export async function overlayMessages(
  base: MessageTree,
  locale: string
): Promise<MessageTree> {
  const docs = await getStoredPageOverlays();
  const overlay: MessageTree = {};
  const useAr = locale === "ar";

  for (const doc of docs) {
    for (const [key, value] of Object.entries(doc.fields)) {
      const text = useAr ? value.ar : value.en;
      if (typeof text !== "string" || !text.trim()) continue;
      const path = key.includes(".") ? key : `${doc.page}.${key}`;
      setPath(overlay, path, text);
    }
  }

  return deepMerge(base, overlay);
}
