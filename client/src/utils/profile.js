const PROFILE_KEY = "abrovia-profile";
export const PROFILE_CHANGED_EVENT = "abrovia-profile-changed";

export const EMPTY_PROFILE = {
  // 1. Basic info
  fullName: "",
  email: "",
  country: "",
  address: "",
  phone: "",
  // 2. Academics
  educationLevel: "",
  degree: "",
  field: "",
  gpa: "",
  gradYear: "",
  // 3. Study goal
  destination: "",
  priority1: "",
  priority2: "",
  priority3: "",
  degreeToStudy: "",
  fieldOfStudy: "",
  // 4. Others
  budget: "",
  tests: [{ id: 1, type: "", score: "" }],
  pswImportance: "",
  scholarshipPref: "",
  intake: "",
  passport: "",
};

// Fields that count toward completion (tests = at least one complete row).
const COMPLETION_FIELDS = [
  { key: "fullName", label: "Full name", section: "basic" },
  { key: "email", label: "Email", section: "basic" },
  { key: "country", label: "Country", section: "basic" },
  { key: "address", label: "Current address", section: "basic" },
  { key: "phone", label: "Phone number", section: "basic" },
  { key: "educationLevel", label: "Education level", section: "academics" },
  { key: "degree", label: "Degree", section: "academics" },
  { key: "field", label: "Field", section: "academics" },
  { key: "gpa", label: "CGPA / percentage", section: "academics" },
  { key: "gradYear", label: "Graduation year", section: "academics" },
  { key: "destination", label: "Preferred destination", section: "goal" },
  { key: "priority1", label: "Country priority 1", section: "goal" },
  { key: "degreeToStudy", label: "Degree to study", section: "goal" },
  { key: "fieldOfStudy", label: "Field of study", section: "goal" },
  { key: "budget", label: "Budget", section: "others" },
  { key: "__tests__", label: "Test score", section: "others" },
  { key: "pswImportance", label: "Post-study work importance", section: "others" },
  { key: "scholarshipPref", label: "Scholarship preference", section: "others" },
  { key: "intake", label: "Preferred intake", section: "others" },
];

export const SECTIONS = [
  { id: "basic", label: "Basic Info" },
  { id: "academics", label: "Academics" },
  { id: "goal", label: "Study Goal" },
  { id: "others", label: "Budget, Tests & More" },
];

const isFilled = (value) => String(value ?? "").trim().length > 0;

const testsComplete = (profile) =>
  Array.isArray(profile.tests) &&
  profile.tests.some((t) => isFilled(t?.type) && isFilled(t?.score));

const fieldFilled = (profile, key) => {
  if (key === "__tests__") return testsComplete(profile);
  return isFilled(profile[key]);
};

export const getProfile = () => {
  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}") || {};
  } catch {
    stored = {};
  }
  const profile = { ...EMPTY_PROFILE, ...stored };
  if (!Array.isArray(profile.tests) || profile.tests.length === 0) {
    profile.tests = [{ id: Date.now(), type: "", score: "" }];
  }
  // Seed name/email from the signed-in account when the profile lacks them.
  try {
    const user = JSON.parse(localStorage.getItem("userData") || "{}") || {};
    if (!isFilled(profile.fullName) && isFilled(user.fullName)) {
      profile.fullName = user.fullName;
    }
    if (!isFilled(profile.email) && isFilled(user.email)) {
      profile.email = user.email;
    }
  } catch {
    /* ignore */
  }
  return profile;
};

export const saveProfile = (profile) => {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(PROFILE_CHANGED_EVENT));
  return profile;
};

export const computeCompletion = (profile) => {
  const data = profile || getProfile();
  const fields = COMPLETION_FIELDS.map((f) => ({
    ...f,
    filled: fieldFilled(data, f.key),
  }));
  const filledCount = fields.filter((f) => f.filled).length;
  const percent = Math.round((filledCount / fields.length) * 100);
  const sections = SECTIONS.map((section) => {
    const sectionFields = fields.filter((f) => f.section === section.id);
    const done = sectionFields.filter((f) => f.filled).length;
    return {
      ...section,
      total: sectionFields.length,
      done,
      percent: Math.round((done / sectionFields.length) * 100),
      missing: sectionFields.filter((f) => !f.filled).map((f) => f.label),
    };
  });
  return { percent, filledCount, totalCount: fields.length, sections };
};
