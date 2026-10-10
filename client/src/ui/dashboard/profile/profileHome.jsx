import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BadgeDollarSign,
  FlaskConical,
  GraduationCap,
  MapPin,
  Plus,
  Trash2,
  Upload,
  UserRound,
  Wallet,
} from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";
import {
  EMPTY_PROFILE,
  computeCompletion,
  formToServerPayload,
  getProfile,
  getUserData,
  readProfilePhoto,
  saveProfile,
  saveUserData,
  serverToForm,
} from "../../../utils/profile";
import {
  createProfile,
  deleteProfile,
  getMyProfile,
  updateProfile,
} from "../../../services/profile/profileApi";
import { ConfirmModal } from "../../../components/componentsLayout";
import { usePrices } from "../../../utils/currency";
import {
  SmallDescription,
  SubTitle,
  Title,
} from "../../../components/componentsLayout";

const EDUCATION_LEVELS = [
  "High School / +2",
  "Diploma",
  "Bachelor's",
  "Master's",
  "Other",
];
const DEGREES_TO_STUDY = [
  "Bachelor's",
  "Master's",
  "MBA",
  "PhD",
  "Diploma",
  "Certificate",
];
const TEST_TYPES = [
  "IELTS",
  "PTE",
  "TOEFL iBT",
  "Duolingo",
  "GRE",
  "GMAT",
  "SAT",
  "ACT",
  "LanguageCERT",
  "JLPT",
  "TOPIK",
];
const SCHOLARSHIP_PREFS = [
  "Must-have",
  "Preferred",
  "Nice-to-have",
  "Not needed",
];
const PASSPORT_STATUS = [
  "I have a passport",
  "Applied, waiting",
  "No passport yet",
];
const PSW_LEVELS = [
  { value: "1", label: "Not important" },
  { value: "2", label: "Nice to have" },
  { value: "3", label: "Important" },
  { value: "4", label: "Very important" },
  { value: "5", label: "Decisive" },
];
const WEATHER = [
  { value: "1", label: "Summer" },
  { value: "2", label: "Winter" },
  { value: "3", label: "Autumn" },
  { value: "4", label: "Spring" },
];

const CURRENT_YEAR = new Date().getFullYear();
const GRAD_YEARS = Array.from({ length: 19 }, (_, i) =>
  String(CURRENT_YEAR - 10 + i),
);
const INTAKES = (() => {
  const list = [];
  for (let y = CURRENT_YEAR; y <= CURRENT_YEAR + 3; y++) {
    list.push(`Fall ${y}`, `Spring ${y + 1}`);
  }
  list.push("Not decided");
  return list;
})();

const inputClass =
  "h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition placeholder:text-mutedtext/60 focus:border-primary focus:ring-4 focus:ring-primary/10";

const Text = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  inputMode,
}) => (
  <div className="w-full">
    <label className="mb-2 block text-xs font-semibold text-text">
      {label}
    </label>
    <input
      type={type}
      inputMode={inputMode}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={inputClass}
    />
  </div>
);

const Select = ({
  label,
  value,
  onChange,
  options,
  placeholder = "Select…",
}) => (
  <div className="w-full">
    <label className="mb-2 block text-xs font-semibold text-text">
      {label}
    </label>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-border bg-background px-4 pr-10 text-sm text-text outline-none transition hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10"
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => {
          const val = typeof opt === "string" ? opt : opt.value;
          const lab = typeof opt === "string" ? opt : opt.label;
          return (
            <option key={val} value={val}>
              {lab}
            </option>
          );
        })}
      </select>
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-mutedtext">
        ▾
      </span>
    </div>
  </div>
);

