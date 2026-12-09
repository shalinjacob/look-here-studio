"use client";

import { useEffect } from "react";
import { track, getAttribution } from "@/lib/analytics";
import { isAiSource } from "@/lib/attribution";

/** fires one `ai_referral` event per visit that arrived from an AI assistant */
export default function ReferralTracker() {
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("lhs_src_sent")) return;
      if (!isAiSource(getAttribution()?.source)) return;
      window.sessionStorage.setItem("lhs_src_sent", "1");
      track("ai_referral", { landing_page: window.location.pathname });
    } catch {
      /* ignore */
    }
  }, []);
  return null;
}
