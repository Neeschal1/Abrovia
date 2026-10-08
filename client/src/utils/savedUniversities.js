const KEY = "savedUniversities";

export const getSavedUniversityIds = () => {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const isUniversitySaved = (id) => {
  return getSavedUniversityIds().includes(Number(id));
};

export const toggleSaveUniversity = (id) => {
  const numericId = Number(id);
  const current = getSavedUniversityIds();
  const next = current.includes(numericId)
    ? current.filter((item) => item !== numericId)
    : [...current, numericId];
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("saved-universities-changed"));
  return next;
};
