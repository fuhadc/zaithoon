import * as React from "react";
import { cn } from "@/lib/utils";

/* Keep light field surfaces in both themes for readable contrast */
const fieldBase =
  "flex w-full rounded-2xl border-2 border-[#b5a48f] bg-white text-sm text-[#150e0c] shadow-sm outline-none transition placeholder:text-[#6b5f54] focus:border-[#c4a574] focus:ring-2 focus:ring-[#c4a574]/35 dark:border-[#c4a574] dark:bg-[#f3eee6] dark:text-[#150e0c] dark:placeholder:text-[#6b5f54] dark:shadow-none dark:focus:border-[#d4bc94] dark:focus:ring-[#c4a574]/40";

export function Input({
  className,
  type,
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(fieldBase, "h-12 px-4", className)}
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
      className={cn(fieldBase, "min-h-32 px-4 py-3", className)}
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
      className={cn(
        "mb-2 block text-sm font-medium text-[#3d2b1f] dark:text-[#f3eee6]",
        className
      )}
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
    <select className={cn(fieldBase, "h-12 px-4", className)} {...props}>
      {children}
    </select>
  );
}
