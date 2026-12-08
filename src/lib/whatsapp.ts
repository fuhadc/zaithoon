import { CLINIC } from "@/constants/clinic";

/** Builds a clean `https://wa.me/...` URL with non-empty lines joined cleanly. */
export function buildWhatsAppUrl(
  whatsappNumber: string | undefined,
  lines: Array<string | false | null | undefined>
): string {
  const digits = (whatsappNumber || CLINIC.whatsapp).replace(/\D/g, "");
  const text = lines.filter(Boolean).join("\n");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

/**
 * Opens WhatsApp in a new tab when allowed, falling back to same-tab
 * navigation if a popup blocker intercepts the async redirect.
 */
export function redirectToWhatsApp(url: string): void {
  if (typeof window === "undefined") return;
  const popup = window.open(url, "_blank", "noopener,noreferrer");
  if (!popup) {
    window.location.assign(url);
  }
}
