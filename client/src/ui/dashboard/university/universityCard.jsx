import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BadgeCheck,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Heart,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Wallet,
} from "lucide-react";
import { usePrices } from "../../../utils/currency";
import { usePreferences } from "../../../utils/preferences";
import {
  BorderedButton,
  NormalTags,
  PrimaryButton,
  SmallDescription,
  SubTitle,
  Title,
} from "../../../components/componentsLayout";
import { fetchUniversities } from "../../../services/universities/universityCatalog";
import {
  getSavedUniversityIds,
  toggleSaveUniversity,
} from "../../../utils/savedUniversities";

const PAGE_SIZE_OPTIONS = [20, 50, 100];
export const LearningCornerUniversityCard = ({ university, saved, onToggleSave, onOpen, price, priceText }) => (
  <article
    onClick={onOpen}
    className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
  >
    <div className="relative h-44 w-full overflow-hidden">
      <img
        src={university.image}
        alt={university.name}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-primary backdrop-blur-sm">
        {university.countryFlag} {university.country}
      </span>
      <div className="absolute right-3 top-3 flex items-center gap-1.5">
        {university.matchScore !== null && university.matchScore !== undefined && (
          <span className="flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-success backdrop-blur-sm">
            <BadgeCheck size={11} />
            {university.matchScore}%
          </span>
        )}
        <button
          type="button"
          aria-label={saved ? "Remove from saved" : "Save university"}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(university.id);
          }}
          className={`flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-200 ${
            saved
              ? "bg-error text-white shadow-sm"
              : "bg-white/90 text-primary hover:bg-white hover:text-error"
          }`}
        >
          <Heart size={13} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
    </div>
    <div className="flex flex-1 flex-col p-4">
      <div className="flex items-center gap-1.5 text-[10px] text-mutedtext">
        <MapPin size={12} className="shrink-0" />
        <span className="truncate">
          {university.city || university.location} · {university.country}
        </span>
      </div>

      <SubTitle text={university.name} />

      <div className="-mt-4 flex items-start">
        <SmallDescription text={university.tagline} />
      </div>

      {/* Quick info */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-primarylight p-2.5">
          <div className="flex items-center gap-1.5 text-primary">
            <GraduationCap size={13} />
            <span className="text-[10px] font-medium">Programs</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-text">
            {university.programs.length}+ options
          </p>
        </div>
        <div className="rounded-xl bg-tertiary p-2.5">
          <div className="flex items-center gap-1.5 text-secondarydark">
            <Wallet size={13} />
            <span className="text-[10px] font-medium">Living/yr</span>
          </div>
          <p className="mt-1 truncate text-[11px] font-semibold text-text">
            {university.livingUSD
              ? price(university.livingUSD)
              : priceText(university.livingExpenses)}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {(university.domains || university.programs.slice(0, 3)).slice(0, 3).map((d) => (
          <span
            key={d}
            className="rounded-full bg-primarylight px-2.5 py-1 text-[10px] font-medium text-primary"
          >
            {d}
          </span>
        ))}
      </div>

      <div className="mt-3 border-t border-border pt-3">
        <p className="text-[10px] font-medium text-mutedtext">Tuition / year</p>
        <p className="mt-0.5 text-[12px] font-semibold leading-5 text-text">
          {university.tuitionUSD
            ? price(university.tuitionUSD)
            : priceText(university.tuitionFees)}
        </p>
      </div>

      <div className="mt-3 flex items-center gap-1.5 text-[10px] text-mutedtext">
        <CalendarDays size={12} />
        <span>
          {(university.teachingLanguages || ["English"]).join(" · ")} taught
        </span>
      </div>

      {/* Pinned to the card bottom so uneven content stays aligned */}
      <div className="mt-auto pt-4">
        <PrimaryButton btnText="Explore" />
      </div>
    </div>
  </article>
);

const selectClass =
  "h-11 w-full cursor-pointer appearance-none rounded-xl border border-border bg-surface px-3 pr-8 text-[13px] text-text outline-none transition hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10";

const FilterSelect = ({ label, value, onChange, options, placeholder }) => (
  <div className="w-full">
    <label className="mb-1.5 block text-[11px] font-semibold text-text">{label}</label>
    <div className="relative">
      <select value={value} onChange={(e) => onChange(e.target.value)} className={selectClass}>
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-mutedtext">
        <ChevronLeft size={15} className="-rotate-90" />
      </span>
    </div>
  </div>
);

const BUDGET_STEPS = [10000, 20000, 30000, 45000];

// Budget options rendered in the Settings currency mode,
// using the live exchange rate when it has resolved.
const getBudgetOptions = (price) => [
  { label: "Any budget", value: "" },
  ...BUDGET_STEPS.map((usd) => ({
    label: `Under ${price(usd)}/yr`,
    value: String(usd),
  })),
];

