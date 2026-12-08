"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
const enabled = /^G-[A-Z0-9]+$/.test(id);
const key = "savo-analytics-consent-v1";
const changeEvent = "savo-analytics-consent-change";
const settingsEvent = "savo-analytics-settings";
const maxAge = 180 * 24 * 60 * 60 * 1000;
type Choice = "granted" | "denied" | "unset";
type TagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: `ga-disable-${string}`]: boolean | undefined;
};
let memory: { choice: Choice; expires: number } | undefined;
let initialized = false;
let lastPath = "";

function productionHost() {
  return enabled && ["savoberlin.de", "www.savoberlin.de"].includes(window.location.hostname);
}
function readChoice(): Choice {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const record = JSON.parse(raw);
      if (record.expires > Date.now() && ["granted", "denied"].includes(record.choice)) return record.choice;
      return "unset";
    }
  } catch { /* Storage may be unavailable. */ }
  return memory && memory.expires > Date.now() ? memory.choice : "unset";
}
function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener("storage", onChange);
  };
}
function deleteAnalyticsCookies() {
  for (const entry of document.cookie.split(";")) {
    const name = entry.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of ["", "; Domain=savoberlin.de", "; Domain=www.savoberlin.de"]) {
      document.cookie = name + "=; Max-Age=0; Path=/" + domain + "; SameSite=Lax; Secure";
    }
  }
}
function disableTracking() {
  (window as unknown as TagWindow)[`ga-disable-${id}`] = true;
  deleteAnalyticsCookies();
}
function writeChoice(choice: "granted" | "denied") {
  memory = { choice, expires: Date.now() + maxAge };
  try { localStorage.setItem(key, JSON.stringify(memory)); } catch { /* In-memory fallback. */ }
  if (choice === "denied") disableTracking();
  window.dispatchEvent(new Event(changeEvent));
}

function sendPageView(pathname: string) {
  if (!productionHost() || readChoice() !== "granted") return;
  const w = window as unknown as TagWindow;
  w[`ga-disable-${id}`] = false;
  const pageLocation = location.origin + pathname;
  let referrer = "";
  try { if (document.referrer) referrer = new URL(document.referrer).origin + "/"; } catch { /* Ignore invalid referrers. */ }
  if (!initialized) {
    w.dataLayer = w.dataLayer ?? [];
    w.gtag = function () { w.dataLayer?.push(arguments); };
    w.gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    w.gtag("js", new Date());
    w.gtag("config", id, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 15552000,
      cookie_update: false,
      page_location: pageLocation,
      page_referrer: referrer,
    });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(script);
    initialized = true;
  }
  if (lastPath === pathname) return;
  w.gtag?.("set", { page_location: pageLocation, page_referrer: lastPath ? location.origin + lastPath : referrer });
  w.gtag?.("event", "page_view", {
    page_location: pageLocation,
    page_referrer: lastPath ? location.origin + lastPath : referrer,
    page_title: document.title,
  });
  lastPath = pathname;
}
export function AnalyticsSettingsButton() {
  const active = useSyncExternalStore(subscribe, productionHost, () => false);
  if (!active) return null;
  return <button type="button" className="analytics-settings" onClick={() => window.dispatchEvent(new Event(settingsEvent))}>Cookie-Einstellungen</button>;
}

export function AnalyticsConsent() {
  const pathname = usePathname();
  const active = useSyncExternalStore(subscribe, productionHost, () => false);
  const choice = useSyncExternalStore(subscribe, readChoice, () => "unset" as Choice);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    if (!active) return;
    const open = () => setSettingsOpen(true);
    window.addEventListener(settingsEvent, open);
    return () => window.removeEventListener(settingsEvent, open);
  }, [active]);

  useEffect(() => {
    if (!active) return;
    if (choice !== "granted") {
      disableTracking();
      if (initialized) window.location.reload();
      return;
    }
    if (pathname) sendPageView(pathname);
  }, [active, choice, pathname]);

  // Stop already-loaded analytics in another tab when consent changes there.
  useEffect(() => {
    if (!active) return;
    const check = () => {
      if (readChoice() !== "granted" && initialized) {
        disableTracking();
        window.location.reload();
      }
    };
    window.addEventListener("storage", check);
    window.addEventListener("focus", check);
    return () => {
      window.removeEventListener("storage", check);
      window.removeEventListener("focus", check);
    };
  }, [active]);

  if (!active || (choice !== "unset" && !settingsOpen)) return null;

  function choose(value: "granted" | "denied") {
    writeChoice(value);
    setSettingsOpen(false);
  }

  return (
    <section className="analytics-consent" aria-label="Datenschutz-Einstellungen">
      <h2>Ihre Privatsphäre</h2>
      <p>Mit Ihrer Einwilligung verwenden wir Google Analytics, um Besuche und die Nutzung unserer Website zu messen. Die Analyse ist freiwillig. Sie können Ihre Wahl jederzeit über die Cookie-Einstellungen ändern.</p>
      <Link href="/datenschutz/" prefetch={false}>Datenschutzerklärung</Link>
      <div className="analytics-consent-actions">
        <button type="button" onClick={() => choose("denied")}>Ablehnen</button>
        <button type="button" onClick={() => choose("granted")}>Analyse erlauben</button>
      </div>
    </section>
  );
}
