const KEY = "savedUniversities";

// University ids are strings ("csv-3" from the server catalog, legacy
// numeric ids from the old static array). Always compare as strings.
const norm = (id) => String(id ?? "");

export const getSavedUniversityIds = () => {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed.map(norm) : [];
  } catch {
    return [];
  }
};

export const isUniversitySaved = (id) => {
  return getSavedUniversityIds().includes(norm(id));
};

export const toggleSaveUniversity = (id) => {
  const key = norm(id);
  const current = getSavedUniversityIds();
  const next = current.includes(key)
    ? current.filter((item) => item !== key)
    : [...current, key];
  localStorage.setItem(KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("saved-universities-changed"));
  return next;
};
