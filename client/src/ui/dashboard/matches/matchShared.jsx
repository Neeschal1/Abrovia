// Shared helpers for the Matches section: server CSV records carry
// placeholder example.com images, so cards and details use the verified
// high-quality pool (by university index) with an onError safety net.
export { MATCH_IMAGES, FALLBACK_MATCH_IMAGE, matchImageFor } from "../../../constants/universityImages";
import { FALLBACK_MATCH_IMAGE } from "../../../constants/universityImages";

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

const asText = (v) => {
  if (v === null || v === undefined) return "";
  if (Array.isArray(v)) return v.map((x) => (typeof x === "object" ? JSON.stringify(x) : String(x))).join(" · ");
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
};

// Recursively flatten the CSV's mixed dict/list/string cells into plain
// readable lines, so no [object Object] ever reaches the screen.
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

// Server record shape: { USA: [[{university_courses_details}, {expenses_details},
// {enrollment_requirements}, {additional_info}]] }
export const readMatchRecord = (rec) => {
  const blocks = rec?.USA?.[0] || [];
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
  return {
    name: courses.university_name || "University",
    location: courses.location || "",
    courses: flatLines(courses.available_courses),
    duration: flatLines(courses.program_duration),
    tuition: flatLines(courses.tuition_fees),
    living: asText(expenses.estimated_living_expenses),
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
  };
};
