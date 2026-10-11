import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  ChevronRight as GoIcon,
  Cpu,
  Cog,
  Database,
  FlaskConical,
  GraduationCap,
  MapPin,
  Palette,
  Scale,
  Search,
  Stethoscope,
  TrendingUp,
  Users,
} from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";
import { buildSubjectMap } from "../../../constants/SubjectData";
import { LearningCornerUniversityCard } from "../university/universityCard";
import {
  Description,
  NormalTags,
  SmallDescription,
  Tags,
  Title,
} from "../../../components/componentsLayout";
import { usePrices } from "../../../utils/currency";
import {
  getSavedUniversityIds,
  toggleSaveUniversity,
} from "../../../utils/savedUniversities";

const PAGE_SIZE = 12;

const SUBJECT_ICONS = {
  "computer-science": Cpu,
  "data-ai": Database,
  business: Briefcase,
  engineering: Cog,
  medicine: Stethoscope,
  law: Scale,
  "arts-design": Palette,
  economics: TrendingUp,
  "social-sciences": Users,
  "natural-sciences": FlaskConical,
};

const SUBJECT_IMAGES = {
  "computer-science":
    "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
  "data-ai":
    "https://images.unsplash.com/photo-1555255707-c07966088b7b?auto=format&fit=crop&w=800&q=80",
  business:
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
  engineering:
    "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
  medicine:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
  law: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
  "arts-design":
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
  economics:
    "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
  "social-sciences":
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
  "natural-sciences":
    "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
};

