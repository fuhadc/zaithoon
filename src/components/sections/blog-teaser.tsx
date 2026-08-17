import Image from "next/image";
import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getMergedPageCopy, getPublishedPosts } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { t as tl } from "@/lib/content";
import { readingTime } from "@/lib/utils";
import { SectionHeader } from "@/components/layout/section-header";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export async function BlogTeaserSection() {
  const locale = await getLocale();
  const [copy, allPosts] = await Promise.all([
    getMergedPageCopy(),
    getPublishedPosts(),
  ]);
  const posts = allPosts.slice(0, 3);

  return (
    <section className="content-visibility-auto bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow={pickLocale(copy, "blog.eyebrow", locale)}
          title={pickLocale(copy, "blog.title", locale)}
          body={pickLocale(copy, "blog.body", locale)}
          className="mb-14"
        />

        <Stagger className="grid gap-8 md:grid-cols-3">
          {posts.map((post) => {
            const mins = readingTime(tl(post.content, locale));
            return (
              <StaggerItem key={post.id}>
                <Link href={`/blog/${post.slug}`} className="group block">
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
                    {post.category} · {mins}{" "}
                    {pickLocale(copy, "blog.minRead", locale)}
                  </p>
                  <h3 className="mt-3 font-display text-2xl leading-snug transition group-hover:text-gold">
                    {tl(post.title, locale)}
                  </h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {tl(post.excerpt, locale)}
                  </p>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
