import Image from "next/image";
import { cn } from "@/lib/utils";

const ASSETS = {
  full: {
    light: "/images/brand/logo-full.png",
    dark: "/images/brand/logo-full-dark.png",
  },
  fullSm: {
    light: "/images/brand/logo-full-sm.png",
    dark: "/images/brand/logo-full-dark-sm.png",
  },
  mark: {
    light: "/images/brand/logo-mark.png",
    dark: "/images/brand/logo-mark-dark.png",
  },
} as const;

type Tone = "light" | "dark";
type Variant = "full" | "mark" | "lockup";

export function Logo({
  tone = "dark",
  variant = "lockup",
  className,
  priority = false,
}: {
  tone?: Tone;
  variant?: Variant;
  className?: string;
  priority?: boolean;
}) {
  if (variant === "mark") {
    return (
      <Image
        src={ASSETS.mark[tone]}
        alt="Zaytoon Dental Clinic And Orthodontic Center"
        width={40}
        height={40}
        priority={priority}
        className={cn("size-9 object-contain sm:size-10", className)}
      />
    );
  }

  if (variant === "full") {
    return (
      <Image
        src={ASSETS.full[tone]}
        alt="Zaytoon Dental Clinic And Orthodontic Center"
        width={220}
        height={157}
        priority={priority}
        className={cn("h-12 w-auto object-contain sm:h-14", className)}
      />
    );
  }

  // Compact lockup: mark + wordmark (adapts better in the header)
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src={ASSETS.mark[tone]}
        alt="Zaytoon Dental Clinic And Orthodontic Center"
        width={40}
        height={40}
        priority={priority}
        className="size-9 object-contain sm:size-10"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[15px] font-semibold tracking-[0.14em] uppercase sm:text-base",
            // Absolute colors — warm-white/chocolate tokens invert in .dark
            tone === "light" ? "text-[#faf8f5]" : "text-[#150e0c]"
          )}
        >
          Zaytoon
        </span>
        <span
          className={cn(
            "mt-1 text-[8px] tracking-[0.18em] uppercase sm:text-[9px]",
            tone === "light" ? "text-[#faf8f5]/90" : "text-[#5c5048]"
          )}
        >
          Dental & Orthodontic
        </span>
      </span>
    </span>
  );
}
