"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import heroMain from "../../../public/images/hero/hero-main.jpg";

export type HeroCopy = {
  eyebrow: string;
  headline: string;
  subhead: string;
  book: string;
  whatsapp: string;
  scroll: string;
  imageAlt: string;
};

export function HeroSection({
  copy,
  whatsapp,
}: {
  copy: HeroCopy;
  whatsapp: string;
}) {
  const reduceMotion = useReducedMotion();
  const [ready, setReady] = useState(false);
  const wa = `https://wa.me/${whatsapp}`;

  useEffect(() => setReady(true), []);

  const enter = (delay: number) =>
    !ready || reduceMotion
      ? undefined
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#150e0c]">
      <div className="absolute inset-0">
        <Image
          src={heroMain}
          alt={copy.imageAlt}
          fill
          preload
          fetchPriority="high"
          placeholder="blur"
          quality={75}
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#150e0c]/75 via-[#150e0c]/40 to-[#150e0c]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#150e0c]/70 via-transparent to-[#150e0c]/25" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-24 pt-32 lg:justify-center lg:px-8 lg:pb-20">
        <div className="max-w-3xl">
          <motion.div className="flex items-center gap-3" {...enter(0.12)}>
            <span className="h-px w-6 bg-gold/80" aria-hidden />
            <p className="text-[11px] tracking-[0.18em] text-[#faf8f5]/65 uppercase">
              {copy.eyebrow}
            </p>
          </motion.div>

          <motion.h1
            className="mt-6 font-display text-4xl leading-[1.05] tracking-tight text-[#faf8f5] text-balance sm:text-6xl lg:text-[4.25rem]"
            {...(!ready || reduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 22 },
                  animate: { opacity: 1, y: 0 },
                  transition: {
                    delay: 0.22,
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  },
                })}
          >
            {copy.headline}
          </motion.h1>

          <motion.p
            className="mt-6 max-w-lg text-base leading-relaxed text-[#faf8f5]/72 sm:text-lg"
            {...enter(0.38)}
          >
            {copy.subhead}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-3"
            {...enter(0.5)}
          >
            <Button asChild variant="gold" size="lg">
              <Link href="/book">{copy.book}</Link>
            </Button>
            <Button
              asChild
              variant="glass"
              size="lg"
              className="border-[#faf8f5]/20 text-[#faf8f5]"
            >
              <a href={wa} target="_blank" rel="noreferrer">
                {copy.whatsapp}
              </a>
            </Button>
          </motion.div>
        </div>

        {ready && !reduceMotion && (
          <motion.div
            className="absolute bottom-8 start-6 hidden items-center gap-3 text-[11px] tracking-[0.18em] text-[#faf8f5]/45 uppercase lg:flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
          >
            <span className="h-8 w-px bg-[#faf8f5]/30" />
            {copy.scroll}
          </motion.div>
        )}
      </div>
    </section>
  );
}
