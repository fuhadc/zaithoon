import type { Service } from "@/types";
import type { LongFormContent } from "./types";
import { orthodonticsContent } from "./orthodontics";
import { allOn4DentalImplantsContent } from "./all-on-4-dental-implants";
import { ceramicBracesContent } from "./ceramic-braces";
import { clearAlignersContent } from "./clear-aligners";
import { deepCleaningContent } from "./deep-cleaning";
import { dentalBridgesContent } from "./dental-bridges";
import { dentalCrownsContent } from "./dental-crowns";
import { dentalExamContent } from "./dental-exam";
import { dentalImplantsContent } from "./dental-implants";
import { dentalSealantsFluorideContent } from "./dental-sealants-fluoride";
import { denturesContent } from "./dentures";
import { earlyOrthodonticTreatmentContent } from "./early-orthodontic-treatment";
import { emergencyDentalCareContent } from "./emergency-dental-care";
import { gumContouringContent } from "./gum-contouring";
import { gumDiseaseTreatmentContent } from "./gum-disease-treatment";
import { hollywoodSmileContent } from "./hollywood-smile";
import { metalBracesContent } from "./metal-braces";
import { nightGuardsContent } from "./night-guards";
import { pediatricDentistryContent } from "./pediatric-dentistry";
import { porcelainVeneersContent } from "./porcelain-veneers";
import { retainersContent } from "./retainers";
import { rootCanalTreatmentContent } from "./root-canal-treatment";
import { smileDesigningContent } from "./smile-designing";
import { teethScalingPolishingContent } from "./teeth-scaling-polishing";
import { teethWhiteningContent } from "./teeth-whitening";
import { toothBondingContent } from "./tooth-bonding";
import { toothColoredFillingsContent } from "./tooth-colored-fillings";
import { toothExtractionContent } from "./tooth-extraction";
import { toothSensitivityTreatmentContent } from "./tooth-sensitivity-treatment";
import { wisdomToothRemovalContent } from "./wisdom-tooth-removal";

/**
 * Built-in long-form copy, keyed by the service slug used on the live site.
 * Read-only: shown on a service page when its database entry has no sections yet.
 */
export const serviceLongForm: Record<string, LongFormContent> = {
  orthodontics: orthodonticsContent,
  "all-on-4-dental-implants": allOn4DentalImplantsContent,
  "ceramic-braces": ceramicBracesContent,
  "clear-aligners": clearAlignersContent,
  "deep-cleaning": deepCleaningContent,
  "dental-bridges": dentalBridgesContent,
  "dental-crowns": dentalCrownsContent,
  "dental-exam": dentalExamContent,
  "dental-implants": dentalImplantsContent,
  "dental-sealants-fluoride": dentalSealantsFluorideContent,
  dentures: denturesContent,
  "early-orthodontic-treatment": earlyOrthodonticTreatmentContent,
  "emergency-dental-care": emergencyDentalCareContent,
  "gum-contouring": gumContouringContent,
  "gum-disease-treatment": gumDiseaseTreatmentContent,
  "hollywood-smile": hollywoodSmileContent,
  "metal-braces": metalBracesContent,
  "night-guards": nightGuardsContent,
  "pediatric-dentistry": pediatricDentistryContent,
  "porcelain-veneers": porcelainVeneersContent,
  retainers: retainersContent,
  "root-canal-treatment": rootCanalTreatmentContent,
  "smile-designing": smileDesigningContent,
  "teeth-scaling-polishing": teethScalingPolishingContent,
  "teeth-whitening": teethWhiteningContent,
  "tooth-bonding": toothBondingContent,
  "tooth-colored-fillings": toothColoredFillingsContent,
  "tooth-extraction": toothExtractionContent,
  "tooth-sensitivity-treatment": toothSensitivityTreatmentContent,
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
