// Site notice choice: "accepted" | "rejected" | null (not asked yet).
// Asked once on the sign-in page. (File is deliberately named without
// blocker-magnet words like "cookie"/"consent" — filter lists block those
// URLs outright.)
const NOTICE_KEY = "abrovia-cookie-consent";
export const NOTICE_CHANGED_EVENT = "abrovia-consent-changed";

export const getNotice = () => {
  try {
    const v = localStorage.getItem(NOTICE_KEY);
    if (v === "accepted" || v === "rejected") return v;
  } catch {
    /* storage unavailable */
  }
  return null;
};

export const setNotice = (value) => {
  if (value !== "accepted" && value !== "rejected") return null;
  try {
    localStorage.setItem(NOTICE_KEY, value);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(NOTICE_CHANGED_EVENT));
  return value;
};
