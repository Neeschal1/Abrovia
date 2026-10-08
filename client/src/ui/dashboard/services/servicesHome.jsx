import { useEffect, useState } from "react";
import {
  BadgeCheck,
  Check,
  Crown,
  CreditCard,
  Loader2,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { PLANS, cancelSubscription, getSubscription, subscribe } from "../../../utils/subscription";
import { usePrices } from "../../../utils/currency";
import {
  Description,
  NormalTags,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";

const PRO_FEATURES = [
  "Unlock Matches — profile-based top university picks",
  "Smart matching from your GPA, budget and destination",
  "Unlimited saved universities and research notes",
  "Priority deadline and scholarship alerts",
  "Early access to new destinations and tools",
];

const FREE_FEATURES = [
  "Explore 300+ universities with USD · NPR pricing",
  "Save favourites and write research notes",
  "Application portal links and deadline tracking",
  "Community guides and blogs",
];

const formatCardNumber = (value) =>
  value.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");

const formatExpiry = (value) => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

const CheckoutModal = ({ planId, onClose, onSuccess }) => {
  const { price } = usePrices();
  const plan = PLANS[planId];
  const [card, setCard] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [phase, setPhase] = useState("form"); // form | processing | success

  if (!plan || planId === "free") return null;

  const pay = () => {
    if (card.replace(/\s/g, "").length !== 16) {
      setError("Enter the 16-digit card number.");
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(expiry)) {
      setError("Enter expiry as MM/YY.");
      return;
    }
    if (cvc.length < 3) {
      setError("Enter the 3-digit CVC.");
      return;
    }
    if (!name.trim()) {
      setError("Enter the name on the card.");
      return;
    }
    setError("");
    setPhase("processing");
    setTimeout(() => {
      const sub = subscribe(planId, card.replace(/\s/g, "").slice(-4));
      setPhase("success");
      setTimeout(() => onSuccess(sub), 1400);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-border bg-surface shadow-xl">
        <div className="flex items-center justify-between bg-gradient-to-r from-secondary to-secondarydark px-5 py-4">
          <p className="flex items-center gap-2 text-[15px] font-bold text-white">
            <Crown size={17} />
            {phase === "success" ? "Welcome to Pro!" : `Checkout — ${plan.label}`}
          </p>
          {phase === "form" && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close checkout"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {phase === "success" ? (
          <div className="flex flex-col items-center p-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
              <BadgeCheck size={30} />
            </span>
            <p className="mt-3 text-[16px] font-bold text-text">Payment successful</p>
            <p className="mt-1 text-[13px] text-mutedtext">
              Matches and every Pro feature are now unlocked.
            </p>
          </div>
        ) : phase === "processing" ? (
          <div className="flex flex-col items-center p-10 text-center">
            <Loader2 size={32} className="animate-spin text-secondarydark" />
            <p className="mt-3 text-[14px] font-semibold text-text">Processing payment…</p>
            <p className="mt-1 text-[12px] text-mutedtext">Do not close this window.</p>
          </div>
        ) : (
          <div className="p-5">
            <div className="rounded-2xl bg-background p-4">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-semibold text-text">{plan.label}</span>
                <span className="font-bold text-secondarydark">
                  {price(plan.priceUSD)}
                  <span className="font-medium text-mutedtext">/{plan.interval}</span>
                </span>
              </div>
              <p className="mt-1 text-[11px] text-mutedtext">
                Renews {plan.interval}ly · cancel anytime · demo checkout, no real charge.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-text">Name on card</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition placeholder:text-mutedtext/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-text">Card number</label>
                <div className="relative">
                  <input
                    value={card}
                    onChange={(e) => setCard(formatCardNumber(e.target.value))}
                    placeholder="4242 4242 4242 4242"
                    inputMode="numeric"
                    className="h-12 w-full rounded-xl border border-border bg-background px-4 pr-11 text-sm text-text outline-none transition placeholder:text-mutedtext/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                  <CreditCard size={17} className="absolute right-4 top-1/2 -translate-y-1/2 text-mutedtext" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-text">Expiry</label>
                  <input
                    value={expiry}
                    onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                    placeholder="MM/YY"
                    inputMode="numeric"
                    className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition placeholder:text-mutedtext/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-text">CVC</label>
                  <input
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    placeholder="123"
                    inputMode="numeric"
                    className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition placeholder:text-mutedtext/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
                  />
                </div>
              </div>
            </div>

            {error && (
              <p className="mt-3 rounded-xl bg-error/10 p-2.5 text-center text-[12px] font-medium text-error">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={pay}
              className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[20px] bg-gradient-to-r from-secondary to-secondarydark text-[13px] font-bold text-white shadow-sm transition hover:opacity-90"
            >
              <LockKeyhole size={14} />
              Pay {price(plan.priceUSD)}
            </button>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-mutedtext">
              <ShieldCheck size={12} className="text-success" />
              Secured demo checkout — use any test details.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

const ServicesHome = () => {
  const { price } = usePrices();
  const [subscription, setSubscription] = useState(getSubscription);
  const [checkoutPlan, setCheckoutPlan] = useState(null);

  useEffect(() => {
    const sync = () => setSubscription(getSubscription());
    window.addEventListener("abrovia-subscription-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("abrovia-subscription-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isPro = subscription.plan !== "free";
  const currentPlan = PLANS[subscription.plan];

  const handleCancel = () => {
    if (!window.confirm("Cancel your Pro subscription? Matches will lock again.")) return;
    setSubscription(cancelSubscription());
  };

  return (
    <section className="mx-auto flex w-full flex-col gap-5 lg:w-[80%]">
      <div className="flex flex-col items-start gap-2">
        <Tags tagText="Services & Premium" />
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Go" />
          <span className="text-2xl font-bold text-secondarydark">Premium :)</span>
        </div>
        <div className="w-full lg:w-[80%]">
          <Description text="One subscription unlocks Matches, smart profile-based picks and everything Pro across Abrovia." />
        </div>
      </div>

      {/* Current plan */}
      <div
        className={`flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
          isPro
            ? "border-secondary/40 bg-gradient-to-r from-secondary/15 via-surface to-surface"
            : "border-border bg-surface"
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
              isPro ? "bg-gradient-to-r from-secondary to-secondarydark text-white" : "bg-primarylight text-primary"
            }`}
          >
            <Crown size={22} />
          </span>
          <div>
            <p className="flex items-center gap-2 text-[15px] font-bold text-text">
              {isPro ? currentPlan.label : "Free plan"}
              {isPro && (
                <span className="rounded-md bg-secondary px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                  PRO
                </span>
              )}
            </p>
            <p className="mt-0.5 text-[12px] text-mutedtext">
              {isPro && subscription.renewsAt
                ? `Renews ${new Date(subscription.renewsAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}${subscription.last4 ? ` · card •• ${subscription.last4}` : ""}`
                : "Upgrade any time — cancel any time."}
            </p>
          </div>
        </div>
        {isPro ? (
          <button
            type="button"
            onClick={handleCancel}
            className="h-11 shrink-0 cursor-pointer rounded-[20px] border border-border px-6 text-[13px] font-medium text-mutedtext transition hover:border-error hover:text-error"
          >
            Cancel subscription
          </button>
        ) : (
          <div className="flex items-center gap-1.5 text-[12px] text-mutedtext">
            <Sparkles size={13} className="text-secondarydark" />
            Join Pro to unlock Matches
          </div>
        )}
      </div>

      {/* Plans */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SubTitle text="Free" />
          <div className="-mt-4">
            <SmallDescription text="Everything you use today, forever free." />
          </div>
          <p className="mt-3 text-3xl font-bold text-text">$0</p>
          <ul className="mt-4 flex flex-1 flex-col gap-2">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-2 text-[13px] text-mutedtext">
                <Check size={15} className="mt-0.5 shrink-0 text-success" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <NormalTags tagText={isPro ? "Included in Pro" : "Current plan"} />
          </div>
        </div>

        {["pro-monthly", "pro-yearly"].map((planId) => {
          const plan = PLANS[planId];
          const popular = planId === "pro-yearly";
          const current = subscription.plan === planId;
          return (
            <div
              key={planId}
              className={`relative flex flex-col rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${
                popular ? "border-secondary/50 bg-surface" : "border-border bg-surface"
              }`}
            >
              {popular && (
                <span className="absolute -top-3 left-5 rounded-full bg-gradient-to-r from-secondary to-secondarydark px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                  Best value
                </span>
              )}
              <SubTitle text={plan.label} />
              <div className="-mt-4">
                <SmallDescription
                  text={popular ? "Two months free versus monthly." : "Flexible month-to-month Pro."}
                />
              </div>
              <p className="mt-3 text-3xl font-bold text-text">
                {price(plan.priceUSD)}
                <span className="text-[13px] font-medium text-mutedtext">/{plan.interval}</span>
              </p>
              <ul className="mt-4 flex flex-1 flex-col gap-2">
                {PRO_FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-text/85">
                    <Check size={15} className="mt-0.5 shrink-0 text-secondarydark" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                disabled={current}
                onClick={() => setCheckoutPlan(planId)}
                className={`mt-5 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[20px] text-[13px] font-bold transition ${
                  current
                    ? "cursor-default bg-success/10 text-success"
                    : "bg-gradient-to-r from-secondary to-secondarydark text-white shadow-sm hover:opacity-90"
                }`}
              >
                {current ? (
                  <>
                    <BadgeCheck size={15} />
                    Current plan
                  </>
                ) : (
                  <>
                    <Crown size={15} />
                    Choose {planId === "pro-yearly" ? "Yearly" : "Monthly"}
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <p className="text-center text-[12px] text-mutedtext">
        Demo checkout — no real payment is processed. Prices convert to NPR at the live rate from Settings.
      </p>

      {checkoutPlan && (
        <CheckoutModal
          planId={checkoutPlan}
          onClose={() => setCheckoutPlan(null)}
          onSuccess={(sub) => {
            setSubscription(sub);
            setCheckoutPlan(null);
          }}
        />
      )}
    </section>
  );
};

export default ServicesHome;
