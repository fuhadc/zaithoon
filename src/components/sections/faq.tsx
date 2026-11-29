"use client";

import { useLocale } from "next-intl";
import { t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/reveal";
import type { FaqItem } from "@/types";
import { cn } from "@/lib/utils";

export type FaqSectionCopy = {
  eyebrow: string;
  title: string;
  body: string;
};

export function FaqSection({
  limit,
  copy,
  items,
  className,
}: {
  className?: string;
  limit?: number;
  copy: FaqSectionCopy;
  items: FaqItem[];
}) {
  const locale = useLocale();
  const list = limit ? items.slice(0, limit) : items;

  return (
    <section
      id="faq"
      className={cn("content-visibility-auto bg-background py-24 lg:py-32", className)}
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          <SectionHeader
            eyebrow={copy.eyebrow}
            title={copy.title}
            body={copy.body}
          />
        </Reveal>
        <Reveal className="lg:col-span-7" delay={0.1}>
          <Accordion type="single" collapsible className="w-full">
            {list.map((item) => (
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