const SubjectCard = ({ entry, price, onSelect }) => {
  const { subject, universities } = entry;
  const Icon = SUBJECT_ICONS[subject.id] || BookOpen;
  const image = SUBJECT_IMAGES[subject.id];
  const countries = new Set(universities.map((u) => u.country)).size;
  const minTuition = Math.min(
    ...universities.map((u) => u.tuitionUSD).filter(Number.isFinite)
  );
  const top = universities.slice(0, 3);

  return (
    <button
      type="button"
      onClick={() => onSelect(subject.id)}
      className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
    >
      {image && (
        <div className="relative h-32 w-full shrink-0 overflow-hidden">
          <img
            src={image}
            alt={subject.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          <span className="absolute bottom-2.5 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 text-primary backdrop-blur-sm transition-colors group-hover:bg-primary group-hover:text-white">
            <Icon size={18} />
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
      <h3 className="text-[15px] font-bold text-text">{subject.name}</h3>
      <p className="mt-1 text-[12px] leading-5 text-mutedtext">{subject.tagline}</p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <NormalTags tagText={`${universities.length} universities`} />
        <NormalTags tagText={`${countries} countries`} />
      </div>

      <p className="mt-2 text-[12px] font-semibold text-success">
        from{" "}
        {Number.isFinite(minTuition) ? price(minTuition) : "—"}/yr
      </p>

      <div className="mt-3 space-y-1.5 border-t border-border pt-3">
        {top.map((u, i) => (
          <p key={u.id} className="flex items-center gap-1.5 truncate text-[12px] text-mutedtext">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primarylight text-[10px] font-bold text-primary">
              {i + 1}
            </span>
            <span className="truncate font-medium text-text">{u.name}</span>
          </p>
        ))}
      </div>

      <span className="mt-auto flex items-center gap-1 pt-3 text-[12px] font-semibold text-primary">
        View universities
        <GoIcon size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
      </span>
      </div>
    </button>
  );
};

const SubjectsHome = () => {
  const navigate = useNavigate();
  const { price, priceText } = usePrices();
  const [subjectQuery, setSubjectQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [uniQuery, setUniQuery] = useState("");
  const [sort, setSort] = useState("rating");
  const [page, setPage] = useState(1);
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

  const subjectMap = useMemo(() => buildSubjectMap(UniversityDataStatic), []);

  const visibleSubjects = useMemo(() => {
    const q = subjectQuery.trim().toLowerCase();
    if (!q) return subjectMap;
    return subjectMap.filter(
      (entry) =>
        entry.subject.name.toLowerCase().includes(q) ||
        entry.subject.tagline.toLowerCase().includes(q)
    );
  }, [subjectMap, subjectQuery]);

  const selected = subjectMap.find((entry) => entry.subject.id === selectedId) || null;

  const selectedUniversities = useMemo(() => {
    if (!selected) return [];
    const q = uniQuery.trim().toLowerCase();
    let list = selected.universities;
    if (q) {
      list = list.filter((u) =>
        [u.name, u.location, u.city, u.country, ...(u.programs || [])]
          .join(" ")
          .toLowerCase()
          .includes(q)
      );
    }
    return [...list].sort((a, b) => {
      if (sort === "tuitionAsc") return (a.tuitionUSD ?? 999999) - (b.tuitionUSD ?? 999999);
      if (sort === "match") return (b.matchScore ?? 0) - (a.matchScore ?? 0);
      return (b.rating ?? 0) - (a.rating ?? 0);
    });
  }, [selected, uniQuery, sort]);

  const totalPages = Math.max(1, Math.ceil(selectedUniversities.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = selectedUniversities.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const pickSubject = (id) => {
    setSelectedId(id);
    setUniQuery("");
    setSort("rating");
    setPage(1);
  };

  const goBack = () => {
    setSelectedId(null);
    setUniQuery("");
    setPage(1);
  };

  /* ---------- Selected subject: ranked universities ---------- */
  if (selected) {
    const Icon = SUBJECT_ICONS[selected.subject.id] || BookOpen;
    const countries = new Set(selected.universities.map((u) => u.country)).size;

    return (
      <section className="w-full">
        <button
          type="button"
          onClick={goBack}
          className="flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium text-mutedtext transition hover:text-primary"
        >
          <ArrowLeft size={15} />
          Back to Subjects
        </button>

        <div className="mt-3 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-white">
            <Icon size={26} />
          </span>
          <div className="min-w-0 flex-1">
            <Title text={selected.subject.name} />
            <div className="w-full lg:w-[80%]">
              <Description text={selected.subject.tagline} />
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <NormalTags tagText={`${selected.universities.length} universities`} />
              <NormalTags tagText={`${countries} countries`} />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="flex h-12 w-full items-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm text-text outline-none transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 sm:max-w-md">
            <Search size={17} className="shrink-0 text-mutedtext" />
            <input
              value={uniQuery}
              onChange={(e) => {
                setUniQuery(e.target.value);
                setPage(1);
              }}
              placeholder={`Search in ${selected.subject.name}…`}
              className="w-full bg-transparent outline-none placeholder:text-mutedtext/60"
            />
          </label>
          <div className="relative sm:w-56">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="h-12 w-full cursor-pointer appearance-none rounded-xl border border-border bg-surface px-4 pr-10 text-[13px] text-text outline-none transition hover:border-primary/40 focus:border-primary focus:ring-4 focus:ring-primary/10"
              aria-label="Sort universities"
            >
              <option value="rating">Highest rated</option>
              <option value="match">Top match</option>
              <option value="tuitionAsc">Tuition: low to high</option>
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-mutedtext">
              <ChevronLeft size={15} className="-rotate-90" />
            </span>
          </div>
        </div>

        {pageItems.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-border bg-surface p-8 text-center">
            <SmallDescription text="No universities match this search. Try another keyword." />
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {pageItems.map((university) => (
              <LearningCornerUniversityCard
                key={university.id}
                university={university}
                saved={savedIds.includes(university.id)}
                onToggleSave={(id) => setSavedIds(toggleSaveUniversity(id))}
                onOpen={() => navigate(`/dashboard/universities/${university.id}`)}
                price={price}
                priceText={priceText}
              />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav aria-label="Subject pages" className="mt-8 flex flex-wrap items-center justify-center gap-1.5">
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
  }

  /* ---------- Subject picker ---------- */
  return (
    <section className="w-full">
      <div className="flex flex-col items-start gap-2">
        <Tags tagText="Subjects" />
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Pick Your" />
          <span className="text-2xl font-bold text-primary">Subject :)</span>
        </div>
        <div className="w-full lg:w-[80%]">
          <Description text="Browse the world's most pursued subjects and see the best universities teaching each one — ranked by rating, priced in your chosen currency." />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="flex h-12 w-full items-center gap-2 rounded-xl border border-border bg-surface px-4 text-sm text-text outline-none transition focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/10 sm:max-w-md">
          <Search size={17} className="shrink-0 text-mutedtext" />
          <input
            value={subjectQuery}
            onChange={(e) => setSubjectQuery(e.target.value)}
            placeholder="Search subjects… e.g. Data, Law, Medicine"
            className="w-full bg-transparent outline-none placeholder:text-mutedtext/60"
          />
        </label>
        <div className="flex items-center gap-2">
          <NormalTags tagText={`${visibleSubjects.length} subjects`} />
          <span className="flex items-center gap-1 text-[11px] text-mutedtext">
            <GraduationCap size={13} className="text-primary" />
            {UniversityDataStatic.length} universities mapped
          </span>
        </div>
      </div>

      {visibleSubjects.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-border bg-surface p-8 text-center">
          <SmallDescription text="No subjects match your search. Try another keyword." />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visibleSubjects.map((entry) => (
            <SubjectCard
              key={entry.subject.id}
              entry={entry}
              onSelect={pickSubject}
              price={price}
            />
          ))}
        </div>
      )}

      <div className="mt-6 flex items-center justify-center gap-1.5 text-[12px] text-mutedtext">
        <MapPin size={13} />
        Tip: open a subject to see its ranked universities, then tap any card for the full detail page.
      </div>
    </section>
  );
};

export default SubjectsHome;
