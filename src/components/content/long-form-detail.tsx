import type { ReactNode } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { t as tl } from "@/lib/content";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { FaqSection } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { RichText, anchorId } from "@/components/content/rich-text";
import { MAX_FAQS, MAX_SECTIONS } from "@/constants/service-limits";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/seo/json-ld";
import type { LocalizedString, ServiceFact, ServiceFaq, ServiceSection } from "@/types";

export type LongFormLabels = {
  eyebrow: string;
  atAGlance: string;
  onThisPage: string;
  readGuide: string;
  faqEyebrow: string;
  faqTitle: string;
  faqBody: string;
  book: string;
};

export type LongFormItem = {
  slug: string;
  name: LocalizedString;
  shortDescription: LocalizedString;
  description: LocalizedString;
  image: string;
  summary?: LocalizedString;
  facts?: ServiceFact[];
  sections?: ServiceSection[];
  faqs?: ServiceFaq[];
};

/**
 * Shared layout for service and technology detail pages:
 * hero, at-a-glance summary, long-form sections with contents list, FAQs, CTA.
 */
export function LongFormDetail({
  item,
  locale,
  labels,
  breadcrumb,
  extraFacts = [],
  heading,
  intro,
  dentist,
}: {
  item: LongFormItem;
  locale: string;
  labels: LongFormLabels;
  breadcrumb: { name: string; url: string }[];
  /** Shown when the item has no facts of its own, e.g. a service duration. */
  extraFacts?: { label: string; value: string }[];
  /** H1 text. Defaults to the item name. */
  heading?: string;
  /** Opening sentence shown first under the H1 (what the page offers, and where). */
  intro?: string;
  /** Optional "Your dentist" box shown under the at-a-glance summary. */
  dentist?: ReactNode;
}) {
  const name = tl(item.name, locale);
  const sections = (item.sections ?? [])
    .filter((s) => tl(s.heading, locale).trim())
    .slice(0, MAX_SECTIONS);
  const faqs = (item.faqs ?? [])
    .filter((f) => tl(f.question, locale).trim())
    .slice(0, MAX_FAQS);
  const facts = item.facts?.length
    ? item.facts.map((f) => ({ label: tl(f.label, locale), value: tl(f.value, locale) }))
    : extraFacts;
  const summary = tl(item.summary ?? item.description, locale);
  const toc = sections.map((s, i) => ({
    id: anchorId(s.heading.en || s.heading.ar, i),
    heading: tl(s.heading, locale),
  }));

  const jsonLd = [
    breadcrumbJsonLd(breadcrumb),
    ...(faqs.length
      ? [
          faqJsonLd(
            faqs.map((f) => ({
              question: tl(f.question, locale),
              answer: tl(f.answer, locale),
            }))
          ),
        ]
      : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow={labels.eyebrow}
        title={heading ?? name}
        body={[intro, tl(item.shortDescription, locale)].filter(Boolean).join(" ")}
      />

      {/* Overview: image + at-a-glance summary */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-28">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] lg:col-span-7">
          <Image
            src={item.image}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 60vw"
            preload
            fetchPriority="high"
          />
        </div>
        <div className="lg:col-span-5">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-6 bg-gold" aria-hidden />
            <p className="text-[11px] tracking-[0.18em] text-muted uppercase">
              {labels.atAGlance}
            </p>
          </div>
          <p className="text-lg leading-relaxed text-foreground">{summary}</p>
          {facts.length > 0 && (
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-sm text-muted">{f.label}</dt>
                  <dd className="text-end text-sm font-medium text-foreground">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <div className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="gold" size="lg">
              <Link href="/book">{labels.book}</Link>
            </Button>
            {toc.length > 0 && (
              <Button asChild variant="outline" size="lg">
                <a href={`#${toc[0].id}`}>{labels.readGuide}</a>
              </Button>
            )}
          </div>
          {dentist}
        </div>
      </section>

      {/* Long-form content with table of contents */}
      {sections.length > 0 && (
        <section className="border-t border-border bg-background py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-8">
            <aside className="lg:col-span-4 xl:col-span-3">
              <details className="group rounded-2xl border border-border p-5 lg:hidden">
                <summary className="cursor-pointer list-none text-sm font-medium text-foreground">
                  {labels.onThisPage}
                </summary>
                <TocList items={toc} />
              </details>
              <nav aria-label={labels.onThisPage} className="sticky top-28 hidden lg:block">
                <p className="text-[11px] tracking-[0.18em] text-muted uppercase">
                  {labels.onThisPage}
                </p>
                <TocList items={toc} />
              </nav>
            </aside>

            <article className="lg:col-span-8 xl:col-span-8 xl:col-start-5">
              {sections.map((s, i) => (
                <section
                  key={toc[i].id}
                  id={toc[i].id}
                  className="scroll-mt-28 border-b border-border py-12 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <h2 className="font-display text-2xl leading-tight tracking-tight text-foreground text-balance sm:text-3xl">
                    {tl(s.heading, locale)}
                  </h2>
                  <RichText body={tl(s.body, locale)} className="mt-6" />
                </section>
              ))}
            </article>
          </div>
        </section>
      )}

      {/* Fallback for pages without long-form content yet */}
      {sections.length === 0 && item.summary && (
        <section className="mx-auto max-w-3xl px-6 pb-20 lg:px-8">
          <RichText body={tl(item.description, locale)} />
        </section>
      )}

      {faqs.length > 0 && (
        <FaqSection
          className="bg-cream dark:bg-card"
          copy={{
            eyebrow: labels.faqEyebrow,
            title: labels.faqTitle,
            body: labels.faqBody,
          }}
          items={faqs.map((f, i) => ({
            id: `${item.slug}-faq-${i}`,
            question: f.question,
            answer: f.answer,
            category: item.slug,
          }))}
        />
      )}

      <CtaBand />
    </>
  );
}

function TocList({ items }: { items: { id: string; heading: string }[] }) {
  return (
    <ol className="mt-4 space-y-1">
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className="flex gap-3 rounded-lg py-1.5 text-sm leading-snug text-muted transition-colors hover:text-gold"
          >
            <span className="w-5 shrink-0 tabular-nums text-gold/80">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span>{item.heading}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
