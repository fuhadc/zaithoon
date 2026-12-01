import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPageCopy, getPublishedPosts } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { t as tl } from "@/lib/content";
import { readingTime } from "@/lib/utils";
import { PageHero } from "@/components/layout/page-hero";
import { buildMetadata } from "@/lib/seo/metadata";
import { STATIC_SEO } from "@/lib/seo/pages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({ locale, path: "/blog", seo: STATIC_SEO.blog });
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const [copy, blogPosts] = await Promise.all([
    getPageCopy("blog"),
    getPublishedPosts(),
  ]);

  return (
    <>
      <PageHero
        eyebrow={pickLocale(copy, "blog.eyebrow", locale)}
        title={locale === "ar" ? STATIC_SEO.blog.h1.ar : STATIC_SEO.blog.h1.en}
        body={`${locale === "ar" ? STATIC_SEO.blog.intro.ar : STATIC_SEO.blog.intro.en} ${pickLocale(copy, "blog.body", locale)}`.trim()}
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => {
            const mins = readingTime(tl(post.content, locale));
            return (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={post.coverImage}
                    alt={tl(post.title, locale)}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p className="mt-5 text-xs tracking-[0.2em] text-gold uppercase">
                  {post.category} · {mins} {pickLocale(copy, "blog.minRead", locale)}
                </p>
                <h2 className="mt-3 font-display text-2xl leading-snug transition group-hover:text-gold">
                  {tl(post.title, locale)}
                </h2>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {tl(post.excerpt, locale)}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
