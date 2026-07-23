"use client";

import { useEffect, useRef, useState } from "react";
import { CLINIC } from "@/constants/clinic";

export function LazyMapEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!("IntersectionObserver" in window)) {
      setShow(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="h-80 w-full bg-soft-beige/40 lg:h-[420px]"
    >
      {show ? (
        <iframe
          title="Zaytoon Dental location"
          src={CLINIC.mapEmbedUrl}
          className="h-full w-full grayscale-[30%] contrast-110"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : null}
    </div>
  );
}
