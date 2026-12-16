export function FaqCompanionVisual() {
  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-main)] p-5">
      <svg
        aria-hidden="true"
        viewBox="0 0 320 150"
        fill="none"
        className="h-auto w-full"
      >
        <rect width="320" height="150" rx="14" fill="#FAF6EE" />
        {/* Owner block */}
        <rect x="20" y="34" width="96" height="82" rx="10" fill="#F1E4CA" stroke="#1C4834" strokeWidth="1.5" />
        <rect x="34" y="48" width="44" height="7" rx="2" fill="#1C4834" />
        <rect x="34" y="63" width="68" height="5" rx="2" fill="#7A8768" />
        <rect x="34" y="75" width="54" height="5" rx="2" fill="#7A8768" />
        <rect x="34" y="92" width="40" height="10" rx="5" fill="#E98238" />

        {/* Connection bridge */}
        <line x1="116" y1="62" x2="196" y2="62" stroke="#1C4834" strokeWidth="1.6" />
        <line x1="116" y1="88" x2="196" y2="88" stroke="#E98238" strokeWidth="1.6" strokeDasharray="4 3" />
        <circle cx="156" cy="75" r="14" fill="#1C4834" />
        <circle cx="156" cy="75" r="5" fill="#E98238" />

        {/* Pinnacle BD operations block */}
        <rect x="196" y="26" width="104" height="98" rx="10" fill="#1C4834" />
        <rect x="212" y="42" width="54" height="7" rx="2" fill="#F1E4CA" />
        <rect x="212" y="58" width="72" height="5" rx="2" fill="#74B5C8" />
        <rect x="212" y="70" width="62" height="5" rx="2" fill="#74B5C8" />
        <rect x="212" y="82" width="68" height="5" rx="2" fill="#7A8768" />
        <rect x="212" y="98" width="46" height="10" rx="5" fill="#E98238" />
      </svg>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs">
        <span className="font-mono uppercase tracking-wider text-[var(--color-steel)]">
          Account &amp; Inventory: Yours
        </span>
        <span className="font-mono uppercase tracking-wider text-[var(--color-orange)]">
          Execution: Ours
        </span>
      </div>
    </div>
  );
}
