import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";
import { matchImageFor } from "../../constants/universityImages";

const wrap = async (fn) => {
  try {
    const res = await fn();
    return { status: res.status, data: res.data };
  } catch (err) {
    return { status: err.response?.status || 0, data: null };
  }
};

// Server CSV ids look like "csv-3" (position in the dataset).
export const isCsvId = (id) => /^csv-\d+$/.test(String(id || ""));
export const csvIndexOf = (id) => Number(String(id || "").replace("csv-", ""));

const AMOUNT_RE = /\$?\s*(\d[\d,]*\.?\d*)/g;
const parseAmounts = (text) => {
  const out = [];
  String(text || "").replace(AMOUNT_RE, (_, n) => {
    const v = Number(String(n).replace(/,/g, ""));
    if (Number.isFinite(v)) out.push(v);
    return "";
  });
  return out;
};

// Coarse study domains derived from course titles (the CSV has no domain
// taxonomy like the old static array did).
const DOMAIN_KEYWORDS = [
  "Computer Science",
  "Engineering",
  "Business",
  "Data Science",
  "Finance",
  "Management",
  "Nursing",
  "Medicine",
  "Law",
  "Design",
  "Hospitality",
  "Aviation",
  "Mathematics",
  "Biology",
  "Chemistry",
  "Physics",
];

const deriveDomains = (courses) => {
  const hay = courses.join(" ").toLowerCase();
  return DOMAIN_KEYWORDS.filter((d) => hay.includes(d.toLowerCase()));
};

const parseCity = (location) => {
  const parts = String(location || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length >= 2 ? parts[parts.length - 2] : "";
};

// Server nested record -> the card-shaped object the Explore UI expects.
export const adaptUniversityRecord = (record, index) => {
  const blocks = record?.USA?.[0] || [];
  const sections = {};
  blocks.forEach((b) => {
    if (b && typeof b === "object") {
      Object.entries(b).forEach(([k, v]) => {
        if (v && typeof v === "object") sections[k] = v;
      });
    }
  });
  const courses = sections.university_courses_details || {};
  const allCourses = Array.isArray(courses.available_courses)
    ? courses.available_courses.map(String)
    : [];
  const tuitionText = [courses.tuition_fees, courses.cost_of_attendance]
    .map((v) => (Array.isArray(v) ? v.join(" · ") : String(v || "")))
    .filter(Boolean)
    .join(" · ");
  const tuitionUSD =
    parseAmounts(JSON.stringify(courses.tuition_fees || "")).filter((v) => v >= 1000)[0] ||
    null;
  const livingText = String(
    sections.expenses_details?.estimated_living_expenses || ""
  );
  const livingUSD =
    parseAmounts(livingText).filter((v) => v >= 1000)[0] || null;
  return {
    id: `csv-${index}`,
    source: "csv",
    index,
    name: courses.university_name || "University",
    location: courses.location || "",
    city: parseCity(courses.location),
    country: "United States",
    countryFlag: "🇺🇸",
    image: matchImageFor(index),
    tagline: allCourses.length > 0 ? `${allCourses.length} programs` : "Study in the USA",
    programs: allCourses,
    domains: deriveDomains(allCourses),
    tuitionUSD,
    tuitionFees: tuitionText,
    livingUSD,
    livingExpenses: livingText,
    teachingLanguages: ["English"],
    rating: null,
    matchScore: null,
    website: sections.additional_info?.redirect_link || "",
  };
};

let catalogCache = null;

export const fetchUniversities = async () => {
  if (catalogCache) return catalogCache;
  const { status, data } = await wrap(() =>
    api.get(API.UNI.ALL, { timeout: 60000 })
  );
  if (status !== 200) return [];
  const rows = data?.data || [];
  catalogCache = rows.map((record, i) => adaptUniversityRecord(record, i));
  return catalogCache;
};

export const fetchUniversityByIndex = async (index) => {
  const { status, data } = await wrap(() =>
    api.get(API.UNI.ONE(index), { timeout: 60000 })
  );
  if (status !== 200 || !data?.data) return null;
  return adaptUniversityRecord(data.data, data.index ?? index);
};

export const primeCatalog = (items) => {
  catalogCache = items;
};
