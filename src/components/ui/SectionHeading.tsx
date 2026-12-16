import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  eyebrow?: string;
  index?: string;
  title: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  tone?: "light" | "dark";
  className?: string;
}

const HEADING_SCALE: Record<"h1" | "h2" | "h3", string> = {
  h1: "type-page",
  h2: "type-section",
  h3: "type-subhead",
};

export function SectionHeading({
  eyebrow,
  index,
  title,
  description,
  as = "h2",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;

  return (
    <div className={cn("max-w-3xl space-y-4", className)}>
      {eyebrow ? (
        <Eyebrow label={eyebrow} index={index} tone={tone} />
      ) : null}
      <HeadingTag
        className={cn(
          HEADING_SCALE[as],
          tone === "dark"
            ? "text-[var(--text-on-dark)]"
            : "text-[var(--text-primary)]",
        )}
      >
        {title}
      </HeadingTag>
      {description ? (
        <p
          className={cn(
            "type-body max-w-2xl",
            tone === "dark"
              ? "text-[var(--text-on-dark-muted)]"
              : "text-[var(--text-muted)]",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
