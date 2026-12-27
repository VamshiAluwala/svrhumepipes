// Where a visitor came from (ad keyword, search, social, direct), remembered for 30 days
// so a lead sent later can say "Google Ads, keyword: hume pipes warangal".
// Google Ads must append UTM tags via the account's Final URL suffix:
//   utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}

const KEY = "svr_source";
const TTL = 30 * 24 * 60 * 60 * 1000;

type Touch = {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  gclid?: boolean;
  referrer?: string;
  landing: string;
  at: number;
};

/** Call once per page load. A paid or tagged visit always replaces an older record. */
export function captureSource() {
  try {
    const q = new URLSearchParams(location.search);
    const tagged = q.has("utm_source") || q.has("gclid") || q.has("fbclid");
    const old = read();
    if (old && !tagged) return;
    const ref = document.referrer && !document.referrer.includes(location.host) ? document.referrer : undefined;
    const touch: Touch = {
      source: q.get("utm_source") ?? (q.has("gclid") ? "google" : q.has("fbclid") ? "facebook" : undefined),
      medium: q.get("utm_medium") ?? (q.has("gclid") ? "cpc" : undefined),
      campaign: q.get("utm_campaign") ?? undefined,
      term: q.get("utm_term") ?? undefined,
      gclid: q.has("gclid") || undefined,
      referrer: ref ? new URL(ref).hostname : undefined,
      landing: location.pathname,
      at: Date.now(),
    };
    localStorage.setItem(KEY, JSON.stringify(touch));
  } catch {
    // storage blocked (private mode): leads just won't carry a source
  }
}

function read(): Touch | null {
  try {
    const t = JSON.parse(localStorage.getItem(KEY) ?? "null") as Touch | null;
    return t && Date.now() - t.at < TTL ? t : null;
  } catch {
    return null;
  }
}

function fromGoogleAds(t: Touch | null) {
  return !!t && t.source === "google" && (t.medium === "cpc" || t.medium === "paid" || !!t.gclid);
}

const AD_LINE = "I found you on Google Ads.";

/** When an ad visitor taps any WhatsApp link, add AD_LINE to the ready-made message. Returns a cleanup. */
export function markAdWhatsApp() {
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href*="wa.me/"]');
    if (!a || !fromGoogleAds(read())) return;
    const url = new URL(a.href);
    const msg = url.searchParams.get("text") ?? "";
    if (msg.includes(AD_LINE)) return;
    // encodeURIComponent, not searchParams.set: WhatsApp can show "+" instead of spaces
    a.href = `${url.origin}${url.pathname}?text=${encodeURIComponent(`${msg}\n\n${AD_LINE}`.trim())}`;
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}

// Size the visitor checked in the estimator, until they contact us or it is reported.
let checked = "";
let contacted = false;

/** The visitor changed the estimator. Reported only if they leave without contacting us. */
export function noteEstimate(detail: string) {
  if (!contacted) checked = detail;
}

/** The visitor called, opened WhatsApp or sent a form, so there is no lost price check to report. */
export function markContacted() {
  contacted = true;
  checked = "";
}

/**
 * Email the owner when someone taps a phone, WhatsApp or directions link, or checks a size and
 * leaves without contacting: when, and where they came from. Returns a cleanup.
 */
export function logTaps() {
  const last: Record<string, number> = {};
  const send = (kind: string, detail?: string) => {
    // keepalive: the request survives the phone switching to the dialler, WhatsApp or Maps
    fetch("/api/tap", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, detail, cameFrom: leadSource(), page: location.pathname }),
    }).catch(() => {});
  };
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>(
      'a[href^="tel:"],a[href*="wa.me/"],a[href*="google.com/maps"]'
    );
    if (!a) return;
    const kind = a.href.startsWith("tel:") ? "call" : a.href.includes("wa.me/") ? "whatsapp" : "directions";
    if (kind === "directions") window.gtag?.("event", "click_directions", { page_path: location.pathname });
    else markContacted();
    if (Date.now() - (last[kind] ?? 0) < 60_000) return; // repeat taps within a minute are one contact
    last[kind] = Date.now();
    send(kind);
  };
  // "hidden" is the last event phones reliably fire when a visitor closes or leaves the page
  const onHide = () => {
    if (document.visibilityState !== "hidden" || !checked) return;
    try {
      if (sessionStorage.getItem("svr_estimate")) return; // one email per visit
      sessionStorage.setItem("svr_estimate", "1");
    } catch {
      // storage blocked: still report, "checked" is cleared below
    }
    send("estimate", checked);
    checked = "";
  };
  document.addEventListener("click", onClick, true);
  document.addEventListener("visibilitychange", onHide);
  return () => {
    document.removeEventListener("click", onClick, true);
    document.removeEventListener("visibilitychange", onHide);
  };
}

/** One readable line for the lead email / sheet / WhatsApp alert. */
export function leadSource(): string {
  const t = read();
  if (!t) return "Direct / unknown";
  const paid = t.medium === "cpc" || t.medium === "paid" || t.gclid;
  const channel =
    paid && t.source === "google" ? "Google Ads"
    : paid ? `Paid ads (${t.source ?? "unknown"})`
    : t.source ? `${t.source}${t.medium ? ` / ${t.medium}` : ""}`
    : t.referrer?.includes("google.") ? "Google search (free listing)"
    : t.referrer ? t.referrer
    : "Direct (typed or saved link)";
  return [
    channel,
    t.term && `keyword: ${t.term}`,
    t.campaign && `campaign: ${t.campaign}`,
    `landed on: ${t.landing}`,
  ]
    .filter(Boolean)
    .join(" | ");
}
