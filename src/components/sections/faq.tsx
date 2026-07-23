"use client";

import { useLocale, useTranslations } from "next-intl";
import { faqs, t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/reveal";

export function FaqSection({ limit }: { limit?: number }) {
  const t = useTranslations("faq");
  const locale = useLocale();
  const items = limit ? faqs.slice(0, limit) : faqs;

  return (
    <section className="content-visibility-auto bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            body={t("body")}
          />
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {items.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>
                  {tl(item.question, locale)}
                </AccordionTrigger>
                <AccordionContent>{tl(item.answer, locale)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
