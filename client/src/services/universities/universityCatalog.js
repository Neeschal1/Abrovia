import api from "../../constants/api";
import { API } from "../../constants/apiEndpoints";

// Server CSV ids look like "csv-12" (stable id column in the dataset).
export const isCsvId = (id) => /^csv-\d+$/.test(String(id || ""));
export const csvIdOf = (id) => Number(String(id || "").replace("csv-", ""));

const wrap = async (fn) => {
  try {
    const res = await fn();
    return { status: res.status, data: res.data };
  } catch (err) {
    return { status: err.response?.status || 0, data: null };
  }
};

const numOrNull = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

// Flat server record -> the card-shaped object the Explore UI expects.
// Also accepts the legacy nested { USA: [[...]] } rows so a stale backend
// still renders instead of breaking.
export const adaptUniversityRecord = (record, position = 0) => {
  if (record?.USA) {
    const blocks = record.USA?.[0] || [];
    const sections = {};
    blocks.forEach((b) => {
      if (b && typeof b === "object") {
        Object.entries(b).forEach(([k, v]) => {
          if (v && typeof v === "object") sections[k] = v;
        });
      }
    });
    const courses = sections.university_courses_details || {};
    const courseList = Array.isArray(courses.available_courses) ? courses.available_courses : [];
    return {
      id: `csv-${position}`,
      source: "csv",
      index: position,
      record,
      name: courses.university_name || "University",
      location: courses.location || "",
      city: "",
      country: "United States",
      countryFlag: "🇺🇸",
      image: "",
      tagline: courseList.length > 0 ? `${courseList.length} programs` : "Study in the USA",
      description: "",
      programs: courseList.map(String),
      domains: [],
      tuitionUSD: null,
      tuitionFees: "",
      livingUSD: null,
      livingExpenses: String(sections.expenses_details?.estimated_living_expenses || ""),
      teachingLanguages: ["English"],
      rating: null,
      matchScore: null,
      website: sections.additional_info?.redirect_link || "",
      applyLink: sections.additional_info?.redirect_link || "",
    };
  }
  const id = Number(record?.id);
  const key = Number.isFinite(id) && id > 0 ? id : position;
  return {
    id: `csv-${key}`,
    source: "csv",
    index: key,
    record,
    name: record?.name || "University",
    location: record?.location || "",
    city: record?.city || "",
    country: record?.country || "",
    countryFlag: record?.countryFlag || "",
    image: record?.image || "",
    tagline: record?.tagline || "",
    description: record?.description || "",
    programs: Array.isArray(record?.programs) ? record.programs : [],
    domains: Array.isArray(record?.domains) ? record.domains : [],
    tuitionUSD: numOrNull(record?.tuitionUSD),
    tuitionFees: record?.tuitionFees || "",
    livingUSD: numOrNull(record?.livingUSD),
    livingExpenses: record?.livingExpenses || "",
    teachingLanguages: Array.isArray(record?.teachingLanguages) && record.teachingLanguages.length > 0
      ? record.teachingLanguages
      : ["English"],
    rating: numOrNull(record?.rating),
    matchScore: numOrNull(record?.matchScore),
    website: record?.website || "",
    applyLink: record?.applyLink || "",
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
  catalogCache = rows.map(adaptUniversityRecord);
  return catalogCache;
};

export const fetchUniversityById = async (id) => {
  const { status, data } = await wrap(() =>
    api.get(API.UNI.ONE(id), { timeout: 60000 })
  );
  if (status !== 200 || !data?.data) return null;
  return adaptUniversityRecord(data.data);
};

export const primeCatalog = (items) => {
  catalogCache = items;
};
