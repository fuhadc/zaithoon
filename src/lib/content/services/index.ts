import type { Service } from "@/types";
import type { LongFormContent } from "./types";
import { orthodonticsContent } from "./orthodontics";
import { allOn4DentalImplantsContent } from "./all-on-4-dental-implants";
import { clearAlignersContent } from "./clear-aligners";
import { dentalCrownsContent } from "./dental-crowns";
import { dentalImplantsContent } from "./dental-implants";
import { emergencyDentalCareContent } from "./emergency-dental-care";
import { gumDiseaseTreatmentContent } from "./gum-disease-treatment";
import { hollywoodSmileContent } from "./hollywood-smile";
import { metalBracesContent } from "./metal-braces";
import { pediatricDentistryContent } from "./pediatric-dentistry";
import { porcelainVeneersContent } from "./porcelain-veneers";
import { rootCanalTreatmentContent } from "./root-canal-treatment";
import { smileDesigningContent } from "./smile-designing";
import { teethScalingPolishingContent } from "./teeth-scaling-polishing";
import { teethWhiteningContent } from "./teeth-whitening";
import { wisdomToothRemovalContent } from "./wisdom-tooth-removal";

/**
 * Built-in long-form copy, keyed by the service slug used on the live site.
 * Read-only: shown on a service page when its database entry has no sections yet.
 */
export const serviceLongForm: Record<string, LongFormContent> = {
  orthodontics: orthodonticsContent,
  "all-on-4-dental-implants": allOn4DentalImplantsContent,
  "clear-aligners": clearAlignersContent,
  "dental-crowns": dentalCrownsContent,
  "dental-implants": dentalImplantsContent,
  "emergency-dental-care": emergencyDentalCareContent,
  "gum-disease-treatment": gumDiseaseTreatmentContent,
  "hollywood-smile": hollywoodSmileContent,
  "metal-braces": metalBracesContent,
  "pediatric-dentistry": pediatricDentistryContent,
  "porcelain-veneers": porcelainVeneersContent,
  "root-canal-treatment": rootCanalTreatmentContent,
  "smile-designing": smileDesigningContent,
  "teeth-scaling-polishing": teethScalingPolishingContent,
  "teeth-whitening": teethWhiteningContent,
  "wisdom-tooth-removal": wisdomToothRemovalContent,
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
