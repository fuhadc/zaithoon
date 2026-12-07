import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPublishedPosts, getPostBySlug } from "@/lib/content/db";
import { blogPosts, t as tl } from "@/lib/content";
import { readingTime } from "@/lib/utils";
import { PageHero } from "@/components/layout/page-hero";
import { RichText } from "@/components/content/rich-text";
import { buildMetadata } from "@/lib/seo/metadata";
import { BLOG_SEO, BLOG_SERVICE, SERVICE_SEO, type PageSeo } from "@/lib/seo/pages";
import type { BlogPost } from "@/types";

/** Template sample doctors are not Zaytoon doctors, so they are never shown as authors. */
const TEMPLATE_AUTHORS = ["Dr. Layla Hassan", "Dr. Omar Al-Rashid", "Dr. Sara Nasser"];

function postSeo(post: BlogPost): PageSeo {
  const known = BLOG_SEO[post.slug];
  if (known) return known;
  const en = post.title.en;
  const ar = post.title.ar || en;
  return {
    title: {
      en: `${en} | Zaytoon Dental, Al Amerat, Muscat`,
      ar: `${ar} | مركز زيتون لطب الأسنان والتقويم، العامرات، مسقط`,
    },
    description: { en: post.excerpt.en, ar: post.excerpt.ar || post.excerpt.en },
    h1: { en, ar },
    intro: { en: "", ar: "" },
  };
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    locale,
    path: `/blog/${post.slug}`,
    seo: postSeo(post),
    image: post.coverImage,
  });
}

function renderMarkdownLite(content: string, afterFirst?: React.ReactNode) {
  const sections = content.replace(/\r\n/g, "\n").split(/\n(?=## )/);
  let inserted = false;
  return sections.map((section, idx) => {
    const trimmed = section.trim();
    if (!trimmed) return null;
    const lines = trimmed.split("\n");
    const hasHeading = lines[0]?.startsWith("## ");
    const heading = hasHeading ? lines[0].replace(/^##\s+/, "") : null;
    const body = (hasHeading ? lines.slice(1).join("\n") : trimmed).trim();

    if (!inserted && afterFirst && body) {
      inserted = true;
      const [firstPara, ...restParas] = body.split(/\n\s*\n/);
      return (
        <div key={idx}>
          {heading && (
            <h2 className="mt-10 font-display text-2xl text-foreground">
              {heading}
            </h2>
          )}
          {firstPara && <RichText body={firstPara} className="mt-5" />}
          <div>{afterFirst}</div>
          {restParas.length > 0 && (
            <RichText body={restParas.join("\n\n")} className="mt-5" />
          )}
        </div>
      );
    }

    return (
      <div key={idx}>
        {heading && (
          <h2 className="mt-10 font-display text-2xl text-foreground">
            {heading}
          </h2>
        )}
        {body && <RichText body={body} className="mt-5" />}
      </div>
    );
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: loc, slug } = await params;
  setRequestLocale(loc);
  const locale = await getLocale();
  const post = await getPostBySlug(slug);
  if (!post) notFound();
  const t = await getTranslations("blog");
  const mins = readingTime(tl(post.content, locale));
  const isAr = locale === "ar";
  const seo = postSeo(post);
  const serviceSlug = BLOG_SERVICE[post.slug];
  const service = serviceSlug ? SERVICE_SEO[serviceSlug] : undefined;
  const author = TEMPLATE_AUTHORS.includes(post.author)
    ? isAr
      ? "فريق مركز زيتون"
      : "Zaytoon Dental team"
    : post.author;
  const serviceLink = service?.name ? (
    <p className="mt-6 rounded-2xl border border-border bg-cream p-5 text-foreground dark:bg-card">
      {isAr ? "تفكر في هذا العلاج؟ اقرأ عن " : "Thinking about this treatment? See "}
      <Link
        href={`/services/${serviceSlug}`}
        className="underline decoration-gold underline-offset-4 hover:text-gold"
      >
        {isAr ? `${service.name.ar} في العامرات، مسقط` : `${service.name.en.toLowerCase()} in Al Amerat, Muscat`}
      </Link>
      .
    </p>
  ) : null;
  const related = (await getPublishedPosts())
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={`${post.category} · ${mins} ${t("minRead")}`}
        title={isAr ? seo.h1.ar : seo.h1.en}
        body={[isAr ? seo.intro.ar : seo.intro.en, tl(post.excerpt, locale)].filter(Boolean).join(" ")}
      />
      <article className="mx-auto max-w-3xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-[2rem]">
          <Image
            src={post.coverImage}
            alt={tl(post.title, locale)}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
            preload
            fetchPriority="high"
          />
        </div>
        <p className="text-sm text-muted">
          {author} · {post.publishedAt}
        </p>
        <div className="mt-2">{renderMarkdownLite(tl(post.content, locale), serviceLink)}</div>
        <div className="mt-10 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-border bg-cream py-16 dark:bg-card">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <h2 className="font-display text-2xl">{t("title")}</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {related.map((item) => (
                <Link key={item.id} href={`/blog/${item.slug}`} className="group">
                  <h3 className="font-display text-xl transition group-hover:text-gold">
                    {tl(item.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {tl(item.excerpt, locale)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
