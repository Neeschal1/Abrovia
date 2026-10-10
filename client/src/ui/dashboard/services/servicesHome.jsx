import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  Check,
  Clock,
  Crown,
  ImagePlus,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  ADMIN_WHATSAPP_URL,
  PLANS,
  getSubscription,
  isPendingUser,
  isProUser,
  refreshSubscription,
  requestSubscription,
} from "../../../utils/subscription";
import { cancelSubscriptionPayment, submitPayment } from "../../../services/payment/paymentApi";
import { readProfilePhoto } from "../../../utils/profile";
import paymentQR from "../../../assets/images/paymentQR.jpeg";
import { usePrices } from "../../../utils/currency";
import {
  NormalTags,
  SmallDescription,
  SubTitle,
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
  "Save favourites and up to 3 research notes",
  "Application portal links and deadline tracking",
  "Community guides and blogs",
];

const STEPS = ["Scan & pay", "Upload screenshot", "Message admin"];

const formatNprDual = (npr, rate) =>
  `Rs ${Number(npr).toLocaleString("en-IN")} (≈ $${(Number(npr) / rate).toFixed(2)})`;

const CheckoutModal = ({ planId, onClose, onSuccess }) => {
  const { rate } = usePrices();
  const plan = PLANS[planId];
  const [screenshot, setScreenshot] = useState(null); // { name, thumb, file }
  const [error, setError] = useState("");
  const [phase, setPhase] = useState("form"); // form | submitted
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef(null);

  if (!plan || planId === "free") return null;

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const thumb = await readProfilePhoto(file, 800, 0.8);
      setScreenshot({ name: file.name, thumb, file });
      setError("");
    } catch (err) {
      setError(err.message || "Could not use that screenshot.");
    }
  };

  const submit = async () => {
    if (!screenshot) {
      setError("Please upload your payment screenshot first.");
      return;
    }
    setError("");
    setSubmitting(true);
    const { status } = await submitPayment(planId, screenshot.file);
    setSubmitting(false);
    if (status === 201) {
      const sub = await refreshSubscription();
      setPhase("submitted");
      onSuccess(sub);
    } else if (status === 0) {
      const sub = requestSubscription(planId, screenshot);
      setPhase("submitted");
      onSuccess(sub);
    } else {
      setError("Upload failed. Check the file and try again.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      data-lenis-prevent
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-border bg-surface shadow-xl"
        data-lenis-prevent
      >
        <div className="flex items-center justify-between bg-gradient-to-r from-purple-600 to-purple-700 px-5 py-4">
          <p className="flex items-center gap-2 text-[15px] font-bold text-white">
            <Crown size={17} />
            {phase === "submitted" ? "Almost there!" : `Pay for ${plan.label}`}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/20 text-white transition hover:bg-white/30"
          >
            <X size={15} />
          </button>
        </div>

        {phase === "submitted" ? (
          <div className="flex flex-col items-center p-8 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
              <BadgeCheck size={30} />
            </span>
            <p className="mt-3 text-[16px] font-bold text-text">Screenshot received!</p>
            <p className="mt-1 max-w-xs text-[13px] leading-6 text-mutedtext">
              For fast activation, tap below to message the admin on WhatsApp with
              your payment screenshot.
            </p>
            <a
              href={ADMIN_WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[20px] bg-[#25D366] text-[13px] font-bold text-white shadow-sm transition hover:opacity-90"
            >
              <MessageCircle size={16} />
              Message Admin on WhatsApp
            </a>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 h-11 w-full cursor-pointer rounded-[20px] text-[13px] font-semibold text-mutedtext transition hover:text-primary"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="p-5">
            <div className="flex items-center justify-between rounded-2xl bg-background p-4">
              <span className="text-[13px] font-semibold text-text">{plan.label}</span>
              <span className="text-[15px] font-bold text-purple-700">
                {formatNprDual(plan.priceNPR, rate)}
              </span>
            </div>

            <ol className="mt-4 flex items-center gap-1">
              {STEPS.map((step, i) => (
                <li key={step} className="flex flex-1 items-center gap-1 last:flex-none">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      i === 0 ? "bg-purple-600 text-white" : "bg-primarylight text-primary"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="hidden text-[11px] font-medium text-mutedtext min-[400px]:block">
                    {step}
                  </span>
                  {i < STEPS.length - 1 && <span className="mx-1 h-px flex-1 bg-border" />}
                </li>
              ))}
            </ol>

            {/* 1 — Scan & pay */}
            {/* 1 — Scan & pay */}
            <p className="mt-4 text-[13px] font-semibold text-text">
              1. Scan the QR and pay {formatNprDual(plan.priceNPR, rate)}
            </p>
            <div className="mt-2 overflow-hidden rounded-2xl border border-border bg-white p-3">
              <img
                src={paymentQR}
                alt="eSewa payment QR for Pro subscription"
                className="mx-auto h-auto w-full max-w-64 object-contain"
              />
            </div>

            {/* 2 — Upload screenshot */}
            <p className="mt-4 text-[13px] font-semibold text-text">
              2. Upload your payment screenshot
            </p>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
              aria-label="Upload payment screenshot"
            />
            {screenshot ? (
              <div className="mt-2 flex items-center gap-3 rounded-2xl border border-border bg-background p-3">
                <img
                  src={screenshot.thumb}
                  alt="Payment screenshot preview"
                  className="h-14 w-14 shrink-0 rounded-xl object-cover"
                />
                <p className="min-w-0 flex-1 truncate text-[12px] font-medium text-text">
                  {screenshot.name}
                </p>
                <button
                  type="button"
                  onClick={() => setScreenshot(null)}
                  aria-label="Remove screenshot"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border text-mutedtext transition hover:border-error hover:text-error"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-2 flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/40 text-[13px] font-semibold text-primary transition hover:bg-primarylight"
              >
                <ImagePlus size={16} />
                Choose screenshot
              </button>
            )}

            {error && (
              <p className="mt-3 rounded-xl bg-error/10 p-2.5 text-center text-[12px] font-medium text-error">
                {error}
              </p>
            )}

            <button
              type="button"
              onClick={submit}
              disabled={submitting}
              className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[20px] bg-gradient-to-r from-purple-600 to-purple-700 text-[13px] font-bold text-white shadow-sm transition hover:opacity-90 disabled:opacity-60"
            >
              <BadgeCheck size={15} />
              {submitting ? "Uploading…" : "I've Paid — Continue"}
            </button>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-mutedtext">
              <ShieldCheck size={12} className="text-success" />
              The admin verifies every screenshot before activating Pro.
            </p>
            <p className="mt-3 text-center text-[12px] font-semibold text-text">
              Submit your payment screenshot
            </p>
            <a
              href={ADMIN_WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-[20px] bg-[#25D366] text-[13px] font-bold text-white shadow-sm transition hover:opacity-90"
            >
              <MessageCircle size={16} />
              Contact admin for faster activation
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

const ServicesHome = () => {
  const { rate } = usePrices();
  const [subscription, setSubscription] = useState(getSubscription);
  const [checkoutPlan, setCheckoutPlan] = useState(null);

  useEffect(() => {
    const sync = () => setSubscription(getSubscription());
    window.addEventListener("abrovia-subscription-changed", sync);
    window.addEventListener("storage", sync);
    refreshSubscription();
    return () => {
      window.removeEventListener("abrovia-subscription-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const isPro = isProUser(subscription);
  const isPending = isPendingUser(subscription);
  const currentPlan = PLANS[subscription.plan] || null;
  const wantedPlan = subscription.wantedPlan ? PLANS[subscription.wantedPlan] : null;

  const handleCancel = async () => {
    if (!window.confirm(isPro ? "Cancel your Pro subscription? Matches will lock again." : "Withdraw your activation request?")) return;
    // Cancel on the server first: a local-only clear gets reverted by the
    // next status sync while an approved payment still exists.
    await cancelSubscriptionPayment();
    setSubscription(await refreshSubscription({ force: true }));
  };

  return (
    <section className="mx-auto flex w-full flex-col gap-5">
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Go" />
          <span className="text-2xl font-bold text-purple-700">Premium :)</span>
        </div>
        <div className="w-full -mt-6">
          <SmallDescription text="One subscription unlocks Matches, smart profile-based picks and everything Pro across Abrovia." />
        </div>
      </div>

      {/* Current plan / pending request */}
      {isPending ? (
        <div className="flex flex-col gap-4 rounded-2xl border border-secondary/40 bg-gradient-to-r from-secondary/10 via-surface to-surface p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-white">
              <Clock size={22} />
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-text">
                Activation pending{wantedPlan ? ` — ${wantedPlan.label}` : ""}
              </p>
              <p className="mt-0.5 text-[12px] text-mutedtext">
                Screenshot submitted
                {subscription.submittedAt
                  ? ` ${new Date(subscription.submittedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
                  : ""}
                {" "}· the admin activates Pro after verifying your payment.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <a
              href={ADMIN_WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[20px] bg-[#25D366] px-6 text-[13px] font-bold text-white shadow-sm transition hover:opacity-90"
            >
              <MessageCircle size={16} />
              Message Admin on WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCancel}
              className="h-12 shrink-0 cursor-pointer rounded-[20px] border border-border px-6 text-[13px] font-medium text-mutedtext transition hover:border-error hover:text-error"
            >
              Withdraw request
            </button>
          </div>
        </div>
      ) : (
      <div
        className={`flex flex-col gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 ${
          isPro
            ? "border-purple-600/40 bg-gradient-to-r from-purple-600/15 via-surface to-surface"
            : "border-border bg-surface"
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
              isPro ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white" : "bg-primarylight text-primary"
            }`}
          >
            <Crown size={22} />
          </span>
          <div>
            <p className="flex items-center gap-2 text-[15px] font-bold text-text">
              {isPro ? currentPlan.label : "Free plan"}
              {isPro && (
                <span className="rounded-md bg-purple-600 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                  PRO
                </span>
              )}
            </p>
            <p className="mt-0.5 text-[12px] text-mutedtext">
              {isPro
                ? "Premium active — lifetime access, no renewals."
                : "Upgrade any time — one payment, yours forever."}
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
            <Sparkles size={13} className="text-purple-700" />
            Join Pro to unlock Matches
          </div>
        )}
      </div>
      )}

      {/* Plans */}
      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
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

        {["premium"].map((planId) => {
          const plan = PLANS[planId];
          const current = isPro || subscription.plan === planId;
          return (
            <div
              key={planId}
              className="relative flex flex-col rounded-2xl border border-purple-600/50 bg-surface p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6"
            >
              <span className="absolute -top-3 left-5 rounded-full bg-gradient-to-r from-purple-600 to-purple-700 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
                One-time
              </span>
              <SubTitle text={plan.label} />
              <div className="-mt-4">
                <SmallDescription
                  text={`Single Rs ${plan.priceNPR} payment. Yours for a lifetime.`}
                />
              </div>
              <p className="mt-3 text-3xl font-bold text-text">
                {formatNprDual(plan.priceNPR, rate)}
              </p>
              <ul className="mt-4 flex flex-1 flex-col gap-2">
                {PRO_FEATURES.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-text/85">
                    <Check size={15} className="mt-0.5 shrink-0 text-purple-700" />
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
                    : "bg-linear-to-r from-purple-600 to-purple-700 text-white shadow-sm hover:opacity-90"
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
                    Get Premium
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <p className="text-center text-[12px] text-mutedtext">
        Pay by scanning the QR — every screenshot is verified by the admin before Pro activates.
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
