// Shared imagery helpers for landing sections.

export const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80";

export const unsplash = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

// Swap to a guaranteed image if a remote photo fails to load.
export const handleImgError = (e) => {
  const el = e.currentTarget;
  if (el.src !== FALLBACK_IMAGE) el.src = FALLBACK_IMAGE;
};
