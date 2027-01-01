function sanitizeMapUrl(raw: string): string {
  if (!raw) return "";
  const match = raw.match(/src=["']([^"']+)["']/);
  if (match) return match[1];
  return raw.trim();
}

export function LazyMapEmbed({
  mapEmbedUrl,
  className = "h-80 lg:h-[420px]",
}: {
  mapEmbedUrl: string;
  className?: string;
}) {
  const cleanUrl = sanitizeMapUrl(mapEmbedUrl);

  return (
    <div className={`w-full bg-soft-beige/40 ${className}`}>
      {cleanUrl ? (
        <iframe
          title="Zaytoon Dental Clinic And Orthodontic Center location in Al Amerat, Muscat"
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
