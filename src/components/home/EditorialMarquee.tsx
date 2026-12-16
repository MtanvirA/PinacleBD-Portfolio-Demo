import { MARQUEE_ITEMS } from "@/content/home";

function MarqueeSequence({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={duplicate}>
      {MARQUEE_ITEMS.map((item, idx) => (
        <span key={`${item}-${idx}`} className="inline-flex items-center">
          <span
            className="px-6 text-2xl font-semibold tracking-[-0.02em] text-[var(--color-cream)] sm:px-8 sm:text-3xl lg:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-2 w-2 rounded-full bg-[var(--color-orange)]"
          />
        </span>
      ))}
    </div>
  );
}

export function EditorialMarquee() {
  return (
    <div
      className="marquee-host overflow-hidden border-y border-[var(--border-on-dark)] bg-[var(--bg-dark)] py-5 sm:py-6"
      aria-label="Core e-commerce operations"
    >
      <div className="marquee-track">
        <MarqueeSequence />
        <MarqueeSequence duplicate />
      </div>
    </div>
  );
}
