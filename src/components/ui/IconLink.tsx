import Link from "next/link";
import { cn } from "@/lib/utils";

interface IconLinkProps {
  href: string;
  label: string;
  tone?: "light" | "dark";
  className?: string;
}

export function IconLink({
  href,
  label,
  tone = "light",
  className,
}: IconLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-sm font-medium underline underline-offset-4 transition-colors duration-200",
        tone === "dark"
          ? "text-[var(--color-cream)] decoration-[var(--border-on-dark)] hover:text-[var(--color-orange)] hover:decoration-[var(--color-orange)]"
          : "text-[var(--color-forest)] decoration-[var(--border-strong)] hover:text-[var(--color-orange)] hover:decoration-[var(--color-orange)]",
        className,
      )}
    >
      <span>{label}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className="h-3.5 w-3.5 shrink-0 motion-safe:transition-transform motion-safe:duration-200 group-hover:translate-x-0.5"
      >
        <path
          d="M3 8h10m0 0L9 4m4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>
    </Link>
  );
}
