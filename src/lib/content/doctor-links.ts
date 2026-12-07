import type { Doctor } from "@/types";
import { cleanSlug } from "@/lib/seo/metadata";

/**
 * Sample doctors from the original template. They are not Zaytoon doctors,
 * so they are never listed, and their old URLs redirect to /doctors.
 */
export const TEMPLATE_DOCTOR_SLUGS = ["dr-layla-hassan", "dr-omar-al-rashid", "dr-sara-nasser"];

export function doctorSlug(d: Pick<Doctor, "slug" | "name">): string {
  return cleanSlug(d.slug || d.name.en);
}

export function doctorPath(d: Pick<Doctor, "slug" | "name">): string {
  return `/doctors/${doctorSlug(d)}`;
}

export function isTemplateDoctor(d: Pick<Doctor, "slug" | "name">): boolean {
  return TEMPLATE_DOCTOR_SLUGS.includes(doctorSlug(d));
}

/** Real doctors only (drops the template's sample doctors). */
export function realDoctors<T extends Pick<Doctor, "slug" | "name">>(list: T[]): T[] {
  return list.filter((d) => !isTemplateDoctor(d));
}

/**
 * Which service pages each doctor treats, keyed by clean doctor slug.
 * Only filled where we know it's true. The general dentists' lists are
 * still to be confirmed by the clinic.
 */
export const DOCTOR_TREATMENTS: Record<string, string[]> = {
  "dr-nishad-methar": [
    "orthodontics",
    "clear-aligners",
    "metal-braces",
    "ceramic-braces",
    "early-orthodontic-treatment",
    "retainers",
  ],
  "dr-amal-raj-a": [
    "dental-exam",
    "root-canal-treatment",
    "tooth-extraction",
    "wisdom-tooth-removal",
    "tooth-colored-fillings",
    "emergency-dental-care",
  ],
  "ashil-m-moithu": [
    "dental-exam",
    "teeth-scaling-polishing",
    "pediatric-dentistry",
    "root-canal-treatment",
    "tooth-extraction",
    "teeth-whitening",
    "emergency-dental-care",
  ],
};

/** Reverse lookup: the doctor (clean slug) who treats a given service, if known. */
export function treatingDoctorSlug(serviceSlug: string): string | undefined {
  return Object.keys(DOCTOR_TREATMENTS).find((d) =>
    DOCTOR_TREATMENTS[d].includes(serviceSlug)
  );
}
