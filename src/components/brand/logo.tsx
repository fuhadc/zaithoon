import Image from "next/image";
import { cn } from "@/lib/utils";

const ASSETS = {
  full: {
    light: "/images/brand/logo-full.png",
    dark: "/images/brand/logo-full-dark.png",
  },
  mark: {
    light: "/images/brand/logo-mark.png",
    dark: "/images/brand/logo-mark-dark.png",
  },
} as const;

type LogoTone = "light" | "dark";
type LogoVariant = "full" | "mark";

export function Logo({
  tone = "dark",
  variant = "full",
  className,
  priority = false,
}: {
  tone?: LogoTone;
  variant?: LogoVariant;
  className?: string;
  priority?: boolean;
}) {
  const src = ASSETS[variant][tone];
  const isMark = variant === "mark";

  return (
    <Image
      src={src}
      alt="Zaytoon Dental Clinic And Orthodontic Center"
      width={isMark ? 256 : 720}
      height={isMark ? 256 : 516}
      priority={priority}
      className={cn(
        "h-auto w-auto select-none",
        isMark ? "aspect-square" : "aspect-[720/516]",
        className
      )}
      sizes={isMark ? "64px" : "(max-width: 640px) 160px, 200px"}
    />
  );
}

/** Compact header lockup: mark + wordmark text for flexible light/dark. */
export function LogoLockup({
  tone = "dark",
  className,
  showSubtitle = true,
}: {
  tone?: LogoTone;
  className?: string;
  showSubtitle?: boolean;
}) {
  const text =
    tone === "light" ? "text-warm-white" : "text-foreground";
  const muted =
    tone === "light" ? "text-warm-white/55" : "text-muted";

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Logo variant="mark" tone={tone} className="size-9 sm:size-10" priority />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[15px] tracking-[0.18em] uppercase sm:text-base",
            text
          )}
        >
          Zaytoon
        </span>
        {showSubtitle && (
          <span
            className={cn(
              "mt-1 hidden text-[8px] tracking-[0.22em] uppercase sm:block",
              muted
            )}
          >
            Dental & Orthodontic
          </span>
        )}
      </span>
    </span>
  );
}
