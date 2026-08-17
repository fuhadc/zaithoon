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
      <div
        className={cn(
          "mb-5 flex items-center gap-3",
          align === "center" && "justify-center"
        )}
      >
        <span
          className={cn("h-px w-6 shrink-0", light ? "bg-gold/70" : "bg-gold")}
          aria-hidden
        />
        <p
          className={cn(
            "text-[11px] tracking-[0.18em] uppercase",
            light ? "text-[#faf8f5]/70" : "text-muted"
          )}
        >
          {eyebrow}
        </p>
      </div>
      <h2
        className={cn(
          "font-display text-3xl leading-[1.15] tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]",
          light ? "text-[#faf8f5]" : "text-foreground"
        )}
      >
        {title}
      </h2>
      {body && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            light ? "text-[#faf8f5]/75" : "text-muted"
          )}
        >
          {body}
        </p>
      )}
    </div>
  );
}
