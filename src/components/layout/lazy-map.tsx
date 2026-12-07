function sanitizeMapUrl(raw: string): string {
  if (!raw) return "";
  const match = raw.match(/src=["']([^"']+)["']/);
  if (match) return match[1];
  return raw.trim();
}

export function LazyMapEmbed({ mapEmbedUrl }: { mapEmbedUrl: string }) {
  const cleanUrl = sanitizeMapUrl(mapEmbedUrl);

  return (
    <div className="h-80 w-full bg-soft-beige/40 lg:h-[420px]">
      {cleanUrl ? (
        <iframe
          title="Zaytoon Dental & Orthodontic Center location in Al Amerat, Muscat"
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
