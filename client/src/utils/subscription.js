import api from "../constants/api";
import { API } from "../constants/apiEndpoints";

const SUBSCRIPTION_KEY = "abrovia-subscription";
export const SUBSCRIPTION_CHANGED_EVENT = "abrovia-subscription-changed";

// Admin WhatsApp for fast manual Pro activation.
export const ADMIN_WHATSAPP_URL = "https://wa.me/qr/EFENJYNUTBYNO1";

export const PREMIUM_PRICE_NPR = 299;
export const VIP_PRICE_NPR = 399;

export const PLANS = {
  free: { id: "free", label: "Free", priceNPR: 0, interval: "" },
  premium: { id: "premium", label: "Premium", priceNPR: PREMIUM_PRICE_NPR, interval: "1 month" },
  vip: { id: "vip", label: "VIP", priceNPR: VIP_PRICE_NPR, interval: "lifetime" },
};

const VALID_PLANS = ["free", "pending", "premium", "vip"];

const emptySubscription = () => ({
  plan: "free",
  wantedPlan: null,
  receiptName: null,
  receiptThumb: null,
  submittedAt: null,
  startedAt: null,
  renewsAt: null,
});

export const getSubscription = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(SUBSCRIPTION_KEY) || "{}") || {};
    if (!VALID_PLANS.includes(raw.plan)) return emptySubscription();
    return {
      ...emptySubscription(),
      ...raw,
      wantedPlan: PLANS[raw.wantedPlan] ? raw.wantedPlan : null,
    };
  } catch {
    return emptySubscription();
  }
};

export const isProUser = (sub) => {
  const plan = sub?.plan || getSubscription().plan;
  return plan === "premium" || plan === "vip" || plan.startsWith("pro-");
};

export const isVipUser = (sub) => {
  const plan = sub?.plan || getSubscription().plan;
  return plan === "vip";
};

export const isPendingUser = (sub) => (sub?.plan || getSubscription().plan) === "pending";

const persist = (next) => {
  try {
    localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(SUBSCRIPTION_CHANGED_EVENT));
  return next;
};

// Files a manual activation request: the user paid via QR and uploaded a
// payment screenshot. The admin activates Pro after verifying on WhatsApp.
// Kept as the offline fallback — prefer submitPremiumPayment below.
export const requestSubscription = (planId, receipt = {}) => {
  if (!PLANS[planId] || planId === "free") return getSubscription();
  return persist({
    ...emptySubscription(),
    plan: "pending",
    wantedPlan: planId,
    receiptName: receipt.name || null,
    receiptThumb: receipt.thumb || null,
    submittedAt: new Date().toISOString(),
  });
};

// Pulls the source-of-truth subscription state from the server
// (approved payments → premium) and persists it locally.
// Coalesced + short-TTL cached: many dashboard components call this on
// mount, but it must hit the network at most once per burst.
let refreshPending = null;
let refreshAt = 0;
const REFRESH_TTL_MS = 30000;
export const refreshSubscription = async (options = {}) => {
  const { force = false } = options;
  const now = Date.now();
  if (!force && refreshPending) return refreshPending;
  if (!force && now - refreshAt < REFRESH_TTL_MS) return getSubscription();
  refreshPending = (async () => {
    try {
      const res = await api.get(API.PAYMENTS.STATUS, { timeout: 60000 });
      const { pro, pending, plan } = res.data || {};
      const next = persist({
        ...emptySubscription(),
        plan: pro ? (plan === "vip" ? "vip" : "premium") : pending ? "pending" : "free",
      });
      refreshAt = Date.now();
      return next;
    } catch {
      return getSubscription();
    } finally {
      refreshPending = null;
    }
  })();
  return refreshPending;
};

export const cancelSubscription = () => persist(emptySubscription());
