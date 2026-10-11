import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Logout from "../../../services/auth/logout";
import {
  BadgeDollarSign,
  Bell,
  Camera,
  Compass,
  LogOut,
  ShieldAlert,
  Trash2,
  UserRound,
  Wallet,
} from "lucide-react";
import { computeCompletion, readProfilePhoto, saveUserData } from "../../../utils/profile";
import { usePreferences } from "../../../utils/preferences";
import { usePrices } from "../../../utils/currency";
import {
  BorderedButton,
  ConfirmModal,
  NormalTags,
  SmallDescription,
  SubTitle,
  Title,
} from "../../../components/componentsLayout";

const SAVED_KEY = "savedUniversities";
const APPLIED_KEY = "appliedUniversities";
const NOTES_KEY = "abrovia_notes";
const USER_KEY = "userData";

const Section = ({ icon: Icon, title, subtitle, children, aside }) => (
  <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primarylight text-primary">
          <Icon size={19} />
        </span>
        <div>
          <SubTitle text={title} />
          <div className="-mt-4">
            <SmallDescription text={subtitle} />
          </div>
        </div>
      </div>
      {aside}
    </div>
    <div className="mt-4">{children}</div>
  </section>
);

const Segmented = ({ options, value, onChange }) => (
  <div className="flex w-full gap-1.5 rounded-2xl border border-border bg-background p-1.5 sm:w-fit">
    {options.map((opt) => (
      <button
        key={opt.value}
        type="button"
        onClick={() => onChange(opt.value)}
        className={`flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 text-[13px] font-semibold transition-all duration-200 sm:flex-none ${
          value === opt.value
            ? "bg-primary text-white shadow-sm"
            : "text-mutedtext hover:bg-primarylight hover:text-primary"
        }`}
      >
        {opt.icon}
        {opt.label}
      </button>
    ))}
  </div>
);

