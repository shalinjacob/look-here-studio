"use client";

import { useState } from "react";
import { CHANNELS, buildLink } from "@/lib/attribution";

/** Studio tool: pick where a link will be posted and get a tagged URL for every product,
 *  so each sale shows up under that channel (and campaign). */
export default function ShareLinks({ base, items }: { base: string; items: { name: string; path: string }[] }) {
  const [channelId, setChannelId] = useState(CHANNELS[0].id);
  const [campaign, setCampaign] = useState("");
  const [copied, setCopied] = useState("");
  const channel = CHANNELS.find((c) => c.id === channelId)!;

  async function copy(path: string, url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(path);
      setTimeout(() => setCopied((c) => (c === path ? "" : c)), 1500);
    } catch {
      window.prompt("Copy this link:", url);
    }
  }

  return (
    <div className="share">
      <h1 className="share__title">Share links</h1>
      <p className="share__intro">
        Pick where you&apos;ll post the link, then copy the product&apos;s link. Sales that come through it are tagged with that
        channel, so you can see what each post or ad earns.
      </p>
      <div className="share__controls">
        <label>
          <span>WHERE WILL YOU POST IT?</span>
          <select value={channelId} onChange={(e) => setChannelId(e.target.value)}>
            {CHANNELS.map((c) => (
              <option key={c.id} value={c.id}>{c.label}</option>
            ))}
          </select>
        </label>
        <label>
          <span>CAMPAIGN NAME (OPTIONAL)</span>
          <input value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="e.g. decals-launch" maxLength={40} />
        </label>
      </div>
      <ul className="share__list">
        {items.map((it) => {
          const url = buildLink(base, it.path, channel, campaign);
          return (
            <li key={it.path} className="share__row">
              <div>
                <strong>{it.name}</strong>
                <code>{url}</code>
              </div>
              <button type="button" className="cta cta--stamp" onClick={() => copy(it.path, url)}>
                <span className="cta__label">{copied === it.path ? "COPIED ✓" : "COPY"}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
