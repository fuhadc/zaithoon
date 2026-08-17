"use client";

import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [fallbackVisible, setFallbackVisible] = useState(false);
  const ref = useRef(null);
  // Generous root — avoid stuck opacity:0 when IO misses (content-visibility, odd viewports)
  const inView = useInView(ref, { once: true, amount: 0.05, margin: "120px 0px" });

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted || reduceMotion) return;
    const id = window.setTimeout(() => setFallbackVisible(true), 900);
    return () => window.clearTimeout(id);
  }, [mounted, reduceMotion]);

  // Keep DOM structure stable for hydration; skip motion until mounted.
  if (!mounted || reduceMotion) {
    return <div className={cn(className)}>{children}</div>;
  }

  const show = inView || fallbackVisible;

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial="hidden"
      animate={show ? "visible" : "hidden"}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [fallbackVisible, setFallbackVisible] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05, margin: "120px 0px" });

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted || reduceMotion) return;
    const id = window.setTimeout(() => setFallbackVisible(true), 900);
    return () => window.clearTimeout(id);
  }, [mounted, reduceMotion]);

  if (!mounted || reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const show = inView || fallbackVisible;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={show ? "visible" : "hidden"}
      variants={{
        visible: { transition: { staggerChildren: 0.12 } },
        hidden: {},
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted || reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
