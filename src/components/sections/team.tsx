import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getDoctors } from "@/lib/content/db";
import { t as tl } from "@/lib/content";
import { SectionHeader } from "@/components/layout/section-header";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export async function TeamSection() {
  const locale = await getLocale();
  const t = await getTranslations("team");

  const doctors = await getDoctors();

  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          body={t("body")}
          className="mb-14"
        />

        <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <StaggerItem key={doctor.id}>
              <Link href={`/doctors/${doctor.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem]">
                  <Image
                    src={doctor.image}
                    alt={tl(doctor.name, locale)}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-chocolate/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-display text-xl text-warm-white">
                      {tl(doctor.name, locale)}
                    </p>
                    <p className="mt-1 text-sm text-gold-light">
                      {tl(doctor.specialty, locale)}
                    </p>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
