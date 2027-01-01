import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export type HeroCopy = {
  /** H1, first line */
  headline: string;
  /** H1, second line in gold */
  headlineAccent: string;
  /** Paragraph under the H1 */
  subhead: string;
  /** Primary button */
  book: string;
  /** Secondary button */
  treatments: string;
};

type WallImage = {
  src: string;
  position: string;
  alt: { en: string; ar: string };
};

/* Three columns for the drifting photo wall (decorative, with descriptive alt on primary set). */
const WALL: WallImage[][] = [
  [
    {
      src: "/images/hero-wall/waiting-room.jpg",
      position: "50% 60%",
      alt: {
        en: "Patient waiting lounge at Zaytoon Dental in Al Amerat, Muscat",
        ar: "صالة انتظار المرضى في مركز زيتون في العامرات، مسقط",
      },
    },
    {
      src: "/images/hero-wall/doctor-loupes.jpg",
      position: "50% 30%",
      alt: {
        en: "Dentist using clinical magnification loupes at Zaytoon Dental",
        ar: "طبيب أسنان يستخدم عدسات التكبير في مركز زيتون",
      },
    },
    {
      src: "/images/hero-wall/3d-scanner.jpg",
      position: "50% 35%",
      alt: {
        en: "3D intraoral dental scanner at Zaytoon Dental in Al Amerat",
        ar: "الماسح الفموي ثلاثي الأبعاد في مركز زيتون في العامرات",
      },
    },
    {
      src: "/images/hero-wall/doctor-wide.jpg",
      position: "50% 40%",
      alt: {
        en: "",
        ar: "",
      },
    },
  ],
  [
    {
      src: "/images/hero-wall/before-after.jpg",
      position: "50% 45%",
      alt: {
        en: "",
        ar: "",
      },
    },
    {
      src: "/images/hero-wall/reception.jpg",
      position: "50% 45%",
      alt: {
        en: "Reception desk at Zaytoon Dental Clinic And Orthodontic Center, Al Amerat",
        ar: "مكتب الاستقبال في مركز زيتون لطب الأسنان والتقويم، العامرات",
      },
    },
    {
      src: "/images/hero-wall/xray.jpg",
      position: "45% 50%",
      alt: {
        en: "",
        ar: "",
      },
    },
    {
      src: "/images/hero-wall/doctor-patient.jpg",
      position: "50% 40%",
      alt: {
        en: "Dental consultation with a patient at Zaytoon Dental, Muscat",
        ar: "استشارة طبية مع مريض في مركز زيتون، مسقط",
      },
    },
  ],
  [
    {
      src: "/images/hero-wall/braces.jpg",
      position: "50% 50%",
      alt: {
        en: "",
        ar: "",
      },
    },
    {
      src: "/images/hero-wall/doctor-at-work.jpg",
      position: "50% 35%",
      alt: {
        en: "",
        ar: "",
      },
    },
    {
      src: "/images/hero-wall/treatment-room.jpg",
      position: "50% 50%",
      alt: {
        en: "Treatment room at Zaytoon Dental in Al Amerat, Muscat",
        ar: "غرفة العلاج في مركز زيتون في العامرات، مسقط",
      },
    },
    {
      src: "/images/hero-wall/doctor-closeup.jpg",
      position: "50% 40%",
      alt: {
        en: "",
        ar: "",
      },
    },
  ],
];

