import mongoose from "mongoose";
import { connectDB } from "../src/lib/db/mongoose";
import { User } from "../src/models/User";
import { Doctor } from "../src/models/Doctor";
import { Service } from "../src/models/Service";
import { Technology } from "../src/models/Technology";
import { technologies } from "../src/lib/content/technology";
import { Blog } from "../src/models/Blog";
import { SiteSettings } from "../src/models/SiteSettings";
import { PageContent, PAGE_KEYS } from "../src/models/PageContent";
import { Faq } from "../src/models/Faq";
import { Testimonial } from "../src/models/Testimonial";
import { GalleryItem } from "../src/models/GalleryItem";
import { BeforeAfter } from "../src/models/BeforeAfter";
import {
  doctors,
  services,
  blogPosts,
  faqs,
  testimonials,
  gallery,
  beforeAfter,
} from "../src/lib/content";
import { PAGE_CONTENT_DEFAULTS } from "../src/lib/content/page-defaults";
import { CLINIC } from "../src/constants/clinic";
import bcrypt from "bcryptjs";

function siteSettingsDefaults() {
  return {
    phone: CLINIC.phone,
    phoneDisplay: CLINIC.phoneDisplay,
    whatsapp: CLINIC.whatsapp,
    email: CLINIC.email,
    address: { ...CLINIC.address },
    city: { ...CLINIC.city },
    hours: { ...CLINIC.hours },
    mapEmbedUrl: CLINIC.mapEmbedUrl,
    social: { ...CLINIC.social },
    tagline: { ...CLINIC.tagline },
    stats: {
      patients: "12,000+",
      years: "18+",
      specialists: "8",
    },
  };
}
async function seed() {
  await connectDB();

  const email =
    process.env.ADMIN_EMAIL ??
    process.env.SEED_ADMIN_EMAIL ??
    "admin@zaytoondental.com";
  const password =
    process.env.ADMIN_PASSWORD ??
    process.env.SEED_ADMIN_PASSWORD ??
    "ZaytoonAdmin123!";

  const existing = await User.findOne({ email });
  if (!existing) {
    await User.create({
      name: "Zaytoon Admin",
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: "admin",
    });
    console.log(`✓ Admin created: ${email}`);
  } else {
    console.log(`• Admin already exists: ${email}`);
  }

  for (const d of doctors) {
    await Doctor.findOneAndUpdate(
      { slug: d.slug },
      {
        slug: d.slug,
        name: d.name,
        title: d.title,
        specialty: d.specialty,
        bio: d.bio,
        qualifications: d.qualifications,
        experienceYears: d.experienceYears,
        languages: d.languages,
        image: d.image,
        featured: d.featured,
        isActive: true,
      },
      { upsert: true, returnDocument: "after" }
    );
  }
  console.log(`✓ Doctors seeded (${doctors.length})`);

  for (const s of services) {
    await Service.findOneAndUpdate(
      { slug: s.slug },
      {
        slug: s.slug,
        name: s.name,
        shortDescription: s.shortDescription,
        description: s.description,
        summary: s.summary,
        facts: s.facts ?? [],
        sections: s.sections ?? [],
        faqs: s.faqs ?? [],
        duration: s.duration,
        image: s.image,
        featured: s.featured,
        category: s.category,
        isActive: true,
      },
      { upsert: true, returnDocument: "after" }
    );
  }
  console.log(`✓ Services seeded (${services.length})`);

  for (const t of technologies) {
    await Technology.findOneAndUpdate(
      { slug: t.slug },
      {
        slug: t.slug,
        name: t.name,
        shortDescription: t.shortDescription,
        description: t.description,
        image: t.image,
        featured: t.featured,
        order: t.order ?? 0,
        summary: t.summary,
        facts: t.facts ?? [],
        sections: t.sections ?? [],
        faqs: t.faqs ?? [],
        isActive: true,
      },
      { upsert: true, returnDocument: "after" }
    );
  }
  console.log(`✓ Technology seeded (${technologies.length})`);

  for (const p of blogPosts) {
    await Blog.findOneAndUpdate(
      { slug: p.slug },
      {
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        content: p.content,
        coverImage: p.coverImage,
        author: p.author,
        category: p.category,
        tags: p.tags,
        status: "published",
        publishedAt: new Date(p.publishedAt),
        featured: p.featured,
      },
      { upsert: true, returnDocument: "after" }
    );
  }
  console.log(`✓ Blogs seeded (${blogPosts.length})`);

  await SiteSettings.findOneAndUpdate(
    { key: "default" },
    { $set: { key: "default", ...siteSettingsDefaults() } },
    { upsert: true, returnDocument: "after" }
  );
  console.log("✓ Site settings seeded");

  for (const page of PAGE_KEYS) {
    await PageContent.findOneAndUpdate(
      { page },
      { $set: { page, fields: PAGE_CONTENT_DEFAULTS[page] } },
      { upsert: true, returnDocument: "after" }
    );
  }
  console.log(`✓ Page content seeded (${PAGE_KEYS.length} pages)`);

  for (const [index, item] of faqs.entries()) {
    await Faq.findOneAndUpdate(
      { "question.en": item.question.en },
      {
        question: item.question,
        answer: item.answer,
        category: item.category,
        order: index,
        isActive: true,
      },
      { upsert: true, returnDocument: "after" }
    );
  }
  console.log(`✓ FAQs seeded (${faqs.length})`);

  for (const [index, item] of testimonials.entries()) {
    await Testimonial.findOneAndUpdate(
      { name: item.name, "quote.en": item.quote.en },
      {
        name: item.name,
        role: item.role,
        quote: item.quote,
        rating: item.rating,
        image: item.image,
        featured: item.featured,
        order: index,
        isActive: true,
      },
      { upsert: true, returnDocument: "after" }
    );
  }
  console.log(`✓ Testimonials seeded (${testimonials.length})`);

  for (const [index, item] of gallery.entries()) {
    await GalleryItem.findOneAndUpdate(
      { src: item.src },
      {
        src: item.src,
        alt: item.alt,
        category: item.category,
        order: index,
        isActive: true,
      },
      { upsert: true, returnDocument: "after" }
    );
  }
  console.log(`✓ Gallery seeded (${gallery.length})`);

  for (const [index, item] of beforeAfter.entries()) {
    await BeforeAfter.findOneAndUpdate(
      { "title.en": item.title.en },
      {
        title: item.title,
        treatment: item.treatment,
        before: item.before,
        after: item.after,
        order: index,
        isActive: true,
      },
      { upsert: true, returnDocument: "after" }
    );
  }
  console.log(`✓ Before/After seeded (${beforeAfter.length})`);

  await mongoose.disconnect();
  console.log("Done.");
}

seed().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});
