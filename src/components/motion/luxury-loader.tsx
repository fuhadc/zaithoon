"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

export function LuxuryLoader() {
  const t = useTranslations("common");
  const reduceMotion = useReducedMotion();
  // null until mount — avoids blocking LCP for return visits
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-chocolate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="text-center">
            <motion.p
              className="font-display text-3xl tracking-[0.35em] text-gold uppercase sm:text-4xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {t("loading")}
            </motion.p>
            <motion.div
              className="mx-auto mt-8 h-px w-24 origin-center bg-gold/60"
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
