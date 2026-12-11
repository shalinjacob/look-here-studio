"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";
import WhatsAppTracker from "./WhatsAppTracker";
import ReferralTracker from "./ReferralTracker";
import ProductClickTracker from "./ProductClickTracker";
import { CONSENT_KEY, CONSENT_OPEN_EVENT } from "@/lib/consent";

// Nothing here loads until the visitor accepts cookies. Meta Pixel and the OpenAI
// Measurement Pixel (ChatGPT Ads) also need their IDs set in the environment.
const GA_ID = "G-7HJT24Y1QS";
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const OAI_PIXEL_ID = process.env.NEXT_PUBLIC_OPENAI_PIXEL_ID;

/** queue GA calls straight away, so events fired before gtag.js arrives are kept */
function startGtag() {
  if (window.gtag) return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  window.gtag = function () {
    // gtag.js expects the arguments object itself, not an array
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
}

/** same for the Meta Pixel: fbq queues calls until fbevents.js arrives */
function startPixel() {
  if (!PIXEL_ID || window.fbq) return;
  const w = window as unknown as { _fbq?: unknown };
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue.push(args);
  } as ((...args: unknown[]) => void) & {
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[];
    push: unknown;
    loaded: boolean;
    version: string;
  };
  n.queue = [];
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  window.fbq = n;
  w._fbq = w._fbq || n;
  window.fbq("init", PIXEL_ID);
  window.fbq("track", "PageView");
}

/** drop the tracking cookies when someone changes their mind */
function clearTrackingCookies() {
  const host = window.location.hostname.replace(/^www\./, "");
  document.cookie.split(";").forEach((c) => {
    const name = c.split("=")[0].trim();
    if (!/^(_ga|_gid|_fbp|_fbc|__oai)/.test(name)) return;
    ["", `; domain=.${host}`].forEach((d) => {
      document.cookie = `${name}=; Max-Age=0; path=/${d}`;
    });
  });
}

export default function Analytics() {
  const [choice, setChoice] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(CONSENT_KEY);
    } catch {
      /* storage blocked: ask again each visit */
    }
    if (saved === "yes") {
      startGtag();
      startPixel();
    }
    setChoice(saved);
    setOpen(!saved);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  const choose = (v: "yes" | "no") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, v);
    } catch {
      /* still honoured for this page view */
    }
    setOpen(false);
    // already-loaded scripts can only be stopped by a reload
    if (v === "no" && choice === "yes") {
      clearTrackingCookies();
      window.location.reload();
      return;
    }
    if (v === "yes") {
      startGtag();
      startPixel();
    }
    setChoice(v);
  };

  return (
    <>
      {choice === "yes" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <WhatsAppTracker />
          <ReferralTracker />
          <ProductClickTracker />
          {OAI_PIXEL_ID && (
            <Script id="openai-pixel" strategy="afterInteractive">
              {`(function(w,d,s,u){if(w.oaiq)return;var q=function(){q.q.push(arguments)};q.q=[];w.oaiq=q;var js=d.createElement(s);js.async=true;js.src=u;var f=d.getElementsByTagName(s)[0];f.parentNode.insertBefore(js,f)})(window,document,"script","https://bzrcdn.openai.com/sdk/oaiq.min.js");oaiq("init",{pixelId:${JSON.stringify(OAI_PIXEL_ID)}});`}
            </Script>
          )}
          {PIXEL_ID && <Script src="https://connect.facebook.net/en_US/fbevents.js" strategy="afterInteractive" />}
        </>
      )}
      {open && (
        <div className="consent" role="region" aria-label="Cookie notice">
          <p>
            We&apos;d like to use analytics and advertising cookies to see what people look at. The shop works
            either way. <Link href="/privacy#cookies">Details</Link>
          </p>
          <div className="consent__row">
            <button type="button" onClick={() => choose("yes")}>ACCEPT</button>
            <button type="button" onClick={() => choose("no")}>DECLINE</button>
          </div>
        </div>
      )}
    </>
  );
}
