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
export const adaptUniversityRecord = (record) => {
  const id = Number(record?.id) || 0;
  return {
    id: `csv-${id}`,
    source: "csv",
    index: id,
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
