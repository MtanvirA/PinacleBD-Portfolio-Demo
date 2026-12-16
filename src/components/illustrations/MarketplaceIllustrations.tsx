import type { MarketplaceId } from "@/content/home";

interface MarketplaceIllustrationProps {
  id: MarketplaceId;
  className?: string;
}

export function MarketplaceIllustration({
  id,
  className = "h-32 w-full",
}: MarketplaceIllustrationProps) {
  switch (id) {
    case "amazon":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 260 120"
          fill="none"
          className={className}
        >
          {/* Volume & buy-box matrix */}
          <rect x="8" y="16" width="244" height="88" stroke="#6496AA" strokeOpacity="0.4" />
          <line x1="8" y1="45" x2="252" y2="45" stroke="#6496AA" strokeOpacity="0.28" />
          <line x1="8" y1="74" x2="252" y2="74" stroke="#6496AA" strokeOpacity="0.28" />
          <rect x="24" y="64" width="22" height="28" fill="#74B5C8" fillOpacity="0.35" />
          <rect x="54" y="54" width="22" height="38" fill="#6496AA" fillOpacity="0.55" />
          <rect x="84" y="42" width="22" height="50" fill="#1C4834" fillOpacity="0.7" />
          <rect x="114" y="28" width="22" height="64" fill="#1C4834" />
          {/* Active buy-box node */}
          <rect
            x="154"
            y="28"
            width="82"
            height="64"
            fill="#F1E4CA"
            stroke="#1C4834"
            strokeWidth="1.5"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
          <rect x="164" y="38" width="38" height="6" fill="#1C4834" />
          <rect x="164" y="50" width="60" height="4" fill="#7A8768" />
          <rect x="164" y="60" width="48" height="4" fill="#7A8768" />
          <rect
            x="164"
            y="72"
            width="28"
            height="10"
            fill="#E98238"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
          <circle cx="145" cy="60" r="3.5" fill="#E98238" />
          <line x1="136" y1="60" x2="154" y2="60" stroke="#E98238" strokeWidth="1.5" />
        </svg>
      );

    case "walmart":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 260 120"
          fill="none"
          className={className}
        >
          {/* Strict approval gate & steady category channel */}
          <line x1="20" y1="60" x2="240" y2="60" stroke="#6496AA" strokeWidth="1.2" />
          <rect x="24" y="36" width="44" height="48" fill="#F1E4CA" stroke="#6496AA" strokeWidth="1.2" />
          <rect x="32" y="46" width="28" height="4" fill="#5D6C75" />
          <rect x="32" y="56" width="20" height="4" fill="#5D6C75" />
          <rect x="32" y="66" width="24" height="4" fill="#5D6C75" />
          {/* Approval gate */}
          <rect x="94" y="20" width="10" height="80" fill="#1C4834" />
          <rect
            x="92"
            y="44"
            width="14"
            height="32"
            fill="#E98238"
            className="transition-transform duration-300 group-hover:-translate-y-1.5"
          />
          {/* Uncrowded shelf */}
          <rect x="130" y="28" width="108" height="64" fill="#1C4834" fillOpacity="0.08" stroke="#1C4834" strokeWidth="1.2" />
          <rect x="144" y="42" width="22" height="36" fill="#74B5C8" />
          <rect x="174" y="42" width="22" height="36" fill="#1C4834" />
          <rect x="204" y="42" width="22" height="36" fill="#7A8768" />
          <circle cx="118" cy="60" r="3" fill="#E98238" />
        </svg>
      );

    case "ebay":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 260 120"
          fill="none"
          className={className}
        >
          {/* Margin-led listing precision */}
          <rect x="18" y="18" width="224" height="84" stroke="#6496AA" strokeOpacity="0.38" />
          <line x1="18" y1="42" x2="242" y2="42" stroke="#6496AA" strokeOpacity="0.38" />
          <rect x="30" y="27" width="44" height="6" fill="#74B5C8" />
          <rect x="176" y="27" width="52" height="6" fill="#E98238" />
          {/* Margin bars */}
          <rect x="30" y="54" width="90" height="8" fill="#7A8768" fillOpacity="0.45" />
          <rect
            x="30"
            y="54"
            width="62"
            height="8"
            fill="#F1E4CA"
            className="transition-all duration-300"
          />
          <rect x="30" y="70" width="90" height="8" fill="#7A8768" fillOpacity="0.45" />
          <rect x="30" y="70" width="76" height="8" fill="#74B5C8" />
          <rect x="30" y="86" width="90" height="8" fill="#7A8768" fillOpacity="0.45" />
          <rect x="30" y="86" width="54" height="8" fill="#E98238" />
          {/* Ledger square */}
          <rect
            x="146"
            y="52"
            width="82"
            height="40"
            stroke="#F1E4CA"
            strokeWidth="1.2"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
          <polyline
            points="154,82 172,72 190,76 218,58"
            stroke="#E98238"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="218" cy="58" r="3" fill="#F1E4CA" />
        </svg>
      );

    case "tiktok":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 260 120"
          fill="none"
          className={className}
        >
          {/* Discovery-driven creator nodes & rapid cycle */}
          <line x1="60" y1="60" x2="128" y2="34" stroke="#6496AA" strokeWidth="1.3" />
          <line x1="60" y1="60" x2="128" y2="60" stroke="#E98238" strokeWidth="1.6" />
          <line x1="60" y1="60" x2="128" y2="86" stroke="#6496AA" strokeWidth="1.3" />
          <line x1="128" y1="34" x2="198" y2="48" stroke="#7A8768" strokeWidth="1.3" />
          <line x1="128" y1="60" x2="198" y2="48" stroke="#E98238" strokeWidth="1.6" />
          <line x1="128" y1="86" x2="198" y2="78" stroke="#7A8768" strokeWidth="1.3" />
          <circle cx="60" cy="60" r="14" fill="#1C4834" />
          <circle cx="60" cy="60" r="5" fill="#E98238" />
          <rect x="116" y="24" width="24" height="20" fill="#74B5C8" />
          <rect
            x="114"
            y="49"
            width="28"
            height="22"
            fill="#E98238"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
          <rect x="116" y="76" width="24" height="20" fill="#6496AA" />
          <rect x="190" y="34" width="44" height="28" fill="#1C4834" />
          <rect x="198" y="44" width="28" height="4" fill="#F1E4CA" />
          <rect x="190" y="68" width="44" height="20" fill="#7A8768" fillOpacity="0.35" stroke="#7A8768" />
        </svg>
      );
  }
}
