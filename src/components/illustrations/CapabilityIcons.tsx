interface CapabilityIconProps {
  id: string;
  className?: string;
}

export function CapabilityIcon({
  id,
  className = "h-5 w-5",
}: CapabilityIconProps) {
  switch (id) {
    case "store-setup":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="3" y="4" width="18" height="16" stroke="currentColor" strokeWidth="1.6" />
          <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.6" />
          <rect x="6" y="12" width="5" height="5" fill="currentColor" />
        </svg>
      );
    case "product-research":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" strokeWidth="1.6" />
          <line x1="15" y1="15" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="8.5" y="8.5" width="4" height="4" fill="currentColor" />
        </svg>
      );
    case "pricing-inventory":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="4" y="13" width="4" height="7" fill="currentColor" />
          <rect x="10" y="8" width="4" height="12" stroke="currentColor" strokeWidth="1.6" />
          <rect x="16" y="4" width="4" height="16" fill="currentColor" />
        </svg>
      );
    case "order-fulfilment":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="3" y="6" width="12" height="12" stroke="currentColor" strokeWidth="1.6" />
          <path d="M15 10h4l2 3v5h-6V10Z" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7" cy="19" r="1.5" fill="currentColor" />
          <circle cx="18" cy="19" r="1.5" fill="currentColor" />
        </svg>
      );
    case "customer-support":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M4 5h16v11H9l-5 4V5Z" stroke="currentColor" strokeWidth="1.6" />
          <line x1="8" y1="9.5" x2="16" y2="9.5" stroke="currentColor" strokeWidth="1.6" />
          <line x1="8" y1="12.5" x2="13" y2="12.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "marketing-support":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M4 10v4h4l8 4V6l-8 4H4Z" stroke="currentColor" strokeWidth="1.6" />
          <line x1="19" y1="8" x2="21" y2="6" stroke="currentColor" strokeWidth="1.6" />
          <line x1="19" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="1.6" />
          <line x1="19" y1="16" x2="21" y2="18" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "reporting":
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="4" y="3" width="16" height="18" stroke="currentColor" strokeWidth="1.6" />
          <line x1="8" y1="8" x2="16" y2="8" stroke="currentColor" strokeWidth="1.6" />
          <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="1.6" />
          <line x1="8" y1="16" x2="12" y2="16" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
          <polyline
            points="4,17 10,11 14,14 20,6"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
          />
          <polyline
            points="15,6 20,6 20,11"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
          />
        </svg>
      );
  }
}
