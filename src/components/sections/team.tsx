import { getLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { getMergedPageCopy, getDoctors } from "@/lib/content/db";
import { pickLocale } from "@/lib/content/page-defaults";
import { t as tl } from "@/lib/content";
import { doctorPath, realDoctors } from "@/lib/content/doctor-links";
import { SectionHeader } from "@/components/layout/section-header";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export async function TeamSection() {
  const locale = await getLocale();
  const [copy, doctors] = await Promise.all([
    getMergedPageCopy(),
    getDoctors(),
  ]);

  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          eyebrow={pickLocale(copy, "team.eyebrow", locale)}
          title={pickLocale(copy, "team.title", locale)}
          body={pickLocale(copy, "team.body", locale)}
          className="mb-14"
        />

        <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {realDoctors(doctors).map((doctor) => (
            <StaggerItem key={doctor.id}>
              <Link href={doctorPath(doctor)} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src={doctor.image}
                    alt={tl(doctor.name, locale)}
                    fill
                    className="object-cover transition duration-500 group-hover:opacity-95"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#150e0c]/75 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-display text-xl text-[#faf8f5]">
                      {tl(doctor.name, locale)}
                    </p>
                    <p className="mt-1 text-sm text-[#faf8f5]/65">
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
