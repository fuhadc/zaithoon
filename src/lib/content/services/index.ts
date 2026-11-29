import type { Service } from "@/types";
import type { LongFormContent } from "./types";
import { orthodonticsContent } from "./orthodontics";
import { dentalImplantsContent } from "./dental-implants";
import { clearAlignersContent } from "./clear-aligners";
import { smileDesigningContent } from "./smile-designing";
import { porcelainVeneersContent } from "./porcelain-veneers";
import { teethWhiteningContent } from "./teeth-whitening";

/**
 * Built-in long-form copy, keyed by the service slug used on the live site.
 * Read-only: shown on a service page when its database entry has no sections yet.
 */
export const serviceLongForm: Record<string, LongFormContent> = {
  orthodontics: orthodonticsContent,
  "dental-implants": dentalImplantsContent,
  "clear-aligners": clearAlignersContent,
  "smile-designing": smileDesigningContent,
  "porcelain-veneers": porcelainVeneersContent,
  "teeth-whitening": teethWhiteningContent,
};

/**
 * Fills in long-form content from the files above when the service
 * (from the database or the seed list) has no sections of its own.
 * Content entered in the admin always wins.
 */
export function withLongForm(service: Service): Service {
  if (service.sections?.length) return service;
  const content = serviceLongForm[service.slug.toLowerCase()];
  if (!content) return service;
  return {
    ...service,
    summary: service.summary ?? content.summary,
    facts: service.facts?.length ? service.facts : content.facts,
    sections: content.sections,
    faqs: service.faqs?.length ? service.faqs : content.faqs,
  };
}
