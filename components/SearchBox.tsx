"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

// One search field, used in the header, the mobile menu and the /search page.
export default function SearchBox({
  defaultValue = "",
  large = false,
  autoFocus = false,
  onDone,
}: {
  defaultValue?: string;
  large?: boolean;
  autoFocus?: boolean;
  onDone?: () => void;
}) {
  const router = useRouter();
  const [q, setQ] = useState(defaultValue);
  return (
    <form
      role="search"
      className={`searchbox${large ? " searchbox--large" : ""}`}
      action="/search"
      onSubmit={(e) => {
        e.preventDefault();
        const v = q.trim();
        if (!v) return;
        router.push(`/search?q=${encodeURIComponent(v)}`);
        onDone?.();
      }}
    >
      <input
        type="search"
        name="q"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="SEARCH"
        aria-label="Search the shop"
        autoComplete="off"
        autoFocus={autoFocus}
        maxLength={80}
      />
      <button type="submit" aria-label="Search">→</button>
    </form>
  );
}
