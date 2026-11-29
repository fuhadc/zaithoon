"use client";

import { useEffect, useRef, useState } from "react";

function sanitizeMapUrl(raw: string): string {
  if (!raw) return "";
  const match = raw.match(/src=["']([^"']+)["']/);
  if (match) return match[1];
  return raw.trim();
}

export function LazyMapEmbed({ mapEmbedUrl }: { mapEmbedUrl: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const cleanUrl = sanitizeMapUrl(mapEmbedUrl);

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
      {show && cleanUrl ? (
        <iframe
          title="Zaytoon Dental location"
          src={cleanUrl}
          className="h-full w-full grayscale-[15%] contrast-105 border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : null}
    </div>
  );
}
