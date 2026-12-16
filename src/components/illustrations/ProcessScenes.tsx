interface ProcessSceneProps {
  index: string;
  isActive: boolean;
  className?: string;
}

export function ProcessScene({
  index,
  isActive,
  className = "h-28 w-full",
}: ProcessSceneProps) {
  const frameBg = isActive ? "#153728" : "#FAF6EE";
  const strokeMain = isActive ? "#F1E4CA" : "#1C4834";
  const mutedLine = isActive ? "#74B5C8" : "#6496AA";

  switch (index) {
    case "01":
      return (
        <svg aria-hidden="true" viewBox="0 0 320 110" fill="none" className={className}>
          <rect width="320" height="110" rx="12" fill={frameBg} />
          <circle cx="72" cy="55" r="24" stroke={mutedLine} strokeWidth="1.5" />
          <circle cx="112" cy="55" r="24" stroke="#E98238" strokeWidth="1.8" />
          <circle cx="92" cy="55" r="7" fill="#E98238" />
          <line x1="150" y1="55" x2="196" y2="55" stroke={strokeMain} strokeWidth="1.6" strokeDasharray="3 3" />
          <rect x="206" y="30" width="84" height="50" rx="6" stroke={strokeMain} strokeWidth="1.4" />
          <rect x="218" y="43" width="44" height="6" rx="2" fill="#E98238" />
          <rect x="218" y="56" width="60" height="5" rx="2" fill={mutedLine} />
          <rect x="218" y="67" width="38" height="5" rx="2" fill="#7A8768" />
        </svg>
      );
    case "02":
      return (
        <svg aria-hidden="true" viewBox="0 0 320 110" fill="none" className={className}>
          <rect width="320" height="110" rx="12" fill={frameBg} />
          <rect x="36" y="24" width="70" height="62" rx="6" stroke={mutedLine} strokeWidth="1.5" />
          <rect x="46" y="36" width="50" height="8" rx="2" fill={strokeMain} />
          <rect x="46" y="50" width="38" height="5" rx="2" fill="#7A8768" />
          <rect x="46" y="62" width="44" height="5" rx="2" fill="#7A8768" />
          <line x1="114" y1="55" x2="148" y2="55" stroke="#E98238" strokeWidth="2" />
          <rect x="156" y="24" width="128" height="62" rx="6" fill={isActive ? "#1C4834" : "#F1E4CA"} stroke="#E98238" strokeWidth="1.5" />
          <circle cx="182" cy="55" r="14" fill="#E98238" />
          <path d="M176 55l4 4 8-8" stroke="#14221B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="208" y="44" width="58" height="6" rx="2" fill={strokeMain} />
          <rect x="208" y="57" width="42" height="5" rx="2" fill={mutedLine} />
        </svg>
      );
    case "03":
      return (
        <svg aria-hidden="true" viewBox="0 0 320 110" fill="none" className={className}>
          <rect width="320" height="110" rx="12" fill={frameBg} />
          {[0, 1, 2, 3].map((idx) => (
            <g key={idx}>
              <rect
                x={32 + idx * 66}
                y={28}
                width="52"
                height="54"
                rx="6"
                fill={idx === 2 ? "#E98238" : isActive ? "#1C4834" : "#F1E4CA"}
                stroke={mutedLine}
              />
              <rect
                x={42 + idx * 66}
                y={40}
                width="32"
                height="6"
                rx="2"
                fill={idx === 2 ? "#14221B" : strokeMain}
              />
              <rect
                x={42 + idx * 66}
                y={54}
                width="22"
                height="16"
                rx="3"
                fill={idx === 2 ? "#FAF6EE" : mutedLine}
              />
            </g>
          ))}
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 320 110" fill="none" className={className}>
          <rect width="320" height="110" rx="12" fill={frameBg} />
          <line x1="34" y1="84" x2="286" y2="84" stroke={mutedLine} strokeOpacity="0.4" />
          <rect x="44" y="62" width="38" height="22" rx="3" fill="#7A8768" />
          <rect x="96" y="48" width="38" height="36" rx="3" fill="#6496AA" />
          <rect x="148" y="34" width="38" height="50" rx="3" fill="#74B5C8" />
          <rect x="200" y="20" width="76" height="64" rx="4" fill="#E98238" />
          <polyline points="54,54 114,40 166,28 238,16" stroke={strokeMain} strokeWidth="2" fill="none" />
        </svg>
      );
  }
}
