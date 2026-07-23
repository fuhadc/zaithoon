import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  body,
  align = "start",
  className,
  light,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "start" | "center";
  className?: string;
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "text-xs tracking-[0.3em] uppercase",
          light ? "text-gold-light" : "text-gold"
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 font-display text-3xl leading-tight tracking-tight text-balance sm:text-4xl lg:text-5xl",
          light ? "text-warm-white" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {body && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            light ? "text-warm-white/70" : "text-muted"
          )}
        >
          {body}
        </p>
      )}
    </div>
  );
}
