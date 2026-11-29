import type { Service } from "@/types";

/** The long-form fields a service content file provides. */
export type LongFormContent = Pick<Service, "summary" | "facts" | "sections" | "faqs">;
