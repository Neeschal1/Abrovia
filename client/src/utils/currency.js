import { useEffect, useState } from "react";
import { usePreferences } from "./preferences";

// Static fallback rate. Replaced by the live rate whenever the
// exchange-rate API resolves (cached for 24h in localStorage).
export const USD_TO_NPR = 140;

const RATE_KEY = "abrovia-usd-npr-rate";
const RATE_TS_KEY = "abrovia-usd-npr-ts";
const DAY_MS = 24 * 60 * 60 * 1000;

let liveNprRate = null;

const readCachedRate = () => {
  try {
    const raw = localStorage.getItem(RATE_KEY);
    const ts = Number(localStorage.getItem(RATE_TS_KEY) || 0);
    const value = Number(raw);
    if (!Number.isFinite(value) || value <= 0) return null;
    return { value, fresh: Date.now() - ts < DAY_MS };
  } catch {
    return null;
  }
};

// Current best-known rate: live (in-memory) → fresh cache → static fallback.
export const getExchangeRate = () => {
  if (Number.isFinite(liveNprRate) && liveNprRate > 0) return liveNprRate;
  return readCachedRate()?.value ?? USD_TO_NPR;
};

export const isLiveRate = () => {
  if (Number.isFinite(liveNprRate) && liveNprRate > 0) return true;
  return readCachedRate()?.fresh === true;
};

// Fetches USD→NPR from a free no-key API, caches it, and returns the rate.
export const fetchLiveRate = async () => {
  const cached = readCachedRate();
  if (cached?.fresh) {
    liveNprRate = cached.value;
    return cached.value;
  }
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!res.ok) throw new Error("rate request failed");
    const data = await res.json();
    const npr = Number(data?.rates?.NPR);
    if (!Number.isFinite(npr) || npr <= 0) throw new Error("bad rate");
    liveNprRate = Math.round(npr * 100) / 100;
    try {
      localStorage.setItem(RATE_KEY, String(liveNprRate));
      localStorage.setItem(RATE_TS_KEY, String(Date.now()));
    } catch {
      /* storage unavailable */
    }
    return liveNprRate;
  } catch {
    return getExchangeRate();
  }
};

// React hook: returns the best-known rate immediately, then upgrades to
// the live rate once it resolves (re-rendering every price on the page).
export const useExchangeRate = () => {
  const [rate, setRate] = useState(getExchangeRate);
  const [live, setLive] = useState(isLiveRate);

  useEffect(() => {
    let active = true;
    fetchLiveRate().then((value) => {
      if (!active) return;
      setRate(value);
      setLive(isLiveRate());
    });
    return () => {
      active = false;
    };
  }, []);

  return { rate, live };
};

export const usdToNpr = (usd, rate = getExchangeRate()) => {
  const value = Number(usd);
  if (!Number.isFinite(value)) return 0;
  return Math.round(value * rate);
};

export const formatUSD = (usd) =>
  `$${Number(usd).toLocaleString("en-US")}`;

export const formatNPR = (usd, rate = getExchangeRate()) =>
  `Rs ${usdToNpr(usd, rate).toLocaleString("en-IN")}`;

// Legacy alias (always dual). Prefer usePrices()/formatPrice.
export const formatDualCurrency = (usd, rate = getExchangeRate()) =>
  formatPrice(usd, "both", rate);
// "usd" → "$25,000", "npr" → "Rs 35,00,000".
export const formatPrice = (usd, mode = "both", rate = getExchangeRate()) => {
  if (usd === null || usd === undefined || usd === "") return "Not available";
  const value = Number(usd);
  if (!Number.isFinite(value)) return String(usd);
  if (mode === "usd") return formatUSD(value);
  if (mode === "npr") return formatNPR(value, rate);
  return `${formatUSD(value)} (≈ ${formatNPR(value, rate)})`;
};

// Mode-aware version of withNPR for legacy "$X …" display strings.
// In "npr" mode the dollar figure itself is replaced by rupees.
export const formatPriceText = (text, mode = "both", rate = getExchangeRate()) => {
  const usd = extractUSD(text);
  if (usd === null) return text;
  if (mode === "usd") return String(text);
  if (mode === "npr") {
    return String(text).replace(/\$[\d,.]+/, formatNPR(usd, rate));
  }
  return `${text} (≈ ${formatNPR(usd, rate)})`;
};

// React hook: live rate + the currency mode from Settings, with bound
// formatters — the single pricing entry point for the whole dashboard.
export const usePrices = () => {
  const { rate, live } = useExchangeRate();
  const { prefs } = usePreferences();
  const mode = prefs.currencyMode;
  const unit = mode === "usd" ? "(USD)" : mode === "npr" ? "(NPR)" : "(USD · NPR)";
  return {
    rate,
    live,
    mode,
    unit,
    price: (usd) => formatPrice(usd, mode, rate),
    priceText: (text) => formatPriceText(text, mode, rate),
  };
};

// Extracts the first $ amount from a legacy display string, e.g.
// "$5,727.21 per 12-18 credits" → 5727.21
export const extractUSD = (text) => {
  if (typeof text === "number") return text;
  if (!text) return null;
  const match = String(text).replace(/,/g, "").match(/\$([\d.]+)/);
  return match ? Number(match[1]) : null;
};

// Appends the NPR equivalent to a legacy display string when it holds a $ value.
export const withNPR = (text, rate = getExchangeRate()) => {
  const usd = extractUSD(text);
  if (usd === null) return text;
  return `${text} (≈ ${formatNPR(usd, rate)})`;
};
