// Shared helpers for the Matches section: server CSV records carry
// placeholder example.com images, so cards and details use this verified
// high-quality pool (by university index) with an onError safety net.

const IMG = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const MATCH_IMAGES = [
  IMG("photo-1562774053-701939374585"),
  IMG("photo-1541339907198-e08756dedf3f"),
  IMG("photo-1498243691581-b145c3f54a5a"),
  IMG("photo-1523240795612-9a054b0db644"),
  IMG("photo-1481627834876-b7833e8f5570"),
  IMG("photo-1497633762265-9d179a990aa6"),
  IMG("photo-1577896851231-70ef18881754"),
  IMG("photo-1449824913935-59a10b8d2000"),
];

export const FALLBACK_MATCH_IMAGE = MATCH_IMAGES[0];

export const matchImageFor = (index) =>
  MATCH_IMAGES[(Number(index) || 0) % MATCH_IMAGES.length];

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

const asList = (v) => {
  if (Array.isArray(v)) {
    const flat = Array.isArray(v[0]) ? v[0] : v;
    return flat.map((x) => (typeof x === "object" ? JSON.stringify(x) : String(x))).filter(Boolean);
  }
  return v ? [String(v)] : [];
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
    courses: asList(courses.available_courses),
    duration: asList(courses.program_duration),
    tuition: asList(courses.tuition_fees),
    living: asText(expenses.estimated_living_expenses),
    admission: asList(enroll.admission_requirements),
    gpa: enroll.academic_or_gpa_requirements || null,
    language: enroll.language_requirements || null,
    tests: asList(enroll.required_tests),
    documents: asList(enroll.application_requirements_and_documents),
    deadlines: asList(enroll.application_deadlines_and_intakes),
    fees: asList(enroll.application_fees),
    scholarships: asList(info.scholarships_and_aids),
    opportunities: asList(info.opportunities),
    housing: asList(info.housing_and_accomodation),
    link: info.redirect_link || "",
  };
};