function WallColumn({
  images,
  direction,
  offset,
  locale,
}: {
  images: WallImage[];
  direction: "up" | "down";
  offset?: boolean;
  locale: string;
}) {
  // The list is doubled so the 0 to -50% loop is seamless.
  const loop = [...images, ...images];
  return (
    <div className={cn("min-w-0 flex-1", offset && "-mt-[110px] md:-mt-[220px]")}>
      <div className={cn("zt-track", direction === "up" ? "zt-up" : "zt-down")}>
        {loop.map((img, i) => {
          const isClone = i >= images.length;
          const alt = isClone ? "" : locale === "ar" ? img.alt.ar : img.alt.en;
          return (
            <div key={`${img.src}-${i}`} className="pb-3.5 md:pb-8">
              <div className="relative h-[210px] overflow-hidden rounded-[20px] bg-[#E2D8C8] md:h-[380px] md:rounded-[32px] dark:bg-[#3a2e25]">
                <Image
                  src={img.src}
                  alt={alt}
                  fill
                  sizes="(max-width: 760px) 55vw, 38vw"
                  className="object-cover"
                  style={{ objectPosition: img.position }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Homepage hero: centred copy over a tilted, slowly drifting photo wall.
 * Colours: cream #F6F1E9, dark brown #2A2119, gold #9A7840, body #4A3F33, border #E2D8C8.
 * The wall stands still when the visitor prefers reduced motion (see .zt-track in globals.css).
 */
export function HeroSection({ copy, locale }: { copy: HeroCopy; locale: string }) {
  const isAr = locale === "ar";

  return (
    <section
      className={cn(
        "zt-hero relative min-h-[1040px] overflow-hidden bg-[rgb(var(--zt-bg))] text-[#2A2119] md:min-h-[1240px] dark:text-[#faf8f5]",
        !isAr && "font-[family-name:var(--font-jakarta)]"
      )}
    >
      {/* Photo wall */}
      <div
        aria-hidden="true"
        className="absolute top-[650px] left-[-30%] flex h-[1600px] w-[160%] origin-top rotate-[-8deg] gap-3.5 md:top-[460px] md:left-[-8%] md:w-[116%] md:rotate-[-7deg] md:gap-8"
      >
        <WallColumn images={WALL[0]} direction="up" locale={locale} />
        <WallColumn images={WALL[1]} direction="down" offset locale={locale} />
        <WallColumn images={WALL[2]} direction="up" locale={locale} />
      </div>

      {/* Cream wash: solid over the copy, fading out over the wall */}
      <div aria-hidden="true" className="zt-wash pointer-events-none absolute inset-0" />
      {/* Softer corners, then the bottom fade into the next section (on top, so it ends in the page colour) */}
      <div aria-hidden="true" className="zt-corners pointer-events-none absolute inset-x-0 bottom-0 h-[700px]" />
      <div aria-hidden="true" className="zt-fade pointer-events-none absolute inset-x-0 bottom-0 h-[180px] md:h-[460px]" />

      {/* Copy */}
      <div className="relative mx-auto flex max-w-[1040px] flex-col items-center gap-[18px] px-5 pt-[120px] text-center md:gap-[26px] md:px-[clamp(16px,4vw,48px)] md:pt-[200px]">
        <h1
          className={cn(
            "m-0 text-[38px] leading-[1.05] font-extrabold tracking-[-0.035em] md:text-[clamp(52px,6.4vw,92px)] md:leading-[1.02] md:tracking-[-0.04em]",
            isAr && "tracking-normal md:tracking-normal leading-[1.25] md:leading-[1.2]"
          )}
        >
          {copy.headline}
          <br />
          <span className="text-[#9A7840] dark:text-[#c4a574]">{copy.headlineAccent}</span>
        </h1>

        <p className="m-0 max-w-[640px] text-[17px] leading-[1.55] text-[#4A3F33] md:text-[21px] md:leading-[1.6] dark:text-[#d9cdbf]">
          {copy.subhead}
        </p>

        <div className="flex w-full flex-col items-stretch gap-3 pt-1 md:w-auto md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-4 md:pt-2">
          <Link
            href="/book"
            className="inline-flex items-center justify-center gap-3 rounded-[10px] bg-[#2A2119] px-5 py-[17px] text-[17px] font-bold text-white transition-colors hover:bg-[#3d2f24] md:px-[30px] md:py-5 md:text-lg dark:bg-[#c4a574] dark:text-[#150e0c] dark:hover:bg-[#d4bc94]"
          >
            {copy.book}
            <ArrowRight aria-hidden="true" size={18} strokeWidth={2.2} className="rtl:rotate-180" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-[10px] bg-white px-5 py-[17px] text-[17px] font-bold text-[#2A2119] shadow-[0_8px_24px_rgba(42,33,25,0.08)] transition-colors hover:text-[#8A6A3A] md:px-[30px] md:py-5 md:text-lg dark:bg-[#241c16] dark:text-[#faf8f5]"
          >
            {copy.treatments}
          </Link>
        </div>
      </div>
    </section>
  );
}
