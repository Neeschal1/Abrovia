import { useEffect, useState } from "react";
import { getConsent, setConsent, CONSENT_CHANGED_EVENT } from "../../utils/consent";
import { clearToken } from "../../utils/authToken";

const CookieConsent = () => {
  const [consent, setConsentState] = useState(getConsent);

  useEffect(() => {
    const sync = () => setConsentState(getConsent());
    window.addEventListener(CONSENT_CHANGED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CONSENT_CHANGED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (consent) return null;

  const choose = (value) => {
    if (value === "rejected") {
      // Drop anything persisted so far — rejected means tab-session only.
      clearToken();
      try {
        localStorage.removeItem("userData");
      } catch {
        /* storage unavailable */
      }
    }
    setConsent(value);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-lg sm:flex-row sm:items-center sm:p-5">
        <p className="flex-1 text-[12px] leading-6 text-mutedtext sm:text-[13px]">
          <span className="font-semibold text-text">Cookies & sign-in. </span>
          Abrovia uses cookies and local storage to keep you signed in and remember
          your preferences. Accept for the full experience, or reject to use a
          tab-only session with nothing saved on this device.
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="flex h-11 cursor-pointer items-center justify-center rounded-[20px] border border-border px-5 text-[13px] font-semibold text-mutedtext transition hover:border-error hover:text-error"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="flex h-11 cursor-pointer items-center justify-center rounded-[20px] bg-primary px-5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-primarydark"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
