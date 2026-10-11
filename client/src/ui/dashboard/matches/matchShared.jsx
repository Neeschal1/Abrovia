// Shared helpers for CSV-record universities (server research dataset).
// Images ship with the records; the onError net covers the odd dead link.
export { MATCH_IMAGES, FALLBACK_MATCH_IMAGE, matchImageFor } from "../../../constants/universityImages";
import { FALLBACK_MATCH_IMAGE } from "../../../constants/universityImages";

// Recursively flatten mixed dict/list/string cells into plain readable
// lines, so no [object Object] ever reaches the screen.
export const flatLines = (v) => {
  if (v === null || v === undefined) return [];
  if (Array.isArray(v)) return v.flatMap((x) => flatLines(x));
  if (typeof v === "object") {
    return Object.entries(v).flatMap(([k, val]) => {
      const inner = flatLines(val);
      if (inner.length === 0) return [];
      if (inner.length === 1) return [`${k}: ${inner[0]}`];
      return [`${k}:`, ...inner.map((line) => `  ${line}`)];
    });
  }
  const s = String(v).trim();
  return s ? [s] : [];
};

export const MatchImage = ({ src, alt, className }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    onError={(e) => {
      if (e.currentTarget.dataset.fbk) return;
      e.currentTarget.dataset.fbk = "1";
      e.currentTarget.src = FALLBACK_MATCH_IMAGE;
    }}
    className={className}
  />
);

// Flat server record -> display fields for cards and detail views.
export const readMatchRecord = (rec) => {
  if (!rec || typeof rec !== "object") {
    return {
      name: "University", location: "", courses: [], duration: [], tuition: [],
      living: "", admission: [], gpa: [], language: [], tests: [], documents: [],
      deadlines: [], fees: [], scholarships: [], opportunities: [], housing: [],
      link: "", website: "",
    };
  }
  return {
    name: rec.name || "University",
    image: rec.image || "",
    location: [rec.location, rec.city, rec.country].filter(Boolean).join(" · ") || rec.location || "",
    courses: flatLines(rec.programs),
    duration: [...flatLines(rec.durationUndergraduate), ...flatLines(rec.durationGraduate)],
    tuition: [...flatLines(rec.tuitionFees), ...flatLines(rec.totalCost)].slice(0, 4),
    living: flatLines(rec.livingExpenses).slice(0, 2).join(" · "),
    admission: flatLines(rec.admissionRequirements),
    gpa: flatLines(rec.gpaRequirements),
    language: flatLines(rec.englishRequirements),
    tests: flatLines(rec.requiredTests),
    documents: flatLines(rec.applicationDocs),
    deadlines: flatLines(rec.deadlines),
    fees: flatLines(rec.applicationFee),
    scholarships: flatLines(rec.scholarships),
    opportunities: flatLines(rec.internships),
    housing: flatLines(rec.housing),
    link: rec.applyLink || rec.website || "",
    website: rec.website || "",
  };
};
