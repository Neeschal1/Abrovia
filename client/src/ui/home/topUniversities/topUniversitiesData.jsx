import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";

export const getTopUniversities = (count = 8) =>
  [...UniversityDataStatic]
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.matchScore ?? 0) - (a.matchScore ?? 0))
    .slice(0, count);
