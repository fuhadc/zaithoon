import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({
  className,
  type,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-2xl border border-border bg-warm-white/80 px-4 text-sm text-foreground outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20 dark:bg-card",
        className
      )}
      {...props}
    />
  );
}

export function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-32 w-full rounded-2xl border border-border bg-warm-white/80 px-4 py-3 text-sm text-foreground outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20 dark:bg-card",
        className
      )}
      {...props}
    />
  );
}

export function Label({
  className,
  ...props
}: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("mb-2 block text-sm text-muted", className)}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: React.ComponentProps<"select">) {
  return (
    <select
      className={cn(
        "flex h-12 w-full rounded-2xl border border-border bg-warm-white/80 px-4 text-sm text-foreground outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20 dark:bg-card",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
