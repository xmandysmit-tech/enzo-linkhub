import type { SocialLink } from "@/lib/config";

// Eenvoudige, zelf getekende line-icons (geen exacte merklogo's) — sluiten
// aan bij de iconenstijl uit het ontwerpsysteem: 1.5px stroke, herkenbaar,
// niet druk.
export function SocialIcon({ icon, className }: { icon: SocialLink["icon"]; className?: string }) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (icon) {
    case "youtube":
      return (
        <svg {...common}>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="M10.5 9.2v5.6l5-2.8-5-2.8Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtubePlay":
      return (
        <svg {...common} strokeWidth={1.4}>
          <path d="M4.2 11.5C4.2 8 6.3 5.3 9 5.3c1.1 0 1.6 1.8 3 1.8s1.9-1.8 3-1.8c2.7 0 4.8 2.7 4.8 6.2 0 3.5-1.9 6.2-4.2 6.2-1.6 0-2-1.7-3.6-1.7s-2 1.7-3.6 1.7c-2.3 0-4.2-2.7-4.2-6.2Z" />
          <rect x="6.3" y="10.5" width="4" height="1.6" rx="0.5" />
          <rect x="7.5" y="9.3" width="1.6" height="4" rx="0.5" />
          <circle cx="15.8" cy="9.4" r=".85" />
          <circle cx="17.5" cy="11.3" r=".85" />
          <circle cx="15.8" cy="13.2" r=".85" />
          <circle cx="14.1" cy="11.3" r=".85" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common}>
          <path d="M13.5 3.5v11.8a3.3 3.3 0 1 1-2.6-3.23" />
          <path d="M13.5 3.5c.5 2.6 2.2 4.2 4.8 4.5" />
        </svg>
      );
    case "snapchat":
      return (
        <svg {...common}>
          <path d="M12 3.6c2.4 0 3.9 1.9 3.9 4.4 0 1.1-.1 2-.1 2.6.6.2 1.2.2 1.6-.1.3-.2.7-.1.8.2.2.5-.2 1-1.1 1.4-.3.1-.5.5-.3.9.5 1.1 1.6 1.9 3 2.1.3 0 .5.4.3.7-.3.6-1.3.9-2.3 1-.1.3-.2.6-.4.8-.4.4-1.4.3-2.2.6-.7.3-1.3 1.3-3.2 1.3s-2.5-1-3.2-1.3c-.8-.3-1.8-.2-2.2-.6-.2-.2-.3-.5-.4-.8-1-.1-2-.4-2.3-1-.1-.3.1-.6.3-.7 1.4-.2 2.5-1 3-2.1.2-.4 0-.8-.3-.9-.9-.4-1.3-.9-1.1-1.4.1-.3.5-.4.8-.2.4.3 1 .3 1.6.1 0-.6-.1-1.5-.1-2.6 0-2.5 1.5-4.4 3.9-4.4Z" />
        </svg>
      );
    default:
      return null;
  }
}