const SectionCard = ({
  icon: Icon,
  index,
  title,
  subtitle,
  percent,
  children,
}) => (
  <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primarylight text-primary">
          <Icon size={19} />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-mutedtext">
            Section {index}
          </p>
          <SubTitle text={title} />
          <div className="-mt-4">
            <SmallDescription text={subtitle} />
          </div>
        </div>
      </div>
      <span
        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
          percent === 100
            ? "bg-success/10 text-success"
            : "bg-primarylight text-primary"
        }`}
      >
        {percent}%
      </span>
    </div>
    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">{children}</div>
  </section>
);

const CompletionRing = ({ percent }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;
  return (
    <div className="relative h-24 w-24 shrink-0">
      <svg viewBox="0 0 96 96" className="h-24 w-24 -rotate-90">
        <circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          strokeWidth="10"
          className="stroke-border"
        />
        <circle
          cx="48"
          cy="48"
          r={radius}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="stroke-primary transition-all duration-500"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-text">
        {percent}%
      </span>
    </div>
  );
};

const ProfileHome = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(getProfile);
  const [savedTick, setSavedTick] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [serverExists, setServerExists] = useState(false);
  const [serverError, setServerError] = useState("");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [photo, setPhoto] = useState(() => getUserData().photoURL || "");
  const [photoError, setPhotoError] = useState("");
  const fileRef = useRef(null);
  const { rate } = usePrices();

  const handlePhotoFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const dataUrl = await readProfilePhoto(file);
      saveUserData({ photoURL: dataUrl });
      setPhoto(dataUrl);
      setPhotoError("");
    } catch (err) {
      setPhotoError(err.message || "Could not use that image.");
    }
  };

  const removePhoto = () => {
    saveUserData({ photoURL: "" });
    setPhoto("");
    setPhotoError("");
  };

  // Load the server profile on mount — server values win for shared
  // fields, local-only extras (budget, intake, photo) stay untouched.
  useEffect(() => {
    let active = true;
    const load = async () => {
      const { status, data } = await getMyProfile();
      if (!active) return;
      if (status === 200 && data?.data) {
        setProfile((prev) => serverToForm(data.data, prev));
        setServerExists(true);
      } else if (status === 401) {
        navigate("/authentication");
        return;
      } else if (status === 0) {
        setServerError("Server unreachable — showing your on-device draft.");
      }
      setLoading(false);
    };
    load();
    return () => {
      active = false;
    };
  }, [navigate]);

  const completion = useMemo(() => computeCompletion(profile), [profile]);
  const set = (key) => (value) =>
    setProfile((prev) => ({ ...prev, [key]: value }));

  const countries = useMemo(() => {
    const setOf = new Set(UniversityDataStatic.map((u) => u.country));
    setOf.add("Nepal");
    return [...setOf].sort();
  }, []);

  const gradYears = GRAD_YEARS;

  const intakes = INTAKES;

  const updateTest = (id, patch) =>
    setProfile((prev) => ({
      ...prev,
      tests: prev.tests.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }));

  const addTest = () =>
    setProfile((prev) => ({
      ...prev,
      tests: [...prev.tests, { id: Date.now(), type: "", score: "" }],
    }));

  const removeTest = (id) =>
    setProfile((prev) => ({
      ...prev,
      tests:
        prev.tests.length <= 1
          ? prev.tests.map((t) =>
              t.id === id ? { ...t, type: "", score: "" } : t,
            )
          : prev.tests.filter((t) => t.id !== id),
    }));

  const handleSave = async () => {
    const merged = { ...EMPTY_PROFILE, ...profile };
    saveProfile(merged);
    setSaving(true);
    setServerError("");
    const payload = formToServerPayload(merged);
    const { status } = serverExists
      ? await updateProfile(payload)
      : await createProfile(payload);
    setSaving(false);
    if (status === 200 || status === 201) {
      setServerExists(true);
      setSavedTick(true);
      setTimeout(() => setSavedTick(false), 2500);
    } else if (status === 401) {
      navigate("/authentication");
    } else if (status === 0) {
      setServerError("Saved on this device — server sync failed (offline?).");
      setSavedTick(true);
      setTimeout(() => setSavedTick(false), 2500);
    } else {
      setServerError("Saved on this device — server rejected the data. Check required fields.");
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    const { status } = await deleteProfile();
    setDeleting(false);
    setShowDeleteConfirm(false);
    if (status === 200 || status === 404) {
      const fresh = { ...EMPTY_PROFILE };
      saveProfile(fresh);
      setProfile(fresh);
      setServerExists(false);
      setServerError("");
      setSavedTick(true);
      setTimeout(() => setSavedTick(false), 2500);
    } else if (status === 401) {
      navigate("/authentication");
    } else {
      setServerError("Could not delete the server profile. Try again.");
    }
  };

  const budgetNPR =
    profile.budget && Number(profile.budget) > 0
      ? ` ≈ Rs ${Math.round(Number(profile.budget) * rate).toLocaleString("en-IN")} / year`
      : "";

  if (loading) {
    return (
      <div className="mx-auto flex w-full flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Your Study" />
          <span className="text-2xl font-bold text-primary">Profile :)</span>
        </div>
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-44 animate-pulse rounded-2xl border border-border bg-surface"
          />
        ))}
        <p className="text-center text-[12px] text-mutedtext">
          Loading your profile from the server…
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full flex-col gap-5">
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Your Study" />
          <span className="text-2xl font-bold text-primary">Profile :)</span>
        </div>
        <div className="w-full -mt-6">
          <SmallDescription text="Complete every section for sharper matches and a stronger application story. Everything saves to this device." />
        </div>
      </div>

      {/* Completion hero */}
      <section className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <CompletionRing percent={completion.percent} />
        <div className="min-w-0 flex-1">
          <SubTitle text="Profile strength" />
          <div className="-mt-4">
            <SmallDescription
              text={`${completion.filledCount} of ${completion.totalCount} fields complete — universities match you better as this grows.`}
            />
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {completion.sections.map((s) => (
              <div key={s.id} className="rounded-xl bg-background px-3 py-2">
                <p className="truncate text-[11px] font-semibold text-text">
                  {s.label}
                </p>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-border/60">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      s.percent === 100 ? "bg-success" : "bg-primary"
                    }`}
                    style={{ width: `${s.percent}%` }}
                  />
                </div>
                <p className="mt-1 text-[10px] text-mutedtext">
                  {s.done}/{s.total} · {s.percent}%
                </p>
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="h-12 shrink-0 cursor-pointer rounded-[20px] bg-primary px-7 text-[13px] font-semibold text-white shadow-sm transition hover:bg-primarydark sm:self-center"
        >
          {savedTick ? "Saved ✓" : "Save Profile"}
        </button>
      </section>

      {/* Profile photo */}
      <section className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div className="relative shrink-0">
          {photo ? (
            <img
              src={photo}
              alt="Profile photo"
              className="h-20 w-20 rounded-full object-cover ring-2 ring-primary/25"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primarylight text-3xl font-bold text-primary">
              {(profile.fullName || "U").charAt(0).toUpperCase()}
            </div>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoFile}
            className="hidden"
            aria-label="Upload profile photo"
          />
        </div>
        <div className="min-w-0 flex-1">
          <SubTitle text="Profile photo" />
          <div className="-mt-4">
            <SmallDescription text="JPG or PNG up to 5 MB — resized automatically. Shown in the top bar, settings and here." />
          </div>
          {photoError && (
            <p className="mt-1 text-[12px] font-medium text-error">
              {photoError}
            </p>
          )}
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="flex h-11 cursor-pointer items-center gap-1.5 rounded-[20px] bg-primary px-5 text-[13px] font-semibold text-white transition hover:bg-primarydark"
          >
            <Upload size={14} />
            {photo ? "Change photo" : "Upload photo"}
          </button>
          {photo && (
            <button
              type="button"
              onClick={removePhoto}
              className="flex h-11 cursor-pointer items-center gap-1.5 rounded-[20px] border border-border px-5 text-[13px] font-medium text-mutedtext transition hover:border-error hover:text-error"
            >
              <Trash2 size={14} />
              Remove
            </button>
          )}
        </div>
      </section>

      {/* 1. Basic info */}
      <SectionCard
        icon={UserRound}
        index={1}
        title="Basic Info"
        subtitle="Who you are and how universities reach you"
        percent={completion.sections[0].percent}
      >
        <Text
          label="Full name *"
          value={profile.fullName}
          onChange={set("fullName")}
          placeholder="e.g. Aarav Sharma"
        />
        <Text
          label="Email *"
          value={profile.email}
          onChange={set("email")}
          placeholder="you@example.com"
          type="email"
        />
        <Select
          label="Country *"
          value={profile.country}
          onChange={set("country")}
          options={countries}
          placeholder="Select country"
        />
        <Text
          label="Phone number *"
          value={profile.phone}
          onChange={set("phone")}
          placeholder="+977-98XXXXXXXX"
          type="tel"
        />
        <div className="sm:col-span-2">
          <Text
            label="Current address *"
            value={profile.address}
            onChange={set("address")}
            placeholder="Street, City"
          />
        </div>
      </SectionCard>

      {/* 2. Academics */}
      <SectionCard
        icon={GraduationCap}
        index={2}
        title="Academics"
        subtitle="Your current education and results"
        percent={completion.sections[1].percent}
      >
        <Select
          label="Current education level *"
          value={profile.educationLevel}
          onChange={set("educationLevel")}
          options={EDUCATION_LEVELS}
        />
        <Select
          label="Expected / graduation year *"
          value={profile.gradYear}
          onChange={set("gradYear")}
          options={gradYears}
          placeholder="Select year"
        />
        <Text
          label="Degree *"
          value={profile.degree}
          onChange={set("degree")}
          placeholder="e.g. BSc CSIT, +2 Science"
        />
        <Text
          label="Field *"
          value={profile.field}
          onChange={set("field")}
          placeholder="e.g. Computer Science"
        />
        <div className="sm:col-span-2">
          <Text
            label="CGPA / percentage *"
            value={profile.gpa}
            onChange={set("gpa")}
            placeholder="e.g. 3.7 / 4.0 or 85%"
          />
        </div>
      </SectionCard>

      {/* 3. Study goal */}
      <SectionCard
        icon={MapPin}
        index={3}
        title="Study Goal"
        subtitle="Where you want to go and what to study"
        percent={completion.sections[2].percent}
      >
        <Select
          label="Preferred destination *"
          value={profile.destination}
          onChange={set("destination")}
          options={countries}
          placeholder="Select destination"
        />
        <Select
          label="Degree to study *"
          value={profile.degreeToStudy}
          onChange={set("degreeToStudy")}
          options={DEGREES_TO_STUDY}
        />
        <Select
          label="Country priority 1 *"
          value={profile.priority1}
          onChange={set("priority1")}
          options={countries.filter(
            (c) => c !== profile.priority2 && c !== profile.priority3,
          )}
          placeholder="First choice"
        />
        <Select
          label="Country priority 2"
          value={profile.priority2}
          onChange={set("priority2")}
          options={countries.filter(
            (c) => c !== profile.priority1 && c !== profile.priority3,
          )}
          placeholder="Second choice (optional)"
        />
        <Select
          label="Country priority 3"
          value={profile.priority3}
          onChange={set("priority3")}
          options={countries.filter(
            (c) => c !== profile.priority1 && c !== profile.priority2,
          )}
          placeholder="Third choice (optional)"
        />
        <Text
          label="Field of study *"
          value={profile.fieldOfStudy}
          onChange={set("fieldOfStudy")}
          placeholder="e.g. Data Science"
        />
      </SectionCard>

      {/* 4. Others */}
      <SectionCard
        icon={Wallet}
        index={4}
        title="Budget, Tests & More"
        subtitle="Money, scores and what matters most to you"
        percent={completion.sections[3].percent}
      >
        <div className="w-full">
          <Text
            label="Budget (in Dollars)*"
            value={profile.budget}
            onChange={set("budget")}
            placeholder="e.g. 60,00,000"
            type="number"
            inputMode="numeric"
          />
          {budgetNPR && (
            <p className="mt-1 text-[12px] font-medium text-success">
              {budgetNPR}
            </p>
          )}
        </div>
        <Select
          label="Passport status"
          value={profile.passport}
          onChange={set("passport")}
          options={PASSPORT_STATUS}
          placeholder="Select status"
        />
        <Select
          label="Preferred intake *"
          value={profile.intake}
          onChange={set("intake")}
          options={intakes}
          placeholder="Select intake"
        />
        <Select
          label="Scholarship preference *"
          value={profile.scholarshipPref}
          onChange={set("scholarshipPref")}
          options={SCHOLARSHIP_PREFS}
        />
        <Select
          label="Post-study work importance *"
          value={profile.level}
          onChange={set("pswImportance")}
          options={PSW_LEVELS}
        />
        <Select
          label="Favourable Weather *"
          value={profile.level}
          onChange={set("pswImportance")}
          options={WEATHER}
        />
        <div className="sm:col-span-2 rounded-xl bg-background p-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primarylight text-primary">
              <FlaskConical size={16} />
            </span>
            <div>
              <p className="text-[13px] font-semibold text-text">
                Standardised tests *
              </p>
              <p className="text-[12px] text-mutedtext">
                At least one test with a score counts. Add more if you have
                taken several.
              </p>
            </div>
          </div>
          <div className="mt-3 flex flex-col gap-2.5">
            {profile.tests.map((test, i) => (
              <div key={test.id} className="flex items-end gap-2">
                <div className="flex-1">
                  <Select
                    label={i === 0 ? "Test type 1" : `Test type ${i + 1}`}
                    value={test.type}
                    onChange={(value) => updateTest(test.id, { type: value })}
                    options={TEST_TYPES}
                    placeholder="e.g. IELTS"
                  />
                </div>
                <div className="flex-1">
                  <Text
                    label={i === 0 ? "Test score 1" : `Test score ${i + 1}`}
                    value={test.score}
                    onChange={(value) => updateTest(test.id, { score: value })}
                    placeholder="e.g. 7.0"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeTest(test.id)}
                  aria-label={`Remove test ${i + 1}`}
                  title="Remove this test"
                  className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border text-mutedtext transition hover:border-error hover:text-error"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addTest}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-primary/40 text-[13px] font-semibold text-primary transition hover:bg-primarylight"
            >
              <Plus size={15} />
              Add another test (optional)
            </button>
          </div>
        </div>
      </SectionCard>

      <div className="flex flex-col items-center gap-2 pb-4">
        {serverError && (
          <p className="w-full rounded-xl bg-error/10 p-3 text-center text-[12px] font-medium text-error sm:w-72">
            {serverError}
          </p>
        )}
        <div className="flex w-full flex-col gap-2 sm:w-72 sm:flex-row">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="h-12 flex-1 cursor-pointer rounded-[20px] bg-primary text-[13px] font-semibold text-white shadow-sm transition hover:bg-primarydark disabled:opacity-60"
          >
            {saving ? "Saving…" : savedTick ? "Saved ✓" : "Save Profile"}
          </button>
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="flex h-12 cursor-pointer items-center justify-center gap-1.5 rounded-[20px] border border-border px-5 text-[13px] font-medium text-mutedtext transition hover:border-error hover:text-error"
          >
            <Trash2 size={14} />
            Delete
          </button>
        </div>
        {completion.percent < 100 ? (
          <p className="flex items-center gap-1.5 text-[12px] text-mutedtext">
            <BadgeDollarSign size={13} className="text-secondarydark" />
            {completion.totalCount - completion.filledCount} fields left —
            finish them to unlock sharper matches.
          </p>
        ) : (
          <p className="text-[12px] font-semibold text-success">
            Profile complete — nice work! Your matches are fully personalised.
          </p>
        )}
      </div>
      <ConfirmModal
        open={showDeleteConfirm}
        title="Delete profile?"
        description="This removes your profile from the server and this device. This cannot be undone."
        confirmLabel="Delete"
        tone="danger"
        busy={deleting}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />
    </div>
  );
};

export default ProfileHome;
