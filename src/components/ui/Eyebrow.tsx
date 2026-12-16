import { cn } from "@/lib/utils";

interface EyebrowProps {
  label: string;
  index?: string;
  tone?: "light" | "dark";
  className?: string;
}

export function Eyebrow({
  label,
  index,
  tone = "light",
  className,
}: EyebrowProps) {
  return (
    <div
      className={cn(
        "type-label inline-flex items-center gap-2.5",
        tone === "dark"
          ? "text-[var(--text-on-dark-muted)]"
          : "text-[var(--text-muted)]",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 shrink-0 bg-[var(--color-orange)]"
      />
      {index ? (
        <span
          className={cn(
            "tabular-nums",
            tone === "dark"
              ? "text-[var(--text-on-dark-accent)]"
              : "text-[var(--text-accent)]",
          )}
        >
          {index}
        </span>
      ) : null}
      <span>{label}</span>
    </div>
  );
}
