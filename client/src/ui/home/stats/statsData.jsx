import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";

export const buildLandingStats = () => {
  const universities = UniversityDataStatic.length;
  const destinations = new Set(UniversityDataStatic.map((u) => u.country)).size;
  const programs = new Set(UniversityDataStatic.flatMap((u) => u.programs || [])).size;

  return [
    { value: `${universities}+`, label: "Universities to explore" },
    { value: `${programs}+`, label: "Programs & courses" },
    { value: `${destinations}+`, label: "Study destinations" },
    { value: "4.9", label: "Student experience rating", star: true },
  ];
};
