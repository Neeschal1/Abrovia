const SUBSCRIPTION_KEY = "abrovia-subscription";
export const SUBSCRIPTION_CHANGED_EVENT = "abrovia-subscription-changed";

// Admin WhatsApp for fast manual Pro activation.
export const ADMIN_WHATSAPP_URL = "https://wa.me/qr/EFENJYNUTBYNO1";

export const PLANS = {
  free: { id: "free", label: "Free", priceUSD: 0, interval: "" },
  "pro-monthly": { id: "pro-monthly", label: "Pro Monthly", priceUSD: 2, interval: "month" }
};

const VALID_PLANS = ["free", "pending", "pro-monthly", "pro-yearly"];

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

export const isProUser = (sub) => (sub?.plan || getSubscription().plan).startsWith("pro-");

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

export const cancelSubscription = () => persist(emptySubscription());
