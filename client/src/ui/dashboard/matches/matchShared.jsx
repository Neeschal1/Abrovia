// Shared helpers for CSV-record universities (server research dataset).
// Images ship with the records; the onError net covers the odd dead link.
export { MATCH_IMAGES, FALLBACK_MATCH_IMAGE, matchImageFor } from "../../../constants/universityImages";
import { FALLBACK_MATCH_IMAGE } from "../../../constants/universityImages";

// Recursively flatten mixed dict/list/string cells into plain readable
// lines, so no [object Object] ever reaches the screen. JSON-encoded
// strings are parsed first (a backstop for any cell the server passes
// through raw). Known {key, value} pairs collapse to one tidy line.
const PAIR_JOINS = {
  "cost|program": (o) => `${o.program} — ${o.cost}`,
  "detail|name": (o) => `${o.name} — ${o.detail}`,
  "score|test": (o) => `${o.test}: ${o.score}`,
  "date|intake": (o) => `${o.intake}: ${o.date}`,
};

const collapsePair = (obj) => {
  const keys = Object.keys(obj).sort().join("|");
  const join = PAIR_JOINS[keys];
  if (join && Object.values(obj).every((v) => typeof v !== "object")) {
    return join(obj);
  }
  return null;
};

export const flatLines = (v) => {
  if (v === null || v === undefined) return [];
  if (typeof v === "string") {
    const trimmed = v.trim();
    if (
      (trimmed.startsWith("[") || trimmed.startsWith("{")) &&
      trimmed.length > 1
    ) {
      try {
        return flatLines(JSON.parse(trimmed));
      } catch {
        /* not JSON — fall through to plain text */
      }
    }
    return trimmed ? [trimmed] : [];
  }
  if (Array.isArray(v)) return v.flatMap((x) => flatLines(x));
  if (typeof v === "object") {
    const collapsed = collapsePair(v);
    if (collapsed) return [collapsed];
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
// Also accepts the legacy nested { USA: [[...]] } shape so the UI keeps
// working even if the backend deployment lags behind the frontend.
export const readMatchRecord = (rec) => {
  if (!rec || typeof rec !== "object") {
    return {
      name: "University", image: "", country: "", rating: null, tagline: "",
      description: "", location: "", courses: [], duration: [], tuition: [],
      living: "", admission: [], gpa: [], language: [], tests: [], documents: [],
      deadlines: [], fees: [], scholarships: [], opportunities: [], housing: [],
      link: "", website: "",
    };
  }
  if (rec.USA) {
    const blocks = rec.USA?.[0] || [];
    const sections = {};
    blocks.forEach((b) => {
      if (b && typeof b === "object") {
        Object.entries(b).forEach(([k, v]) => {
          if (v && typeof v === "object") sections[k] = v;
        });
      }
    });
    const courses = sections.university_courses_details || {};
    const expenses = sections.expenses_details || {};
    const enroll = sections.enrollment_requirements || {};
    const info = sections.additional_info || {};
    const rawImages = courses.university_images || [];
    const flatImages = (Array.isArray(rawImages[0]) ? rawImages[0] : rawImages) || [];
    const realImage = (Array.isArray(flatImages) ? flatImages : [flatImages]).find(
      (u) => typeof u === "string" && u.startsWith("http") && !u.includes("example.com")
    );
    return {
      name: courses.university_name || "University",
      image: realImage || "",
      country: "United States",
      rating: null,
      tagline: "",
      description: "",
      location: courses.location || "",
      courses: flatLines(courses.available_courses),
      duration: flatLines(courses.program_duration),
      tuition: [...flatLines(courses.tuition_fees), ...flatLines(courses.cost_of_attendance)].slice(0, 4),
      living: flatLines(expenses.estimated_living_expenses).slice(0, 2).join(" · "),
      admission: flatLines(enroll.admission_requirements),
      gpa: flatLines(enroll.academic_or_gpa_requirements),
      language: flatLines(enroll.language_requirements),
      tests: flatLines(enroll.required_tests),
      documents: flatLines(enroll.application_requirements_and_documents),
      deadlines: flatLines(enroll.application_deadlines_and_intakes),
      fees: flatLines(enroll.application_fees),
      scholarships: flatLines(info.scholarships_and_aids),
      opportunities: flatLines(info.opportunities),
      housing: flatLines(info.housing_and_accomodation),
      link: info.redirect_link || "",
      website: info.redirect_link || "",
    };
  }
  return {
    name: rec.name || "University",
    image: rec.image || "",
    country: rec.country || "",
    rating: rec.rating ?? null,
    tagline: rec.tagline || "",
    description: rec.description || "",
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
