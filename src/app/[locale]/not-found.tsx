import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default async function NotFound() {
  const t = await getTranslations("common");

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-xs tracking-[0.18em] text-gold uppercase">404</p>
      <h1 className="mt-4 font-display text-4xl text-foreground">
        {t("notFoundTitle")}
      </h1>
      <p className="mt-3 max-w-md text-muted">{t("notFoundBody")}</p>
      <Button asChild variant="gold" className="mt-8">
        <Link href="/">{t("notFoundCta")}</Link>
      </Button>
    </div>
  );
}
