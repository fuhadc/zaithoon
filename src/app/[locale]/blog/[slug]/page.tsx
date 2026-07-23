import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPublishedPosts, getPostBySlug } from "@/lib/content/db";
import { blogPosts, t as tl } from "@/lib/content";
import { readingTime } from "@/lib/utils";
import { PageHero } from "@/components/layout/page-hero";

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
  return {
    title: tl(post.title, locale),
    description: tl(post.excerpt, locale),
    openGraph: { images: [post.coverImage] },
    alternates: {
      canonical: `/${locale}/blog/${slug}`,
    },
  };
}

function renderMarkdownLite(content: string) {
  return content.split("\n\n").map((block, i) => {
    if (block.startsWith("## ")) {
      return (
        <h2 key={i} className="mt-10 font-display text-2xl text-foreground">
          {block.replace("## ", "")}
        </h2>
      );
    }
    return (
      <p key={i} className="mt-5 leading-relaxed text-muted">
        {block}
      </p>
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
  const related = (await getPublishedPosts())
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={`${post.category} · ${mins} ${t("minRead")}`}
        title={tl(post.title, locale)}
        body={tl(post.excerpt, locale)}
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
          {post.author} · {post.publishedAt}
        </p>
        <div className="mt-2">{renderMarkdownLite(tl(post.content, locale))}</div>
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
