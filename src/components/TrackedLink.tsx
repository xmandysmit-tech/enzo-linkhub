"use client";

import { ReactNode } from "react";
import { track, type TrackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";

export function TrackedLink({
  href,
  event,
  children,
  className,
  ariaLabel,
}: {
  href: string;
  event: TrackEvent;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => track(event)}
      className={cn(className)}
    >
      {children}
    </a>
  );
}
