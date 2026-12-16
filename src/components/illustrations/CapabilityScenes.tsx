interface CapabilitySceneProps {
  id: string;
  className?: string;
}

export function CapabilityScene({
  id,
  className = "h-44 w-full",
}: CapabilitySceneProps) {
  switch (id) {
    case "store-setup":
      return (
        <svg aria-hidden="true" viewBox="0 0 320 190" fill="none" className={className}>
          {/* Storefront configuration laptop */}
          <rect x="34" y="24" width="252" height="128" rx="10" fill="#FAF6EE" stroke="#1C4834" strokeWidth="1.6" />
          <rect x="46" y="36" width="228" height="104" rx="4" fill="#F1E4CA" />
          <rect x="46" y="36" width="228" height="20" fill="#1C4834" />
          <circle cx="58" cy="46" r="3" fill="#E98238" />
          <circle cx="68" cy="46" r="3" fill="#74B5C8" />
          <circle cx="78" cy="46" r="3" fill="#7A8768" />
          <rect x="58" y="68" width="96" height="58" rx="4" fill="#FAF6EE" stroke="#6496AA" />
          <rect x="68" y="78" width="52" height="8" rx="2" fill="#1C4834" />
          <rect x="68" y="92" width="76" height="5" rx="2" fill="#2B8985" />
          <rect x="68" y="103" width="60" height="5" rx="2" fill="#7A8768" />
          <rect x="68" y="114" width="34" height="6" rx="3" fill="#E98238" />
          <rect x="166" y="68" width="96" height="24" rx="4" fill="#2B8985" fillOpacity="0.28" stroke="#2B8985" />
          <rect x="166" y="100" width="96" height="26" rx="4" fill="#17352E" />
          <rect x="176" y="110" width="48" height="6" rx="2" fill="#F1E4CA" />
          <rect x="20" y="154" width="280" height="12" rx="6" fill="#1C4834" />
        </svg>
      );

    case "product-research":
      return (
        <svg aria-hidden="true" viewBox="0 0 320 190" fill="none" className={className}>
          {/* 4-step product comparison & screening matrix */}
          <rect x="24" y="22" width="272" height="146" rx="10" fill="#153728" stroke="#6496AA" strokeOpacity="0.45" />
          {[0, 1, 2, 3].map((row) => {
            const y = 38 + row * 31;
            const passed = row === 1;
            return (
              <g key={row}>
                <rect
                  x="38"
                  y={y}
                  width="244"
                  height="23"
                  rx="4"
                  fill={passed ? "#F1E4CA" : "#1C4834"}
                  stroke={passed ? "#E98238" : "#6496AA"}
                  strokeOpacity={passed ? 1 : 0.4}
                />
                <rect x="48" y={y + 8} width="54" height="7" rx="2" fill={passed ? "#1C4834" : "#74B5C8"} />
                <rect x="114" y={y + 8} width="42" height="7" rx="2" fill={passed ? "#7A8768" : "#5D6C75"} />
                <rect x="168" y={y + 8} width="56" height="7" rx="2" fill={passed ? "#6496AA" : "#5D6C75"} />
                <circle cx="264" cy={y + 11.5} r="5" fill={passed ? "#E98238" : "#5D6C75"} />
              </g>
            );
          })}
        </svg>
      );

    case "pricing-inventory":
      return (
        <svg aria-hidden="true" viewBox="0 0 320 190" fill="none" className={className}>
          {/* Inventory shelves + pricing indicators */}
          <line x1="28" y1="68" x2="292" y2="68" stroke="#1C4834" strokeWidth="2.5" />
          <line x1="28" y1="118" x2="292" y2="118" stroke="#1C4834" strokeWidth="2.5" />
          <line x1="28" y1="162" x2="292" y2="162" stroke="#1C4834" strokeWidth="2.5" />
          <rect x="44" y="34" width="38" height="34" rx="4" fill="#17352E" />
          <rect x="90" y="26" width="44" height="42" rx="4" fill="#2B8985" />
          <rect x="142" y="38" width="36" height="30" rx="4" fill="#D7A64B" />
          <rect x="44" y="84" width="52" height="34" rx="4" fill="#6496AA" />
          <rect x="104" y="78" width="46" height="40" rx="4" fill="#1C4834" />
          <rect x="158" y="88" width="40" height="30" rx="4" fill="#F1E4CA" stroke="#1C4834" strokeWidth="1.5" />
          {/* Live pricing tag card */}
          <rect x="210" y="28" width="76" height="122" rx="8" fill="#FAF6EE" stroke="#1C4834" strokeWidth="1.5" />
          <rect x="222" y="42" width="40" height="8" rx="2" fill="#E98238" />
          <rect x="222" y="60" width="52" height="6" rx="2" fill="#1C4834" />
          <rect x="222" y="74" width="44" height="6" rx="2" fill="#7A8768" />
          <polyline points="222,124 236,112 250,116 272,96" stroke="#E98238" strokeWidth="2.2" fill="none" />
        </svg>
      );

    case "order-fulfilment":
      return (
        <svg aria-hidden="true" viewBox="0 0 320 190" fill="none" className={className}>
          {/* Boxes, packaging & dispatch lane */}
          <line x1="26" y1="138" x2="294" y2="138" stroke="#6496AA" strokeWidth="2" />
          <rect x="34" y="82" width="54" height="48" rx="5" fill="#F1E4CA" stroke="#1C4834" strokeWidth="1.6" />
          <rect x="52" y="82" width="18" height="12" fill="#E98238" />
          <line x1="94" y1="106" x2="128" y2="106" stroke="#E98238" strokeWidth="2" />
          <polygon points="126,101 135,106 126,111" fill="#E98238" />
          <rect x="142" y="66" width="62" height="64" rx="6" fill="#1C4834" />
          <rect x="162" y="66" width="22" height="14" fill="#74B5C8" />
          <line x1="210" y1="106" x2="238" y2="106" stroke="#E98238" strokeWidth="2" />
          <polygon points="236,101 245,106 236,111" fill="#E98238" />
          <rect x="250" y="78" width="42" height="52" rx="5" fill="#74B5C8" />
          <circle cx="271" cy="104" r="9" fill="#1C4834" />
          <path d="M267 104l3 3 5-6" stroke="#F1E4CA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "customer-support":
      return (
        <svg aria-hidden="true" viewBox="0 0 320 190" fill="none" className={className}>
          {/* Buyer message thread & store-name response */}
          <rect x="28" y="26" width="264" height="138" rx="10" fill="#FAF6EE" stroke="#1C4834" strokeWidth="1.5" />
          <rect x="44" y="44" width="150" height="32" rx="8" fill="#F1E4CA" stroke="#6496AA" />
          <rect x="56" y="54" width="94" height="5" rx="2" fill="#5D6C75" />
          <rect x="56" y="64" width="68" height="4" rx="2" fill="#7A8768" />
          <rect x="118" y="88" width="158" height="38" rx="8" fill="#1C4834" />
          <rect x="132" y="99" width="110" height="5" rx="2" fill="#F1E4CA" />
          <rect x="132" y="110" width="84" height="4" rx="2" fill="#74B5C8" />
          <rect x="44" y="138" width="90" height="12" rx="6" fill="#E98238" />
        </svg>
      );

    case "marketing-support":
      return (
        <svg aria-hidden="true" viewBox="0 0 320 190" fill="none" className={className}>
          {/* Campaign planning workspace */}
          <rect x="28" y="24" width="166" height="142" rx="10" fill="#153728" />
          <rect x="44" y="42" width="134" height="54" rx="6" fill="#1C4834" stroke="#74B5C8" />
          <polyline points="54,84 80,68 106,74 134,54 166,60" stroke="#E98238" strokeWidth="2.4" fill="none" />
          <rect x="44" y="108" width="62" height="42" rx="6" fill="#74B5C8" />
          <rect x="116" y="108" width="62" height="42" rx="6" fill="#E98238" />
          <rect x="208" y="24" width="84" height="142" rx="10" fill="#F1E4CA" stroke="#1C4834" strokeWidth="1.5" />
          <circle cx="250" cy="64" r="20" fill="#1C4834" />
          <circle cx="250" cy="64" r="8" fill="#E98238" />
          <rect x="222" y="100" width="56" height="7" rx="2" fill="#1C4834" />
          <rect x="222" y="116" width="44" height="6" rx="2" fill="#7A8768" />
          <rect x="222" y="132" width="50" height="6" rx="2" fill="#6496AA" />
        </svg>
      );

    case "reporting":
      return (
        <svg aria-hidden="true" viewBox="0 0 320 190" fill="none" className={className}>
          {/* Gross, deductions & net ledger */}
          <rect x="28" y="22" width="264" height="146" rx="10" fill="#FAF6EE" stroke="#1C4834" strokeWidth="1.5" />
          <rect x="44" y="38" width="232" height="22" rx="4" fill="#1C4834" />
          <rect x="54" y="46" width="76" height="6" rx="2" fill="#F1E4CA" />
          <rect x="218" y="46" width="46" height="6" rx="2" fill="#E98238" />
          <rect x="44" y="72" width="144" height="10" rx="3" fill="#74B5C8" />
          <rect x="218" y="72" width="58" height="10" rx="3" fill="#6496AA" />
          <rect x="44" y="92" width="118" height="10" rx="3" fill="#7A8768" />
          <rect x="218" y="92" width="58" height="10" rx="3" fill="#5D6C75" />
          <line x1="44" y1="116" x2="276" y2="116" stroke="#1C4834" strokeOpacity="0.25" />
          <rect x="44" y="128" width="164" height="24" rx="5" fill="#F1E4CA" stroke="#E98238" strokeWidth="1.5" />
          <rect x="218" y="128" width="58" height="24" rx="5" fill="#E98238" />
        </svg>
      );

    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 320 190" fill="none" className={className}>
          {/* Expanding category network */}
          <line x1="74" y1="138" x2="156" y2="96" stroke="#6496AA" strokeWidth="1.8" />
          <line x1="156" y1="96" x2="246" y2="48" stroke="#E98238" strokeWidth="2.2" />
          <line x1="156" y1="96" x2="246" y2="128" stroke="#74B5C8" strokeWidth="1.8" />
          <line x1="74" y1="54" x2="156" y2="96" stroke="#7A8768" strokeWidth="1.8" />
          <rect x="46" y="118" width="44" height="36" rx="6" fill="#7A8768" />
          <rect x="46" y="36" width="44" height="34" rx="6" fill="#6496AA" />
          <rect x="128" y="70" width="56" height="50" rx="8" fill="#1C4834" />
          <rect x="222" y="26" width="54" height="44" rx="8" fill="#E98238" />
          <rect x="222" y="106" width="54" height="44" rx="8" fill="#74B5C8" />
        </svg>
      );
  }
}
