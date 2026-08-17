import { revalidatePath, revalidateTag } from "next/cache";

export function revalidatePublicContent(
  tags: Array<"page-content" | "site-settings" | "faqs" | "testimonials" | "gallery" | "before-after">
) {
  for (const tag of tags) revalidateTag(tag, "max");
  revalidatePath("/", "layout");
  revalidatePath("/en", "layout");
  revalidatePath("/ar", "layout");
}
