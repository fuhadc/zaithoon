"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[#150e0c] text-[#faf8f5] hover:bg-[#3d2b1f] dark:bg-[#f3eee6] dark:text-[#150e0c] dark:hover:bg-white",
        gold: "bg-gold text-[#150e0c] hover:bg-gold-light",
        outline:
          "border border-[#3d2b1f]/30 bg-transparent text-foreground hover:border-[#3d2b1f]/55 hover:bg-[#e8dfd3]/50 dark:border-white/30 dark:hover:border-white/50 dark:hover:bg-white/8",
        ghost:
          "text-foreground hover:bg-[#e8dfd3]/60 dark:hover:bg-white/10",
        glass:
          "border border-[#faf8f5]/30 bg-[#faf8f5]/12 text-[#faf8f5] backdrop-blur-sm hover:bg-[#faf8f5]/20",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function getSingleElement(children: React.ReactNode) {
  const elements = React.Children.toArray(children).filter(React.isValidElement);
  return elements.length === 1 ? elements[0] : null;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size, className }));

    if (asChild) {
      const child = getSingleElement(children);
      if (child) {
        const childProps = child.props as {
          className?: string;
          ref?: React.Ref<unknown>;
        };
        return React.cloneElement(child as React.ReactElement<Record<string, unknown>>, {
          ...props,
          className: cn(classes, childProps.className),
          ref: ref ?? childProps.ref,
        });
      }
    }

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
