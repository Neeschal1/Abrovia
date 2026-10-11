import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Heart,
  MapPin,
  Search,
} from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";
import { fetchUniversities } from "../../../services/universities/universityCatalog";
import {
  BorderedButton,
  Description,
  NormalTags,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";
import { usePrices } from "../../../utils/currency";
import {
  getSavedUniversityIds,
  toggleSaveUniversity,
} from "../../../utils/savedUniversities";
import {
  getAppliedUniversityIds,
  toggleAppliedUniversity,
} from "../../../utils/appliedUniversities";

const PAGE_SIZE = 20;

const getPortalLink = (university) => university.applyLink || university.website;

const hostnameOf = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};

const ApplicationRow = ({ university, saved, applied, price, priceText, onToggleSave, onToggleApplied, onOpen }) => {
  const portal = getPortalLink(university);
  const nextDeadline = university.deadlines?.[0];

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 transition-all duration-200 hover:border-primary/30 hover:shadow-md sm:flex-row sm:items-center">
      {/* Thumb */}
      <div
        onClick={onOpen}
        className="group relative h-36 w-full shrink-0 cursor-pointer overflow-hidden rounded-xl sm:h-24 sm:w-40"
      >
        <img
          src={university.image}
          alt={university.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-primary backdrop-blur-sm">
          {university.countryFlag} {university.country}
        </span>
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div
          onClick={onOpen}
          className="cursor-pointer"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {university.matchScore !== null && university.matchScore !== undefined && (
              <span className="flex items-center gap-1 text-[10px] font-semibold text-success">
                <BadgeCheck size={11} />
                {university.matchScore}% Match
              </span>
            )}
            {applied && (
              <span className="flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-semibold text-success">
                <CircleCheck size={11} />
                Applied
              </span>
            )}
          </div>
          <h3 className="mt-0.5 truncate text-[15px] font-bold text-text hover:text-primary">
            {university.name}
          </h3>
          <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-mutedtext">
            <MapPin size={12} className="shrink-0" />
            {university.city || university.location} · {university.country}
          </p>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-mutedtext">
          {nextDeadline && (
            <span className="flex items-center gap-1">
              <CalendarDays size={12} className="text-primary" />
              {nextDeadline.intake}: <strong className="text-text">{nextDeadline.date}</strong>
            </span>
          )}
          <span className="font-medium text-text">
            {university.tuitionUSD
              ? price(university.tuitionUSD)
              : priceText(university.tuitionFees)}
            /yr
          </span>
        </div>
        <p className="mt-1 truncate text-[11px] text-mutedtext">
          Portal: <span className="font-medium text-primary">{hostnameOf(portal)}</span>
        </p>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-stretch">
        {!applied && (
          <a
            href={portal}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-4 text-[12px] font-semibold text-white transition hover:bg-primarydark sm:flex-none sm:px-5"
          >
            Apply Now
            <ArrowUpRight size={14} />
          </a>
        )}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onToggleApplied(university.id)}
            title={applied ? "Remove applied mark" : "Mark as applied"}
            className={`flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-[12px] font-semibold transition sm:flex-none ${
              applied
                ? "border-success bg-success text-white hover:opacity-90"
                : "border-border text-mutedtext hover:border-success hover:text-success"
            }`}
          >
            <CheckCircle2 size={14} />
            {applied ? "Applied" : "Mark Applied"}
          </button>
          <button
            type="button"
            aria-label={saved ? "Remove from saved" : "Save university"}
            onClick={() => onToggleSave(university.id)}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition ${
              saved
                ? "border-error bg-error text-white"
                : "border-border text-mutedtext hover:border-error hover:text-error"
            }`}
          >
            <Heart size={15} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </article>
  );
};

const ApplicationsHome = () => {
  const navigate = useNavigate();
  const { price, priceText } = usePrices();
  const [tab, setTab] = useState("saved");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const setQueryPage = (v) => {
    setQuery(v);
    setPage(1);
  };
  const setTabPage = (v) => {
    setTab(v);
    setPage(1);
  };
  const [savedIds, setSavedIds] = useState(getSavedUniversityIds());
  const [appliedIds, setAppliedIds] = useState(getAppliedUniversityIds());
  // Server catalog first; static array only fills legacy numeric saves and
  // de-dupes by name so catalog universities don't appear twice.
  const [pool, setPool] = useState([]);
  const [poolReady, setPoolReady] = useState(false);

  useEffect(() => {
    const syncSaved = () => setSavedIds(getSavedUniversityIds());
    const syncApplied = () => setAppliedIds(getAppliedUniversityIds());
    window.addEventListener("saved-universities-changed", syncSaved);
    window.addEventListener("applied-universities-changed", syncApplied);
    window.addEventListener("storage", syncSaved);
    window.addEventListener("storage", syncApplied);
    let active = true;
    fetchUniversities().then((rows) => {
      if (!active) return;
      const names = new Set(rows.map((u) => String(u.name || "").toLowerCase()));
      setPool([
        ...rows,
        ...UniversityDataStatic.filter((u) => !names.has(String(u.name || "").toLowerCase())),
      ]);
      setPoolReady(true);
    });
    return () => {
      active = false;
      window.removeEventListener("saved-universities-changed", syncSaved);
      window.removeEventListener("applied-universities-changed", syncApplied);
      window.removeEventListener("storage", syncSaved);
      window.removeEventListener("storage", syncApplied);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pool.filter((u) => {
      if (tab === "saved" && !savedIds.includes(String(u.id))) return false;
      if (tab === "applied" && !appliedIds.includes(String(u.id))) return false;
      if (
        q &&
        ![u.name, u.location, u.city, u.country, ...(u.programs || [])]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
        return false;
      return true;
    });
  }, [pool, query, tab, savedIds, appliedIds]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <section className="w-full">
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Apply to Your" />
          <span className="text-2xl font-bold text-primary">Dream School :)</span>
        </div>
        <div className="w-full lg:w-full -mt-6">
          <SmallDescription text="Every university below carries its official application portal link. Hit Apply Now to open the portal, then mark it Applied to track your progress." />
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full gap-2 rounded-2xl border border-border bg-surface p-1.5 sm:w-fit">
          {[
            { key: "saved", label: `Saved (${savedIds.length})` },
            { key: "applied", label: `Applied (${appliedIds.length})` },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTabPage(t.key)}
              className={`flex h-11 flex-1 cursor-pointer items-center justify-center rounded-xl px-5 text-[13px] font-semibold transition-all duration-200 sm:flex-none ${
                tab === t.key
                  ? "bg-primary text-white shadow-sm"
                  : "text-mutedtext hover:bg-primarylight hover:text-primary"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <NormalTags tagText={`${filtered.length} universities`} />
        </div>
      </div>

      {/* Search */}
      <label className="mt-4 flex h-12 w-full items-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm text-text outline-none transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 sm:max-w-md">
        <Search size={17} className="shrink-0 text-mutedtext" />
        <input
          value={query}
          onChange={(e) => setQueryPage(e.target.value)}
          placeholder="Search university, city or program…"
          className="w-full bg-transparent outline-none placeholder:text-mutedtext/60"
        />
      </label>

      {!poolReady ? (
        <div className="mt-5 flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-28 animate-pulse rounded-2xl border border-border bg-surface"
            />
          ))}
        </div>
      ) : pageItems.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <SubTitle text={`No ${tab} universities yet`} />
          <SmallDescription
            text={
              tab === "saved"
                ? "Tap the heart on any university card to save it here."
                : "Hit Mark Applied on any row to track it here."
            }
          />
          <div className="mt-4 flex justify-center">
            <BorderedButton btnText="Browse Universities" navPath="/dashboard/universities" />
          </div>
        </div>
      ) : (
        <div className="mt-5 flex flex-col gap-3">
          {pageItems.map((university) => (
            <ApplicationRow
              key={university.id}
              university={university}
              saved={savedIds.includes(String(university.id))}
              applied={appliedIds.includes(String(university.id))}
              price={price}
              priceText={priceText}
              onToggleSave={(id) => setSavedIds(toggleSaveUniversity(id))}
              onToggleApplied={(id) => setAppliedIds(toggleAppliedUniversity(id))}
              onOpen={() => navigate(`/dashboard/universities/${university.id}`)}
            />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Application pages" className="mt-8 flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setPage(safePage - 1)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-mutedtext transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="rounded-xl border border-border bg-surface px-4 py-2 text-[13px] font-semibold text-text">
            {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setPage(safePage + 1)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-mutedtext transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </nav>
      )}
    </section>
  );
};

export default ApplicationsHome;
