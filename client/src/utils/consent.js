// Cookie-consent choice: "accepted" | "rejected" | null (not asked yet).
// Stored locally once the user decides on the sign-in page.
const CONSENT_KEY = "abrovia-cookie-consent";
export const CONSENT_CHANGED_EVENT = "abrovia-consent-changed";

export const getConsent = () => {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    if (v === "accepted" || v === "rejected") return v;
  } catch {
    /* storage unavailable */
  }
  return null;
};

export const setConsent = (value) => {
  if (value !== "accepted" && value !== "rejected") return null;
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
  return value;
};
