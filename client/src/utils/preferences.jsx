import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "abrovia-preferences";

export const DEFAULT_PREFERENCES = {
  // "both" | "usd" | "npr" — applied to every price in the dashboard.
  currencyMode: "both",
  // Explore section defaults.
  exploreSort: "match", // "match" | "rating" | "tuitionAsc"
  explorePerPage: 50, // 20 | 50 | 100
  // Home dashboard visibility.
  deadlineReminders: true,
  scholarshipAlerts: true,
};

const sanitize = (raw) => {
  const next = { ...DEFAULT_PREFERENCES };
  if (!raw || typeof raw !== "object") return next;
  if (["both", "usd", "npr"].includes(raw.currencyMode)) {
    next.currencyMode = raw.currencyMode;
  }
  if (["match", "rating", "tuitionAsc"].includes(raw.exploreSort)) {
    next.exploreSort = raw.exploreSort;
  }
  if ([20, 50, 100].includes(Number(raw.explorePerPage))) {
    next.explorePerPage = Number(raw.explorePerPage);
  }
  if (typeof raw.deadlineReminders === "boolean") {
    next.deadlineReminders = raw.deadlineReminders;
  }
  if (typeof raw.scholarshipAlerts === "boolean") {
    next.scholarshipAlerts = raw.scholarshipAlerts;
  }
  return next;
};

const loadPreferences = () => {
  try {
    return sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY)));
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
};

const PreferencesContext = createContext({
  prefs: DEFAULT_PREFERENCES,
  updatePrefs: () => {},
  resetPrefs: () => {},
});

export const PreferencesProvider = ({ children }) => {
  const [prefs, setPrefs] = useState(loadPreferences);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      /* storage unavailable */
    }
  }, [prefs]);

  const value = useMemo(
    () => ({
      prefs,
      updatePrefs: (patch) =>
        setPrefs((prev) => sanitize({ ...prev, ...patch })),
      resetPrefs: () => setPrefs({ ...DEFAULT_PREFERENCES }),
    }),
    [prefs]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => useContext(PreferencesContext);
