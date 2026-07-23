import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPublishedPosts } from "@/lib/content/db";
import { t as tl } from "@/lib/content";
import { readingTime } from "@/lib/utils";
import { PageHero } from "@/components/layout/page-hero";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return { title: t("title"), description: t("body") };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: loc } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const t = await getTranslations("blog");
  const blogPosts = await getPublishedPosts();

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} body={t("body")} />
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
                  {post.category} · {mins} {t("minRead")}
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
