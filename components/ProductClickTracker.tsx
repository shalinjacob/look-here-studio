"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

// One delegated listener reports select_item for every link to a product page.
export default function ProductClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="/objects/"]');
      if (!a) return;
      const slug = (a.getAttribute("href") ?? "").split("/")[2]?.split(/[?#]/)[0];
      if (!slug) return;
      track("select_item", { item_list_name: window.location.pathname, items: [{ item_id: slug }] });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
