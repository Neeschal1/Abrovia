const KEY = "appliedUniversities";

// String-safe ids, mirroring savedUniversities ("csv-3" or legacy numeric).
const norm = (id) => String(id ?? "");

export const getAppliedUniversityIds = () => {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed.map(norm) : [];
  } catch {
    return [];
  }
};

export const isUniversityApplied = (id) => {
  return getAppliedUniversityIds().includes(norm(id));
};

export const toggleAppliedUniversity = (id) => {
  const key = norm(id);
  const current = getAppliedUniversityIds();
  const next = current.includes(key)
    ? current.filter((item) => item !== key)
    : [...current, key];
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("applied-universities-changed"));
  return next;
};
