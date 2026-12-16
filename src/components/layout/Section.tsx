import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionTone = "cream" | "paper" | "forest";

interface SectionProps {
  children: ReactNode;
  id?: string;
  tone?: SectionTone;
  bordered?: boolean;
  className?: string;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  cream: "bg-[var(--bg-main)] text-[var(--text-primary)]",
  paper: "bg-[var(--bg-secondary)] text-[var(--text-primary)]",
  forest: "bg-[var(--bg-dark)] text-[var(--text-on-dark)]",
};

export function Section({
  children,
  id,
  tone = "cream",
  bordered = false,
  className,
}: SectionProps) {
  const borderClass = bordered
    ? tone === "forest"
      ? "border-t border-[var(--border-on-dark)]"
      : "border-t border-[var(--border-subtle)]"
    : "";

  return (
    <section
      id={id}
      className={cn(
        "overflow-x-clip py-16 sm:py-20 lg:py-24",
        TONE_CLASSES[tone],
        borderClass,
        className,
      )}
    >
      {children}
    </section>
  );
}
