import { getLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getPageCopy } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export async function CtaBand() {
  const locale = await getLocale();
  const copy = await getPageCopy("cta");

  return (
    <section className="content-visibility-auto relative overflow-hidden bg-[#150e0c] py-24 lg:py-28">
      <Reveal className="relative mx-auto max-w-2xl px-6 text-center lg:px-8">
        <h2 className="font-display text-3xl tracking-tight text-[#faf8f5] text-balance sm:text-5xl">
          {pickLocale(copy, "cta.title", locale)}
        </h2>
        <p className="mx-auto mt-5 max-w-lg leading-relaxed text-[#faf8f5]/65">
          {pickLocale(copy, "cta.body", locale)}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="gold" size="lg">
            <Link href="/book">{pickLocale(copy, "cta.book", locale)}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-[#faf8f5]/25 text-[#faf8f5] hover:border-[#faf8f5]/50 hover:bg-[#faf8f5]/5"
          >
            <Link href="/contact">{pickLocale(copy, "cta.contact", locale)}</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
