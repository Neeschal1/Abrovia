const SUBSCRIPTION_KEY = "abrovia-subscription";
export const SUBSCRIPTION_CHANGED_EVENT = "abrovia-subscription-changed";

export const PLANS = {
  free: { id: "free", label: "Free", priceUSD: 0, interval: "" },
  "pro-monthly": { id: "pro-monthly", label: "Pro Monthly", priceUSD: 6.99, interval: "month" },
  "pro-yearly": { id: "pro-yearly", label: "Pro Yearly", priceUSD: 59, interval: "year" },
};

export const getSubscription = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(SUBSCRIPTION_KEY) || "{}") || {};
    const plan = PLANS[raw.plan] ? raw.plan : "free";
    return {
      plan,
      startedAt: raw.startedAt || null,
      renewsAt: raw.renewsAt || null,
      last4: raw.last4 || null,
    };
  } catch {
    return { plan: "free", startedAt: null, renewsAt: null, last4: null };
  }
};

export const isProUser = () => getSubscription().plan !== "free";

const renewalDate = (planId) => {
  const date = new Date();
  date.setMonth(date.getMonth() + (planId === "pro-yearly" ? 12 : 1));
  return date.toISOString();
};

export const subscribe = (planId, last4 = null) => {
  if (!PLANS[planId] || planId === "free") return getSubscription();
  const next = {
    plan: planId,
    startedAt: new Date().toISOString(),
    renewsAt: renewalDate(planId),
    last4,
  };
  try {
    localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(SUBSCRIPTION_CHANGED_EVENT));
  return next;
};

export const cancelSubscription = () => {
  const next = { plan: "free", startedAt: null, renewsAt: null, last4: null };
  try {
    localStorage.setItem(SUBSCRIPTION_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(SUBSCRIPTION_CHANGED_EVENT));
  return next;
};
