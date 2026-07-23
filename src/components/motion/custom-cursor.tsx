"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 400, damping: 35 });
  const springY = useSpring(y, { stiffness: 400, damping: 35 });

  useEffect(() => {
    if (reduceMotion) return;

    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let attached = false;
    const cleanupFns: Array<() => void> = [];

    const enable = () => {
      if (attached) return;
      attached = true;
      setEnabled(true);
      document.documentElement.classList.add("custom-cursor-active");

      const move = (e: MouseEvent) => {
        x.set(e.clientX);
        y.set(e.clientY);
      };
      const over = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        setHovering(!!target?.closest("a, button, [data-cursor='hover']"));
      };

      window.addEventListener("mousemove", move, { passive: true });
      window.addEventListener("mouseover", over, { passive: true });

      cleanupFns.push(() => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseover", over);
        document.documentElement.classList.remove("custom-cursor-active");
      });
    };

    // Defer until idle so LCP / hydration aren't competing with cursor springs
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(enable, { timeout: 1800 });
    } else {
      timeoutId = setTimeout(enable, 600);
    }

    const onMq = () => {
      if (!mq.matches) {
        setEnabled(false);
        document.documentElement.classList.remove("custom-cursor-active");
      }
    };
    mq.addEventListener("change", onMq);

    return () => {
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) clearTimeout(timeoutId);
      mq.removeEventListener("change", onMq);
      cleanupFns.forEach((fn) => fn());
    };
  }, [reduceMotion, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[90] mix-blend-difference"
      style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
    >
      <motion.div
        className="rounded-full border border-warm-white bg-warm-white/20"
        animate={{
          width: hovering ? 48 : 14,
          height: hovering ? 48 : 14,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      />
    </motion.div>
  );
}