const UniversityCard = () => {
  const navigate = useNavigate();
  const { rate, live, price, priceText } = usePrices();
  const { prefs } = usePreferences();
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [domain, setDomain] = useState("");
  const [language, setLanguage] = useState("");
  const [budget, setBudget] = useState("");
  const [sort, setSort] = useState(prefs.exploreSort);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(prefs.explorePerPage);
  const [savedIds, setSavedIds] = useState(getSavedUniversityIds());
  // Server catalog (CSV) replaces the old static array; everything below
  // (filters, sort, pagination, cards) works unchanged on adapted records.
  const [catalog, setCatalog] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(true);

  // Reset to first page from the event that changed a filter (no effect needed).
  const bindFilter = (setter) => (v) => {
    setter(v);
    setPage(1);
  };
  const setQueryPage = bindFilter(setQuery);
  const setCountryPage = (v) => {
    setCountry(v);
    setCity("");
    setPage(1);
  };
  const setCityPage = bindFilter(setCity);
  const setDomainPage = bindFilter(setDomain);
  const setLanguagePage = bindFilter(setLanguage);
  const setBudgetPage = bindFilter(setBudget);
  const setSortPage = bindFilter(setSort);
  const setPerPagePage = (v) => {
    setPerPage(Number(v));
    setPage(1);
  };

  useEffect(() => {
    const sync = () => setSavedIds(getSavedUniversityIds());
    window.addEventListener("saved-universities-changed", sync);
    window.addEventListener("storage", sync);
    let active = true;
    fetchUniversities().then((rows) => {
      if (active) {
        setCatalog(rows);
        setCatalogLoading(false);
      }
    });
    return () => {
      active = false;
      window.removeEventListener("saved-universities-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const countries = useMemo(
    () => [...new Set(catalog.map((u) => u.country))].sort(),
    [catalog]
  );
  const cities = useMemo(() => {
    const pool = catalog.filter((u) => !country || u.country === country);
    return [...new Set(pool.map((u) => u.city).filter(Boolean))].sort();
  }, [catalog, country]);
  const domains = useMemo(
    () => [...new Set(catalog.flatMap((u) => u.domains || []))].sort(),
    [catalog]
  );
  const languages = useMemo(
    () => [...new Set(catalog.flatMap((u) => u.teachingLanguages || ["English"]))].sort(),
    [catalog]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = catalog.filter((u) => {
      if (country && u.country !== country) return false;
      if (city && u.city !== city) return false;
      if (domain && !(u.domains || []).includes(domain)) return false;
      if (language && !(u.teachingLanguages || ["English"]).includes(language)) return false;
      if (budget && Number(u.tuitionUSD) > Number(budget)) return false;
      if (
        q &&
        ![u.name, u.location, u.city, u.country, u.tagline, ...(u.programs || []), ...((u.domains || []))]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
        return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sort === "tuitionAsc") return (a.tuitionUSD ?? 999999) - (b.tuitionUSD ?? 999999);
      if (sort === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
      return (b.matchScore ?? 0) - (a.matchScore ?? 0);
    });
    return list;
  }, [catalog, query, country, city, domain, language, budget, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * perPage, safePage * perPage);
  const from = filtered.length === 0 ? 0 : (safePage - 1) * perPage + 1;
  const to = Math.min(safePage * perPage, filtered.length);

  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const set = new Set([1, 2, safePage - 1, safePage, safePage + 1, totalPages - 1, totalPages]);
    return [...set].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
  }, [totalPages, safePage]);

  const resetFilters = () => {
    setQuery("");
    setCountry("");
    setCity("");
    setDomain("");
    setLanguage("");
    setBudget("");
    setSort(prefs.exploreSort);
    setPerPage(prefs.explorePerPage);
    setPage(1);
  };

  const handleToggleSave = (id) => setSavedIds(toggleSaveUniversity(id));

  return (
    <section className="mx-auto w-full lg:w-full">
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Choose Your" />
          <span className="text-2xl font-bold text-primary">Future Arena :)</span>
        </div>
        <div className="w-full lg:w-full -mt-6">
          <SmallDescription
            text={`Browse ${catalog.length} universities from the live catalog. Every fee is shown in USD with Nepali Rupees. Tap a card for full admission, cost and visa details.`}
          />
        </div>
      </div>

      {/* Filters */}
      <div className="mt-6 rounded-2xl border border-border bg-surface p-4 shadow-sm sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-text">
            <SlidersHorizontal size={15} className="text-primary" />
            Find your university of choice
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="flex cursor-pointer items-center gap-1.5 text-[12px] font-semibold text-primary transition hover:text-primarydark"
          >
            <RotateCcw size={13} />
            Reset
          </button>
        </div>
        <label className="mt-3 flex h-12 w-full items-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm text-text outline-none transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10">
          <Search size={17} className="shrink-0 text-mutedtext" />
          <input
            value={query}
            onChange={(e) => setQueryPage(e.target.value)}
            placeholder="Search university, city, country or program…"
            className="w-full bg-transparent outline-none placeholder:text-mutedtext/60"
          />
        </label>
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
          <FilterSelect label="Country" value={country} onChange={setCountryPage} options={countries} placeholder="All countries" />
          <FilterSelect label="City" value={city} onChange={setCityPage} options={cities} placeholder="All cities" />
          <FilterSelect label="Study Domain" value={domain} onChange={setDomainPage} options={domains} placeholder="All domains" />
          <FilterSelect label="Language" value={language} onChange={setLanguagePage} options={languages} placeholder="All languages" />
          <div className="w-full">
            <label className="mb-1.5 block text-[11px] font-semibold text-text">
              Budget · <span className="font-medium text-mutedtext">1 USD ≈ Rs {rate.toLocaleString("en-IN")}{live ? " · live" : ""}</span>
            </label>
            <div className="relative">
              <select value={budget} onChange={(e) => setBudgetPage(e.target.value)} className={selectClass}>
                {getBudgetOptions(price).map((b) => (
                  <option key={b.label} value={b.value}>{b.label}</option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-mutedtext">
                <ChevronLeft size={15} className="-rotate-90" />
              </span>
            </div>
          </div>
          <div className="w-full">
            <label className="mb-1.5 block text-[11px] font-semibold text-text">Sort by</label>
            <div className="relative">
              <select value={sort} onChange={(e) => setSortPage(e.target.value)} className={selectClass}>
                <option value="match">Top match</option>
                <option value="rating">Highest rated</option>
                <option value="tuitionAsc">Tuition: low to high</option>
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-mutedtext">
                <ChevronLeft size={15} className="-rotate-90" />
              </span>
            </div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <NormalTags tagText={`${filtered.length} universities`} />
          <NormalTags tagText={`${savedIds.length} saved`} />
          <span className="text-[11px] text-mutedtext">
            Showing {from}–{to}
          </span>
          <label className="ml-auto flex items-center gap-1.5 text-[11px] font-medium text-mutedtext">
            Show
            <span className="relative">
              <select
                value={perPage}
                onChange={(e) => setPerPagePage(e.target.value)}
                className="h-8 cursor-pointer appearance-none rounded-lg border border-border bg-surface pl-2.5 pr-7 text-[12px] font-semibold text-text outline-none transition hover:border-primary/40 focus:border-primary"
                aria-label="Universities per page"
              >
                {PAGE_SIZE_OPTIONS.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-mutedtext">
                <ChevronLeft size={13} className="-rotate-90" />
              </span>
            </span>
            / page
          </label>
        </div>
      </div>

      {catalogLoading ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-80 animate-pulse rounded-2xl border border-border bg-surface"
            />
          ))}
        </div>
      ) : pageItems.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-border bg-surface p-8 text-center">
          <SmallDescription text="No universities match these filters. Try widening the budget or resetting." />
          <div className="mt-4 flex justify-center">
            <BorderedButton btnText="Reset Filters" action={resetFilters} />
          </div>
        </div>
      ) : (
        <div className="unis-grid mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {pageItems.map((university) => (
            <LearningCornerUniversityCard
              key={university.id}
              university={university}
              saved={savedIds.includes(university.id)}
              onToggleSave={handleToggleSave}
              onOpen={() => navigate(`/dashboard/universities/${university.id}`)}
              price={price}
              priceText={priceText}
            />
          ))}
        </div>
      )}
      {totalPages > 1 && (
        <nav aria-label="Universities pages" className="mt-8 flex flex-wrap items-center justify-center gap-1.5">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setPage(safePage - 1)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-surface text-mutedtext transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>
          {pageNumbers.map((num, i) => {
            const prev = pageNumbers[i - 1];
            const gap = prev !== undefined && num - prev > 1;
            return (
              <span key={num} className="flex items-center gap-1.5">
                {gap && <span className="px-1 text-mutedtext">…</span>}
                <button
                  type="button"
                  onClick={() => setPage(num)}
                  className={`h-10 min-w-10 cursor-pointer rounded-xl border px-2 text-[13px] font-semibold transition ${
                    num === safePage
                      ? "border-primary bg-primary text-white shadow-sm"
                      : "border-border bg-surface text-mutedtext hover:border-primary hover:text-primary"
                  }`}
                >
                  {num}
                </button>
              </span>
            );
          })}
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

export default UniversityCard;
