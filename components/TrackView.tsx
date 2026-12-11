"use client";

import { useEffect } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

/** fires one analytics event when the page mounts (e.g. view_item) */
export default function TrackView({ event, params }: { event: AnalyticsEvent; params: Record<string, unknown> }) {
  useEffect(() => {
    // Analytics sits after the page in the layout, so its effect (which creates
    // gtag/fbq) runs after this one. Wait a tick so the first page view is kept.
    const t = window.setTimeout(() => track(event, params), 0);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
