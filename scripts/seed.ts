import mongoose from "mongoose";
import { connectDB } from "../src/lib/db/mongoose";
import { User } from "../src/models/User";
import { Doctor } from "../src/models/Doctor";
import { Service } from "../src/models/Service";
import { Blog } from "../src/models/Blog";
import { doctors, services, blogPosts } from "../src/lib/content";
import bcrypt from "bcryptjs";

async function seed() {
  await connectDB();

  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@zaytoondental.com";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "ZaytoonAdmin123!";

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

  await mongoose.disconnect();
  console.log("Done.");
}

seed().catch(async (err) => {
  console.error(err);
  await mongoose.disconnect();
  process.exit(1);
});
