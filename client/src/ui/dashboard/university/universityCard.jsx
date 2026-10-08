import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  BadgeCheck,
  DollarSign,
  GraduationCap,
  Heart,
  MapPin,
  Search,
  Wallet,
} from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";
import {
  Description,
  NormalTags,
  PrimaryButton,
  SmallDescription,
  Tags,
  Title,
} from "../../../components/componentsLayout";
import {
  getSavedUniversityIds,
  toggleSaveUniversity,
} from "../../../utils/savedUniversities";

const ArenaUniversityCard = ({ university, saved, onToggleSave, onOpen }) => (
  <div
    onClick={onOpen}
    className="flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl rounded-tr-[90px] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
  >
    {/* Image */}
    <div className="relative h-48 w-full overflow-hidden rounded-tr-[90px] sm:h-52">
      <img
        src={university.image}
        alt={university.name}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 hover:scale-105"
      />
      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-primary backdrop-blur-sm">
        {university.countryFlag} {university.country}
      </span>
      <div className="absolute right-4 top-4 flex items-center gap-2">
        <span className="flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-success backdrop-blur-sm">
          <BadgeCheck size={12} />
          {university.matchScore}% Match
        </span>
        <button
          type="button"
          aria-label={saved ? "Remove from saved" : "Save university"}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(university.id);
          }}
          className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm transition-all duration-200 ${
            saved
              ? "bg-error text-white shadow-sm"
              : "bg-white/90 text-primary hover:bg-white hover:text-error"
          }`}
        >
          <Heart size={15} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="absolute bottom-3 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100">
        <ArrowUpRight size={15} />
      </div>
    </div>

    {/* Content — limited details only */}
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <Title text={university.name} />
      <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-mutedtext">
        <MapPin size={12} className="shrink-0" />
        <span className="truncate">{university.location}</span>
      </div>

      <div className="mt-2">
        <Description text={university.tagline} />
      </div>

      {/* Quick info */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-primarylight p-2.5">
          <div className="flex items-center gap-1.5 text-primary">
            <GraduationCap size={14} />
            <span className="text-[10px] font-medium">Programs</span>
          </div>
          <p className="mt-1 text-xs font-semibold text-text">
            {university.programs.length}+ options
          </p>
        </div>
        <div className="rounded-xl bg-tertiary p-2.5">
          <div className="flex items-center gap-1.5 text-secondarydark">
            <Wallet size={14} />
            <span className="text-[10px] font-medium">Living</span>
          </div>
          <p className="mt-1 truncate text-xs font-semibold text-text">
            {university.livingExpenses}
          </p>
        </div>
      </div>

      {/* Tags */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {university.programs.slice(0, 3).map((course) => (
          <span
            key={course}
            className="rounded-full bg-primarylight px-2.5 py-1 text-[10px] font-medium text-primary"
          >
            {course}
          </span>
        ))}
        {university.programs.length > 3 && (
          <span className="rounded-full bg-background px-2.5 py-1 text-[10px] font-medium text-mutedtext">
            +{university.programs.length - 3} more
          </span>
        )}
      </div>

      <div className="mt-3 flex items-center gap-1.5 border-t border-border pt-3">
        <DollarSign size={13} className="text-success" />
        <p className="truncate text-[11px] font-medium text-text">
          {university.tuitionFees}
        </p>
      </div>

      <div className="mt-5 flex w-full items-center justify-center gap-1">
        <PrimaryButton btnText="Explore" />
      </div>
    </div>
  </div>
);

const UniversityCard = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [savedIds, setSavedIds] = useState(getSavedUniversityIds());

  useEffect(() => {
    const sync = () => setSavedIds(getSavedUniversityIds());
    window.addEventListener("saved-universities-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("saved-universities-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return UniversityDataStatic;
    return UniversityDataStatic.filter((u) =>
      [u.name, u.location, u.tagline, ...u.programs]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  const handleToggleSave = (id) => {
    setSavedIds(toggleSaveUniversity(id));
  };

  return (
    <section className="w-full">
      {/* Header in dashboard language */}
      <div className="flex flex-col items-start gap-2">
        <Tags tagText="Explore Universities" />
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Choose Your" />
          <span className="text-2xl font-bold text-primary">
            Future Arena :)
          </span>
        </div>
        <div className="max-w-2xl">
          <Description
            text={`Browse ${UniversityDataStatic.length} handpicked U.S. universities. Tap a card for full admission, cost and visa details.`}
          />
        </div>
      </div>

      {/* Search + count */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex h-12 w-full items-center gap-2 rounded-xl border border-border bg-white px-4 text-sm text-text outline-none transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 sm:max-w-md">
          <Search size={17} className="shrink-0 text-mutedtext" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search university, city or program…"
            className="w-full bg-transparent outline-none placeholder:text-mutedtext/60"
          />
        </label>
        <div className="flex items-center gap-2">
          <NormalTags tagText={`${filtered.length} universities`} />
          <NormalTags tagText={`${savedIds.length} saved`} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-border bg-surface p-8 text-center">
          <SmallDescription text="No universities match your search. Try another keyword." />
        </div>
      ) : (
        <div className="group mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:gap-7">
          {filtered.map((university) => (
            <ArenaUniversityCard
              key={university.id}
              university={university}
              saved={savedIds.includes(university.id)}
              onToggleSave={handleToggleSave}
              onOpen={() => navigate(`/dashboard/universities/${university.id}`)}
            />
          ))}
        </div>
      )}

      <div className="mt-6 flex justify-center">
        <SmallDescription text="Wanna see more options? Save favourites to compare them later in the Saved section." />
      </div>
    </section>
  );
};

export default UniversityCard;
