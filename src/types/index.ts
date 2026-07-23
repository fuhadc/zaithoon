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
  faqs?: { question: LocalizedString; answer: LocalizedString }[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: LocalizedString;
  quote: LocalizedString;
  rating: number;
  image?: string;
  featured: boolean;
}

export interface FaqItem {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
  category: string;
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
}

export interface BeforeAfterItem {
  id: string;
  title: LocalizedString;
  before: string;
  after: string;
  treatment: LocalizedString;
}
