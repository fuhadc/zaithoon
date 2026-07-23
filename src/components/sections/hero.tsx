"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { CLINIC } from "@/constants/clinic";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { MouseParallax, Particles } from "@/components/motion/particles";
import heroMain from "../../../public/images/hero/hero-main.jpg";

export function HeroSection() {
  const t = useTranslations("hero");
  const reduceMotion = useReducedMotion();
  const wa = `https://wa.me/${CLINIC.whatsapp}`;
  const enter = (delay: number) =>
    reduceMotion
      ? undefined
      : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-chocolate noise-overlay">
      <div className="absolute inset-0">
        <Image
          src={heroMain}
          alt=""
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          quality={75}
          className="object-cover opacity-55"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-chocolate/70 via-chocolate/45 to-chocolate/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-chocolate/80 via-transparent to-chocolate/40" />
      </div>

      <Particles count={8} />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-24 pt-32 lg:justify-center lg:px-8 lg:pb-20">
        <MouseParallax intensity={12} className="max-w-3xl">
          <motion.p
            className="text-xs tracking-[0.4em] text-gold uppercase"
            {...enter(0.15)}
          >
            {CLINIC.shortName} · {t("eyebrow")}
          </motion.p>

          <motion.h1
            className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-warm-white text-balance sm:text-6xl lg:text-7xl"
            {...(reduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 28 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                })}
          >
            {t("headline")}
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-warm-white/75 sm:text-lg"
            {...enter(0.4)}
          >
            {t("subhead")}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-3"
            {...enter(0.55)}
          >
            <MagneticButton>
              <Button asChild variant="gold" size="lg">
                <Link href="/book">{t("book")}</Link>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="glass" size="lg" className="text-warm-white border-warm-white/20">
                <a href={wa} target="_blank" rel="noreferrer">
                  {t("whatsapp")}
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="outline" size="lg" className="border-warm-white/25 text-warm-white hover:border-gold hover:text-gold">
                <a href={`tel:${CLINIC.phone}`}>
                  <Phone size={16} />
                  {t("call")}
                </a>
              </Button>
            </MagneticButton>
          </motion.div>
        </MouseParallax>

        {!reduceMotion && (
          <motion.div
            className="absolute bottom-8 start-6 hidden items-center gap-3 text-xs tracking-[0.3em] text-warm-white/50 uppercase lg:flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <span className="h-10 w-px bg-gold/50" />
            {t("scroll")}
          </motion.div>
        )}
      </div>
    </section>
  );
}
