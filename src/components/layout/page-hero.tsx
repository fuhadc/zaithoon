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
        "relative overflow-hidden bg-[#150e0c] px-6 pb-16 pt-36 lg:px-8 lg:pb-20 lg:pt-44",
        className
      )}
    >
      <div className="relative mx-auto max-w-7xl">
        {eyebrow && (
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-6 bg-gold/70" aria-hidden />
            <p className="text-[11px] tracking-[0.18em] text-[#faf8f5]/70 uppercase">
              {eyebrow}
            </p>
          </div>
        )}
        <h1 className="mt-0 max-w-3xl font-display text-4xl tracking-tight text-[#faf8f5] text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {body && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#faf8f5]/75 sm:text-lg">
            {body}
          </p>
        )}
      </div>
    </section>
  );
}
