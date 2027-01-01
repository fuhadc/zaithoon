"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function LuxuryLoader() {
  const t = useTranslations("common");
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean | null>(null);

  useEffect(() => {
    if (reduceMotion) {
      setVisible(false);
      return;
    }
    const done = sessionStorage.getItem("zaytoon-loaded");
    if (done) {
      setVisible(false);
      return;
    }
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("zaytoon-loaded", "1");
    }, 900);
    return () => clearTimeout(timer);
  }, [reduceMotion]);

  if (visible !== true) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#150e0c]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/images/brand/logo-full.png"
                alt="Zaytoon Dental Clinic And Orthodontic Center"
                width={280}
                height={200}
                priority
                className="mx-auto h-16 w-auto object-contain sm:h-20"
              />
            </motion.div>
            <motion.p
              className="mt-6 text-xs tracking-[0.18em] text-[#faf8f5]/70 uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              {t("loading")}
            </motion.p>
            <motion.div
              className="mx-auto mt-6 h-px w-24 origin-center bg-gold/60"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
