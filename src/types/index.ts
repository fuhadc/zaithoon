export type LocaleCode = "en" | "ar";

export interface LocalizedString {
  en: string;
  ar: string;
}

export interface Doctor {
  id: string;
  slug: string;
  name: LocalizedString;
  title: LocalizedString;
  specialty: LocalizedString;
  bio: LocalizedString;
  qualifications: string[];
  experienceYears: number;
  languages: string[];
  image: string;
  featured: boolean;
}

export interface Service {
  id: string;
  slug: string;
  name: LocalizedString;
  shortDescription: LocalizedString;
  description: LocalizedString;
  duration: string;
  image: string;
  featured: boolean;
  category: "orthodontics" | "implants" | "cosmetic" | "general" | "pediatric";
  /** Short "at a glance" summary shown near the top of the service page. */
  summary?: LocalizedString;
  /** Quick facts shown in the summary card, e.g. "Best age to start". */
  facts?: ServiceFact[];
  /** Long-form content, one entry per heading. Body: blank line = new paragraph, "- " = bullet, **bold**. */
  sections?: ServiceSection[];
  faqs?: ServiceFaq[];
}

export interface Technology {
  id: string;
  slug: string;
  name: LocalizedString;
  shortDescription: LocalizedString;
  description: LocalizedString;
  image: string;
  featured: boolean;
  order?: number;
  summary?: LocalizedString;
  facts?: ServiceFact[];
  sections?: ServiceSection[];
  faqs?: ServiceFaq[];
}

export interface ServiceFact {
  label: LocalizedString;
  value: LocalizedString;
}

export interface ServiceSection {
  heading: LocalizedString;
  body: LocalizedString;
}

export interface ServiceFaq {
  question: LocalizedString;
  answer: LocalizedString;
}

export interface Testimonial {
  id: string;
  name: string;
  role: LocalizedString;
  quote: LocalizedString;
  rating: number;
  image?: string;
  featured: boolean;
  order?: number;
}

export interface FaqItem {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
  category: string;
  order?: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  content: LocalizedString;
  coverImage: string;
  author: string;
  category: string;
  tags: string[];
  publishedAt: string;
  featured: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: LocalizedString;
  category: "clinic" | "smile" | "tech" | "team";
  order?: number;
}

export interface BeforeAfterItem {
  id: string;
  title: LocalizedString;
  before: string;
  after: string;
  treatment: LocalizedString;
  order?: number;
}

export interface SiteSettingsData {
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  email: string;
  address: LocalizedString;
  city: LocalizedString;
  hours: LocalizedString;
  mapEmbedUrl: string;
  social: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
  tagline: LocalizedString;
  stats: {
    patients: string;
    years: string;
    specialists: string;
  };
}

export type PageCopy = Record<string, LocalizedString>;
