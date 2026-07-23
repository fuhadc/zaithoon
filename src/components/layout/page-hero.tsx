import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  body,
  className,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-chocolate px-6 pb-16 pt-36 noise-overlay lg:px-8 lg:pb-20 lg:pt-44",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,165,116,0.15),transparent_50%)]" />
      <div className="relative mx-auto max-w-7xl">
        {eyebrow && (
          <p className="text-xs tracking-[0.35em] text-gold uppercase">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-4 max-w-3xl font-display text-4xl tracking-tight text-warm-white text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {body && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-warm-white/70 sm:text-lg">
            {body}
          </p>
        )}
      </div>
    </section>
  );
}
