interface PlanScaleVisualProps {
  planId: string;
  isSelected: boolean;
}

export function PlanScaleVisual({ planId, isSelected }: PlanScaleVisualProps) {
  const strokeMain = isSelected ? "#F1E4CA" : "#1C4834";
  const boxFill = isSelected ? "#153728" : "#F1E4CA";

  if (planId === "starter") {
    return (
      <svg aria-hidden="true" viewBox="0 0 220 72" fill="none" className="h-16 w-full">
        <rect width="220" height="72" rx="10" fill={boxFill} />
        <rect x="20" y="22" width="28" height="28" rx="4" fill="#2B8985" />
        <rect x="56" y="22" width="28" height="28" rx="4" fill="#D7A64B" />
        <rect x="92" y="22" width="28" height="28" rx="4" fill="#E98238" />
        <line x1="134" y1="36" x2="196" y2="36" stroke={strokeMain} strokeOpacity="0.45" strokeDasharray="3 3" />
      </svg>
    );
  }

  if (planId === "growth") {
    return (
      <svg aria-hidden="true" viewBox="0 0 220 72" fill="none" className="h-16 w-full">
        <rect width="220" height="72" rx="10" fill={boxFill} />
        <rect x="20" y="16" width="28" height="18" rx="3" fill="#74B5C8" />
        <rect x="20" y="38" width="28" height="18" rx="3" fill="#7A8768" />
        <rect x="56" y="16" width="28" height="18" rx="3" fill="#6496AA" />
        <rect x="56" y="38" width="28" height="18" rx="3" fill="#E98238" />
        <rect x="92" y="16" width="28" height="40" rx="4" fill={strokeMain} />
        <rect x="128" y="24" width="28" height="32" rx="4" fill="#74B5C8" />
        <line x1="166" y1="36" x2="198" y2="36" stroke="#E98238" strokeWidth="1.8" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 220 72" fill="none" className="h-16 w-full">
      <rect width="220" height="72" rx="10" fill={boxFill} />
      {[0, 1, 2, 3, 4].map((col) => (
        <g key={col}>
          <rect
            x={18 + col * 38}
            y={14}
            width="30"
            height="19"
            rx="3"
            fill={col === 4 ? "#E98238" : col % 2 === 0 ? "#74B5C8" : "#6496AA"}
          />
          <rect
            x={18 + col * 38}
            y={38}
            width="30"
            height="20"
            rx="3"
            fill={col === 2 ? strokeMain : "#7A8768"}
          />
        </g>
      ))}
    </svg>
  );
}
