const PROFILE_KEY = "abrovia-profile";
export const PROFILE_CHANGED_EVENT = "abrovia-profile-changed";

const USER_KEY = "userData";
export const USER_CHANGED_EVENT = "abrovia-user-changed";

export const getUserData = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || "{}") || {};
  } catch {
    return {};
  }
};

export const saveUserData = (patch) => {
  let next = {};
  try {
    next = { ...getUserData(), ...patch };
    localStorage.setItem(USER_KEY, JSON.stringify(next));
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new Event(USER_CHANGED_EVENT));
  return next;
};

// Reads an image file, downscales it to a max dimension (to keep
// localStorage small) and resolves a JPEG data URL for preview/storage.
export const readProfilePhoto = (file, maxDim = 512, quality = 0.85) =>
  new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("Please choose an image file (JPG or PNG)."));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      reject(new Error("Image must be smaller than 5 MB."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("That file is not a valid image."));
      img.onload = () => {
        try {
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        } catch {
          reject(new Error("Could not process that image."));
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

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
  tests: [],
  pswImportance: "",
  scholarshipPref: "",
  intake: "",
  passport: "",
  // Display-only (not counted in completion): never persisted as pswImportance.
  weather: "",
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
  if (!Array.isArray(profile.tests)) {
    profile.tests = [];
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

// Server shape → form shape. Only overlapping fields are taken from the
// server; local-only extras (budget, intake, passport, extra priorities,
// photo) stay untouched in `base`. Crucially, an empty/missing server value
// NEVER wipes a provided local one — that used to blank freshly typed
// signup data whenever the server row (or sub-row) was still empty.
const pick = (serverVal, baseVal) =>
  String(serverVal ?? "").trim() ? String(serverVal).trim() : baseVal;

export const serverToForm = (serverData, base) => {
  if (!serverData) return base;
  const priorities = String(serverData.goals?.country_priorities || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const hasServerTests = ["test1", "test2", "test3"].some(
    (t) => String(serverData.other?.[t] || "").trim() || String(serverData.other?.[`score${t.slice(4)}`] || "").trim()
  );
  const serverTests = hasServerTests
    ? [["test1", "score1"], ["test2", "score2"], ["test3", "score3"]]
        .map(([t, s]) => ({
          type: serverData.other?.[t] || "",
          score: serverData.other?.[s] || "",
        }))
        .filter((t) => t.type || t.score)
        .map((t, i) => ({ id: Date.now() + i, ...t }))
    : base.tests;
  return {
    ...base,
    fullName: pick(serverData.basic?.fullname, base.fullName),
    email: pick(serverData.basic?.email, base.email),
    phone: pick(serverData.basic?.phonenumber, base.phone),
    address: pick(serverData.basic?.address, base.address),
    educationLevel: pick(serverData.academics?.education_level, base.educationLevel),
    gpa: pick(serverData.academics?.cgpa_or_percent, base.gpa),
    gradYear: pick(serverData.academics?.graduation_year, base.gradYear),
    destination: pick(serverData.goals?.preferred_destination, base.destination),
    degreeToStudy: pick(serverData.goals?.degree, base.degreeToStudy),
    fieldOfStudy: pick(serverData.goals?.field_of_study, base.fieldOfStudy),
    priority1: priorities[0] || base.priority1,
    priority2: priorities[1] || base.priority2,
    priority3: priorities[2] || base.priority3,
    tests: serverTests,
    scholarshipPref: pick(serverData.other?.scholarship_preference, base.scholarshipPref),
    pswImportance: pick(serverData.other?.post_study_work_preference, base.pswImportance),
    budget: pick(serverData.other?.budget, base.budget),
  };
};

// Form shape → server payload shape.
export const formToServerPayload = (p) => {
  const complete = (p.tests || []).filter((t) => t.type?.trim() && t.score?.trim());
  const slot = (i) => complete[i] || { type: "", score: "" };
  return {
    basic: {
      fullname: p.fullName?.trim() || "",
      email: p.email?.trim() || "",
      phonenumber: String(p.phone || "").trim(),
      address: p.address?.trim() || "",
    },
    academics: {
      education_level: p.educationLevel || "",
      cgpa_or_percent: p.gpa?.trim() || "",
      graduation_year: String(p.gradYear || ""),
    },
    goals: {
      preferred_destination: p.destination || "",
      degree: p.degreeToStudy || "",
      field_of_study: p.fieldOfStudy?.trim() || p.field?.trim() || "",
      country_priorities: [p.priority1, p.priority2, p.priority3]
        .map((s) => s?.trim())
        .filter(Boolean)
        .join(", "),
    },
    other: {
      test1: slot(0).type,
      score1: slot(0).score,
      test2: slot(1).type || null,
      score2: slot(1).score || null,
      test3: slot(2).type || null,
      score3: slot(2).score || null,
      scholarship_preference: p.scholarshipPref || null,
      post_study_work_preference: p.pswImportance || null,
      budget: String(p.budget || "").trim() || null,
    },
  };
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
