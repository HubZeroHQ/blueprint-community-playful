import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/cn";

/**
 * Commonry's Interaction Language, expressed once.
 *
 * Every interactive control lifts a little on hover and presses back down on
 * active, on a spring curve. The movement is small and quick — the Playful
 * language earns warmth through frequent small responses rather than long
 * animations — and it is a transform, so it costs nothing to run.
 */
const button = cva(
  [
    "inline-flex items-center justify-center gap-2 rounded-pill font-semibold",
    "whitespace-nowrap transition-[transform,background-color,color,box-shadow]",
    "duration-[var(--duration-fast)] ease-[var(--ease-spring)]",
    "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
    "motion-reduce:transform-none",
    "disabled:pointer-events-none disabled:opacity-55",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-grape text-white shadow-lift hover:bg-grape-deep hover:shadow-lift-hover",
        outline:
          "border-2 border-edge-strong bg-surface text-ink hover:border-grape hover:text-grape",
        ghost: "text-ink hover:bg-paper-deep",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-[0.95rem]",
        lg: "h-13 px-7 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

type ButtonVariants = VariantProps<typeof button>;

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonVariants {}

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={cn(button({ variant, size }), className)} {...props}>
      {children}
    </button>
  );
}

interface ButtonLinkProps
  extends Omit<ComponentProps<typeof Link>, "children">,
    ButtonVariants {
  children: ReactNode;
}

/** The same control as a navigation link, so a link is never faked as a button. */
export function ButtonLink({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link className={cn(button({ variant, size }), className)} {...props}>
      {children}
    </Link>
  );
}