const Toggle = ({ checked, onChange, label, hint }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl bg-background px-4 py-3 text-left transition hover:border-primary/30"
  >
    <span>
      <span className="block text-[13px] font-semibold text-text">{label}</span>
      <span className="mt-0.5 block text-[12px] leading-5 text-mutedtext">{hint}</span>
    </span>
    <span
      className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${
        checked ? "justify-end bg-primary" : "justify-start bg-border"
      }`}
    >
      <span className="h-5 w-5 rounded-full bg-white shadow-sm" />
    </span>
  </button>
);

const SettingsHome = () => {
  const navigate = useNavigate();
  const { prefs, updatePrefs, resetPrefs } = usePreferences();
  const { rate, live } = usePrices();

  const storedUser = (() => {
    try {
      return JSON.parse(localStorage.getItem(USER_KEY) || "{}");
    } catch {
      return {};
    }
  })();
  const profileStrength = computeCompletion();
  const [displayName, setDisplayName] = useState(storedUser.fullName || "");
  const [nameSaved, setNameSaved] = useState(false);
  const [photo, setPhoto] = useState(storedUser.photoURL || "");
  const [photoError, setPhotoError] = useState("");
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const fileRef = useRef(null);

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

  const saveDisplayName = () => {
    const name = displayName.trim();
    if (!name) return;
    saveUserData({ fullName: name });
    setNameSaved(true);
    setTimeout(() => setNameSaved(false), 2500);
  };

  const clearKeys = (keys, eventNames = []) => {
    keys.forEach((key) => {
      try {
        localStorage.removeItem(key);
      } catch {
        /* ignore */
      }
    });
    eventNames.forEach((name) => window.dispatchEvent(new Event(name)));
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    await Logout();
    setSigningOut(false);
    setShowSignOutConfirm(false);
    navigate("/authentication");
  };

  const handleDeleteEverything = async () => {
    const confirmed = window.confirm(
      "Delete your profile, saved universities, notes, applied marks and preferences from this device?"
    );
    if (!confirmed) return;
    clearKeys([SAVED_KEY, APPLIED_KEY, NOTES_KEY], [
      "saved-universities-changed",
      "applied-universities-changed",
    ]);
    resetPrefs();
    await Logout();
    navigate("/authentication");
  };

  return (
    <section className="mx-auto flex w-full flex-col gap-5">
      <div className="flex flex-col items-start gap-2">
        
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Tune Your" />
          <span className="text-2xl font-bold text-primary">Experience :)</span>
        </div>
        <div className="w-full lg:w-[80%] -mt-6">
          <SmallDescription text="Profile, appearance, pricing, explore defaults, notifications and your data — everything saves automatically." />
        </div>
      </div>
      <Section
        icon={UserRound}
        title="Profile & Account"
        subtitle="How Abrovia greets you across the dashboard"
        aside={<NormalTags tagText={storedUser.photoURL ? "Google account" : "Guest"} />}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative shrink-0">
            {photo ? (
              <img
                src={photo}
                alt={storedUser.fullName || "Profile"}
                referrerPolicy="no-referrer"
                className="h-16 w-16 rounded-full object-cover ring-2 ring-primary/25"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primarylight text-2xl font-bold text-primary">
                {(storedUser.fullName || "U").charAt(0).toUpperCase()}
              </div>
            )}
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              aria-label="Change profile photo"
              title="Change profile photo"
              className="absolute -bottom-1 -right-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-primary text-white shadow-md transition hover:bg-primarydark"
            >
              <Camera size={13} />
            </button>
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
            <p className="truncate text-[15px] font-semibold text-text">
              {storedUser.fullName || "Abrovia Student"}
            </p>
            <p className="truncate text-[13px] text-mutedtext">
              {storedUser.email || "No email linked on this device"}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="cursor-pointer text-[12px] font-semibold text-primary transition hover:text-primarydark"
              >
                {photo ? "Change photo" : "Upload photo"}
              </button>
              {photo && (
                <button
                  type="button"
                  onClick={removePhoto}
                  className="cursor-pointer text-[12px] font-semibold text-mutedtext transition hover:text-error"
                >
                  Remove
                </button>
              )}
            </div>
            {photoError && (
              <p className="mt-1 text-[12px] font-medium text-error">{photoError}</p>
            )}
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3">
          <div className="w-full">
            <label className="mb-2 block text-xs font-semibold text-text">
              Display name
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition placeholder:text-mutedtext/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
              <button
                type="button"
                onClick={saveDisplayName}
                className="h-12 shrink-0 cursor-pointer rounded-xl bg-primary px-6 text-[13px] font-semibold text-white transition hover:bg-primarydark sm:w-auto"
              >
                Save
              </button>
            </div>
            {nameSaved && (
              <p className="mt-1.5 text-[12px] font-medium text-success">
                Display name updated across the dashboard.
              </p>
            )}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <BorderedButton btnText="View Full Profile" navPath="/dashboard/profile" />
          <button
            type="button"
            onClick={() => setShowSignOutConfirm(true)}
            className="flex h-11 cursor-pointer items-center gap-2 rounded-[20px] border border-border px-6 text-[14px] font-medium text-mutedtext transition-all duration-200 hover:border-error hover:text-error"
          >
            <LogOut size={15} />
            Sign Out
          </button>
        </div>
        <ConfirmModal
          open={showSignOutConfirm}
          title="Sign out?"
          description="You'll be signed out on this device and redirected to the sign-in page."
          confirmLabel="Sign Out"
          tone="danger"
          busy={signingOut}
          onConfirm={handleSignOut}
          onCancel={() => setShowSignOutConfirm(false)}
        />
        <div className="mt-3 rounded-xl bg-background p-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[13px] font-semibold text-text">
              Profile strength — {profileStrength.percent}%
            </p>
            <button
              type="button"
              onClick={() => navigate("/dashboard/profile")}
              className="shrink-0 cursor-pointer text-[12px] font-semibold text-primary transition hover:text-primarydark"
            >
              {profileStrength.percent === 100 ? "View profile" : "Complete profile"}
            </button>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-border/60">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                profileStrength.percent === 100 ? "bg-success" : "bg-primary"
              }`}
              style={{ width: `${profileStrength.percent}%` }}
            />
          </div>
          <p className="mt-1.5 text-[12px] text-mutedtext">
            {profileStrength.filledCount} of {profileStrength.totalCount} fields
            complete — the same score shown on your home stat card.
          </p>
        </div>
      </Section>

      {/* ---------- Appearance ---------- */}
      {/* <Section
        icon={theme === "dark" ? Moon : Sun}
        title="Appearance"
        subtitle="Light or dark — applied instantly across the whole website"
        aside={<NormalTags tagText={theme === "dark" ? "Dark on" : "Light on"} />}
      >
        <Segmented
          value={theme}
          onChange={(value) => setTheme(value)}
          options={[
            { value: "light", label: "Light", icon: <Sun size={15} /> },
            { value: "dark", label: "Dark", icon: <Moon size={15} /> },
          ]}
        />
        <div className="mt-3 flex gap-2">
          <span className="h-10 flex-1 rounded-xl border border-border bg-background" />
          <span className="h-10 flex-1 rounded-xl bg-surface ring-1 ring-border" />
          <span className="h-10 flex-1 rounded-xl bg-primary" />
          <span className="h-10 flex-1 rounded-xl bg-secondary" />
        </div>
      </Section> */}
      <Section
        icon={Wallet}
        title="Currency & Pricing"
        subtitle="Choose how every tuition, living cost and fee is shown"
        aside={
          <NormalTags
            tagText={`1 USD ≈ Rs ${rate.toLocaleString("en-IN")}${live ? " · live" : ""}`}
          />
        }
      >
        <Segmented
          value={prefs.currencyMode}
          onChange={(value) => updatePrefs({ currencyMode: value })}
          options={[
            { value: "both", label: "$ + Rs", icon: <BadgeDollarSign size={15} /> },
            { value: "usd", label: "USD only", icon: null },
            { value: "npr", label: "NPR only", icon: null },
          ]}
        />
        <p className="mt-3 rounded-xl bg-background p-3 text-[12px] leading-6 text-mutedtext">
          Applies to university cards, detail pages, saved, subjects, applications and
          scholarships. Rupee conversions use the {live ? "live" : "estimated"} exchange
          rate and refresh automatically.
        </p>
      </Section>
      <Section
        icon={Compass}
        title="Explore Defaults"
        subtitle="Your starting point every time you open Universities"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="w-full">
            <label className="mb-2 block text-xs font-semibold text-text">
              Default sort
            </label>
            <div className="relative">
              <select
                value={prefs.exploreSort}
                onChange={(e) => updatePrefs({ exploreSort: e.target.value })}
                className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-border bg-background px-4 pr-10 text-sm text-text outline-none transition hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10"
              >
                <option value="match">Top match</option>
                <option value="rating">Highest rated</option>
                <option value="tuitionAsc">Tuition: low to high</option>
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-mutedtext">
                ▾
              </span>
            </div>
          </div>
          <div className="w-full">
            <label className="mb-2 block text-xs font-semibold text-text">
              Universities per page
            </label>
            <div className="relative">
              <select
                value={prefs.explorePerPage}
                onChange={(e) => updatePrefs({ explorePerPage: Number(e.target.value) })}
                className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-border bg-background px-4 pr-10 text-sm text-text outline-none transition hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10"
              >
                <option value={20}>20 per page</option>
                <option value={50}>50 per page</option>
                <option value={100}>100 per page</option>
              </select>
              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-mutedtext">
                ▾
              </span>
            </div>
          </div>
        </div>
      </Section>
      <Section
        icon={Bell}
        title="Notifications"
        subtitle="Control reminders and the alerts shown on your home"
        aside={
          <NormalTags
            tagText={
              prefs.deadlineReminders || prefs.scholarshipAlerts ? "Alerts on" : "All off"
            }
          />
        }
      >
        <div className="flex flex-col gap-2.5">
          <Toggle
            checked={prefs.deadlineReminders}
            onChange={(value) => updatePrefs({ deadlineReminders: value })}
            label="Deadline reminders"
            hint="Shows the Upcoming Deadlines section on your home and the alert dot in the top bar."
          />
          <Toggle
            checked={prefs.scholarshipAlerts}
            onChange={(value) => updatePrefs({ scholarshipAlerts: value })}
            label="Scholarship alerts"
            hint="Shows the Scholarships Worth Chasing section on your home and the alert dot in the top bar."
          />
        </div>
      </Section>
      <Section
        icon={ShieldAlert}
        title="Data & Privacy"
        subtitle="Everything lives on this device — clear it any time"
      >
        <div className="flex flex-col gap-2.5">
          {[
            {
              label: "Saved universities",
              hint: "Universities you hearted in Explore and Subjects.",
              action: () => clearKeys([SAVED_KEY], ["saved-universities-changed"]),
              btn: "Clear saved",
            },
            {
              label: "Applied marks",
              hint: "Universities you marked as applied in Applications.",
              action: () => clearKeys([APPLIED_KEY], ["applied-universities-changed"]),
              btn: "Clear applied",
            },
            {
              label: "Notes",
              hint: "Research notes created in the Saved section.",
              action: () => clearKeys([NOTES_KEY]),
              btn: "Clear notes",
            },
            {
              label: "Preferences",
              hint: "Reset theme, pricing, explore and notification choices.",
              action: () => resetPrefs(),
              btn: "Reset",
            },
          ].map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-2 rounded-xl bg-background px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-[13px] font-semibold text-text">{row.label}</p>
                <p className="text-[12px] text-mutedtext">{row.hint}</p>
              </div>
              <button
                type="button"
                onClick={row.action}
                className="flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-border px-4 text-[12px] font-semibold text-mutedtext transition hover:border-error hover:text-error"
              >
                <Trash2 size={14} />
                {row.btn}
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={handleDeleteEverything}
          className="mt-3 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-error px-4 text-[13px] font-semibold text-white transition hover:opacity-90"
        >
          <ShieldAlert size={15} />
          Delete everything on this device
        </button>
      </Section>
    </section>
  );
};

export default SettingsHome;
