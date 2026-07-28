// Lichte, privacy-vriendelijke click-tracking. Stuurt alleen wat nodig is om te
// zien welke link/campagne het beste presteert en via welk platform iemand
// binnenkomt — geen cookies, geen persoonsgegevens.
//
// Nu: events gaan naar /api/track en worden gelogd. Later kan die route 1-op-1
// naar een tabel in Supabase (of een tool als Plausible/PostHog) schrijven
// zonder dat er iets aan de call-sites hier hoeft te veranderen.

export type TrackEvent = {
  type: "page_view" | "link_click" | "campaign_click";
  id: string;
  label?: string;
};

function getSource(): string | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source");
  if (utmSource) return utmSource;
  if (!document.referrer) return null;
  try {
    return new URL(document.referrer).hostname;
  } catch {
    return null;
  }
}

export function track(event: TrackEvent) {
  if (typeof window === "undefined") return;

  const payload = {
    ...event,
    source: getSource(),
    path: window.location.pathname,
    ts: new Date().toISOString(),
  };

  const body = JSON.stringify(payload);

  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/track", body);
  } else {
    fetch("/api/track", { method: "POST", body, keepalive: true }).catch(() => {});
  }
}
