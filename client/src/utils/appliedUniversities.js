const KEY = "appliedUniversities";

export const getAppliedUniversityIds = () => {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const isUniversityApplied = (id) => {
  return getAppliedUniversityIds().includes(Number(id));
};

export const toggleAppliedUniversity = (id) => {
  const numericId = Number(id);
  const current = getAppliedUniversityIds();
  const next = current.includes(numericId)
    ? current.filter((item) => item !== numericId)
    : [...current, numericId];
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("applied-universities-changed"));
  return next;
};
