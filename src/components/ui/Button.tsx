import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "secondary-on-dark" | "text" | "on-dark";
type ButtonSize = "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  type?: never;
  disabled?: never;
  onClick?: () => void;
}

interface NativeButtonProps extends BaseProps {
  href?: never;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
}

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-forest)] text-[var(--color-cream)] border border-[var(--color-forest)] hover:bg-[#153728] hover:border-[#153728] active:bg-[#102b1f]",
  secondary:
    "bg-transparent text-[var(--color-forest)] border border-[var(--color-forest)] hover:bg-[var(--color-forest)] hover:text-[var(--color-cream)] active:bg-[#153728]",
  "secondary-on-dark":
    "bg-transparent text-[var(--color-cream)] border border-[var(--border-on-dark)] hover:border-[var(--color-cream)] hover:bg-[var(--color-cream)] hover:text-[var(--color-forest)]",
  text:
    "bg-transparent text-[var(--color-forest)] border border-transparent px-0 hover:text-[var(--color-orange)] underline underline-offset-4 decoration-[var(--border-strong)] hover:decoration-[var(--color-orange)]",
  "on-dark":
    "bg-[var(--color-orange)] text-[#16201B] border border-[var(--color-orange)] hover:bg-[#d9742b] hover:border-[#d9742b] active:bg-[#c56622]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 py-2.5 text-sm",
  lg: "min-h-12 px-6 py-3 text-base",
};

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 shrink-0 motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-x-0.5"
    >
      <path
        d="M3 8h10m0 0L9 4m4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  withArrow = false,
  className,
  ...rest
}: ButtonProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-medium tracking-[-0.01em] transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
    SIZE_CLASSES[size],
    variant === "text" ? "px-0" : "",
    VARIANT_CLASSES[variant],
    className,
  );

  if ("href" in rest && typeof rest.href === "string") {
    return (
      <Link href={rest.href} className={classes} onClick={rest.onClick}>
        <span>{children}</span>
        {withArrow ? <ArrowIcon /> : null}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      disabled={rest.disabled}
      onClick={rest.onClick}
      className={classes}
    >
      <span>{children}</span>
      {withArrow ? <ArrowIcon /> : null}
    </button>
  );
}
