// Global subject taxonomy. Each subject carries keyword fragments matched
// (case-insensitive) against a university's program list. A "^" prefix means
// the program must equal the keyword exactly (used for short codes like AI).

export const SUBJECTS = [
  {
    id: "computer-science",
    name: "Computer Science & IT",
    tagline: "Software, systems and computing degrees worldwide.",
    keywords: [
      "computer science",
      "software",
      "computing",
      "cybersecurity",
      "information technology",
      "embedded systems",
      "^mtech cs",
      "^ms ai",
      "^msc ai",
    ],
  },
  {
    id: "data-ai",
    name: "Data Science & AI",
    tagline: "Data, machine learning, robotics and analytics.",
    keywords: [
      "data",
      "artificial intelligence",
      "machine learning",
      "robotics",
      "^ms ai",
      "^msc ai",
    ],
  },
  {
    id: "business",
    name: "Business & Management",
    tagline: "MBA, management, finance and commerce programs.",
    keywords: [
      "mba",
      "management",
      "business",
      "finance",
      "financial",
      "commerce",
      "accounting",
      "actuarial",
      "supply chain",
    ],
  },
  {
    id: "engineering",
    name: "Engineering",
    tagline: "Mechanical, electrical, civil and specialist engineering.",
    keywords: [
      "engineering",
      "mechanical",
      "electrical",
      "petroleum",
      "aerospace",
      "civil",
      "mtech",
      "meng",
      "materials",
      "nanoelectronics",
      "robotics",
    ],
  },
  {
    id: "medicine",
    name: "Medicine & Public Health",
    tagline: "Medical, biomedical, nursing and health degrees.",
    keywords: [
      "mph",
      "medic",
      "nursing",
      "pharm",
      "dental",
      "surgery",
      "health",
      "epidemiology",
      "veterinary",
    ],
  },
  {
    id: "law",
    name: "Law & Legal Studies",
    tagline: "LLM, bar-track and human-rights law programs.",
    keywords: ["llm", "law", "human rights"],
  },
  {
    id: "arts-design",
    name: "Arts, Design & Media",
    tagline: "Design, film, journalism, architecture and humanities.",
    keywords: [
      "design",
      "film",
      "journalism",
      "media",
      "literature",
      "history",
      "architecture",
      "music",
      "philosophy",
      "linguistics",
      "communication",
      "translation",
      "mfa",
      "mdes",
      "arts",
      "classics",
      "archaeology",
    ],
  },
  {
    id: "economics",
    name: "Economics & Finance",
    tagline: "Economics, finance, accounting and actuarial science.",
    keywords: ["economics", "finance", "financial", "accounting", "actuarial"],
  },
  {
    id: "social-sciences",
    name: "Social Sciences & Policy",
    tagline: "International relations, policy, development and education.",
    keywords: [
      "international relations",
      "foreign service",
      "public policy",
      "development",
      "peace",
      "political",
      "anthropology",
      "education",
      "psychology",
      "social",
    ],
  },
  {
    id: "natural-sciences",
    name: "Natural Sciences",
    tagline: "Physics, environmental, marine, energy and quantum science.",
    keywords: [
      "physics",
      "marine",
      "environmental",
      "ocean",
      "meteorology",
      "quantum",
      "energy",
      "bioscience",
      "mathematics",
      "chemistry",
      "biology",
    ],
  },
];

// Fallback subject when none of a university's programs hit a keyword,
// resolved through its coarse study domain.
const DOMAIN_FALLBACK = {
  "Computer Science": "computer-science",
  Business: "business",
  Engineering: "engineering",
  Medicine: "medicine",
  Law: "law",
  Arts: "arts-design",
};

const programMatches = (program, keyword) => {
  const normalized = program.toLowerCase().trim();
  if (keyword.startsWith("^")) return normalized === keyword.slice(1);
  return normalized.includes(keyword);
};

export const getUniversitySubjectIds = (university) => {
  const programs = university?.programs || [];
  const matched = SUBJECTS.filter((subject) =>
    programs.some((program) =>
      subject.keywords.some((keyword) => programMatches(program, keyword))
    )
  ).map((subject) => subject.id);

  if (matched.length > 0) return matched;

  const fallback = (university?.domains || [])
    .map((domain) => DOMAIN_FALLBACK[domain])
    .find(Boolean);
  return fallback ? [fallback] : [];
};

// [{ subject, universities }] sorted best-first by rating then match score.
// Only subjects with at least one university are returned.
export const buildSubjectMap = (universities) => {
  const buckets = new Map(SUBJECTS.map((subject) => [subject.id, []]));

  universities.forEach((university) => {
    getUniversitySubjectIds(university).forEach((id) => {
      buckets.get(id)?.push(university);
    });
  });

  return SUBJECTS.map((subject) => ({
    subject,
    universities: (buckets.get(subject.id) || []).sort(
      (a, b) => (b.rating ?? 0) - (a.rating ?? 0) || (b.matchScore ?? 0) - (a.matchScore ?? 0)
    ),
  })).filter((entry) => entry.universities.length > 0);
};
