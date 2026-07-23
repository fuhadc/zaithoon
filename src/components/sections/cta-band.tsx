import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export async function CtaBand() {
  const t = await getTranslations("cta");

  return (
    <section className="content-visibility-auto relative overflow-hidden bg-chocolate py-24 noise-overlay lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,165,116,0.18),transparent_60%)]" />
      <Reveal className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <h2 className="font-display text-3xl tracking-tight text-warm-white text-balance sm:text-5xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-warm-white/70 leading-relaxed">
          {t("body")}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="gold" size="lg">
            <Link href="/book">{t("book")}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-warm-white/25 text-warm-white hover:border-gold hover:text-gold"
          >
            <Link href="/contact">{t("contact")}</Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
