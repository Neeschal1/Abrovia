import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BookOpenText,
  Crown,
  GraduationCap,
  Heart,
  MapPin,
  NotebookPen,
  Pencil,
  Plus,
  Search,
  StickyNote,
  Trash2,
  X,
} from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";
import { usePrices } from "../../../utils/currency";
import { fetchUniversities } from "../../../services/universities/universityCatalog";
import { useTheme } from "../../../utils/theme";
import {
  PREMIUM_PRICE_NPR,
  SUBSCRIPTION_CHANGED_EVENT,
  getSubscription,
  isProUser,
  refreshSubscription,
} from "../../../utils/subscription";
import {
  createNote,
  deleteNote,
  listNotes,
  listSavedUniversities,
  primeRowIdCache,
  removeSavedUniversity,
  resolveRowId,
  saveUniversity,
  updateNote,
} from "../../../services/saved/savedApi";
import {
  BorderedButton,
  Description,
  NormalTags,
  PrimaryButton,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";
import {
  getSavedUniversityIds,
  toggleSaveUniversity,
} from "../../../utils/savedUniversities";

const NOTES_KEY = "abrovia_notes";
const NOTE_COLORS = ["#EAF0FF", "#F2F1FF", "#FFF4D6", "#DFF7E8", "#FFE9E9"];
// Dark-mode twins of NOTE_COLORS (same order) so note text stays readable
// when the theme flips to near-white text.
const NOTE_COLORS_DARK = ["#1E2A4A", "#26224A", "#4A3D1A", "#1A3D2B", "#4A2222"];

const displayNoteColor = (color, isDark) => {
  if (!isDark) return color || "#EAF0FF";
  const idx = NOTE_COLORS.indexOf(color);
  return idx >= 0 ? NOTE_COLORS_DARK[idx] : "#262626";
};

const loadNotes = () => {
  try {
    const raw = localStorage.getItem(NOTES_KEY);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

/* ---------------- Notes section (CRUD) ---------------- */
const FREE_NOTES_LIMIT = 3;

const NotesSection = ({ notes, setNotes, isPro }) => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [query, setQuery] = useState("");
  const [limitError, setLimitError] = useState("");

  const persist = (next) => {
    setNotes(next);
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const resetForm = () => {
    setHeading("");
    setDescription("");
    setEditingId(null);
    setLimitError("");
  };

  // Pull server notes once — server wins when it has rows, local stays
  // as the offline cache otherwise.
  useEffect(() => {
    let active = true;
    const load = async () => {
      const { status, data } = await listNotes();
      if (!active || status !== 200) return;
      const rows = data?.data || [];
      if (rows.length === 0) return;
      const mapped = rows.map((n, i) => ({
        id: `srv-${n.id}`,
        serverId: n.id,
        heading: n.heading || "",
        description: n.description || "",
        color: n.color || NOTE_COLORS[i % NOTE_COLORS.length],
        createdAt: n.created_at || new Date().toISOString(),
        updatedAt: n.updated_at || n.created_at || new Date().toISOString(),
      }));
      persist(mapped);
    };
    load();
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!heading.trim() || !description.trim()) return;
    // Free plan is capped at FREE_NOTES_LIMIT notes — unlimited notes need
    // an active subscription. Editing existing notes is always allowed.
    if (!editingId && !isPro && notes.length >= FREE_NOTES_LIMIT) {
      setLimitError(
        `Free plan includes ${FREE_NOTES_LIMIT} notes. Subscribe to Premium for unlimited notes.`,
      );
      return;
    }
    setLimitError("");
    const now = new Date().toISOString();
    if (editingId) {
      const target = notes.find((n) => n.id === editingId);
      const next = notes.map((n) =>
        n.id === editingId
          ? {
              ...n,
              heading: heading.trim(),
              description: description.trim(),
              updatedAt: now,
            }
          : n,
      );
      persist(next);
      if (target?.serverId) {
        await updateNote(target.serverId, {
          heading: heading.trim(),
          description: description.trim(),
        });
      }
    } else {
      const { status, data } = await createNote({
        heading: heading.trim(),
        description: description.trim(),
        color: NOTE_COLORS[notes.length % NOTE_COLORS.length],
      });
      const row = data?.data;
      if (status === 201 && row) {
        persist([
          {
            id: `srv-${row.id}`,
            serverId: row.id,
            heading: row.heading || "",
            description: row.description || "",
            color: row.color || NOTE_COLORS[notes.length % NOTE_COLORS.length],
            createdAt: row.created_at || now,
            updatedAt: row.updated_at || now,
          },
          ...notes,
        ]);
      } else {
        persist([
          {
            id: Date.now(),
            heading: heading.trim(),
            description: description.trim(),
            createdAt: now,
            updatedAt: now,
            color: NOTE_COLORS[notes.length % NOTE_COLORS.length],
          },
          ...notes,
        ]);
      }
    }
    resetForm();
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setHeading(note.heading);
    setDescription(note.description);
    document
      .getElementById("note-form")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleDelete = async (id) => {
    const target = notes.find((n) => n.id === id);
    persist(notes.filter((n) => n.id !== id));
    if (editingId === id) resetForm();
    if (target?.serverId) {
      await deleteNote(target.serverId);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((n) =>
      `${n.heading} ${n.description}`.toLowerCase().includes(q),
    );
  }, [notes, query]);

  const formatDate = (iso) => {
    try {
      return new Date(iso).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "";
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {!isPro && notes.length >= FREE_NOTES_LIMIT && (
        <div className="flex flex-col gap-3 rounded-2xl border border-purple-600/30 bg-gradient-to-r from-purple-600/10 via-surface to-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-text">
            <Crown size={15} className="shrink-0 text-purple-700" />
            Free plan includes {FREE_NOTES_LIMIT} notes — go Premium for unlimited.
          </p>
          <button
            type="button"
            onClick={() => navigate("/dashboard/matched-universities")}
            className="h-10 shrink-0 cursor-pointer rounded-[20px] bg-gradient-to-r from-purple-600 to-purple-700 px-5 text-[12px] font-bold text-white transition hover:opacity-90"
          >
            Go Premium · Rs {PREMIUM_PRICE_NPR}
          </button>
        </div>
      )}
      {/* Create / edit form */}
      <form
        id="note-form"
        onSubmit={handleSubmit}
        className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <SubTitle text={editingId ? "Edit Note" : "Create a New Note"} />
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-background text-mutedtext transition hover:bg-primarylight hover:text-primary"
              aria-label="Cancel editing"
            >
              <X size={15} />
            </button>
          )}
        </div>
        <div className="-mt-4">
          <SmallDescription
            text={
              editingId
                ? "Update your heading and description, then save changes."
                : "Jot down deadlines, document checklists or university comparisons."
            }
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3">
          <div className="w-full">
            <label className="mb-2 block text-xs font-semibold text-text">
              Heading
            </label>
            <input
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              placeholder="e.g. St. Cloud documents checklist"
              className="h-12 w-full rounded-xl border border-border bg-surface px-4 text-sm text-text outline-none transition placeholder:text-mutedtext/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </div>
          <div className="w-full">
            <label className="mb-2 block text-xs font-semibold text-text">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Write details, deadlines, links or reminders…"
              className="w-full resize-none rounded-xl border border-border bg-surface p-3 text-sm text-text outline-none transition placeholder:text-mutedtext/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          {limitError && (
            <p className="text-[12px] font-medium text-error sm:mr-auto">{limitError}</p>
          )}
          <div className="flex items-center gap-2">
            <NormalTags tagText={`${notes.length} notes`} />
            <button
              type="submit"
              className="group flex h-12 cursor-pointer items-center justify-center gap-3 rounded-[20px] bg-primary px-7 text-[13px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primarydark hover:shadow-md"
            >
              {editingId ? "Save Changes" : "Add Note"}
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      </form>

      {/* Notes grid */}
      <div className="rounded-2xl border border-border bg-surface p-5 flex flex-col shadow-sm sm:p-6 gap-4">
        <label className="flex h-11 w-full items-center gap-2 rounded-xl border border-border bg-background px-4 text-sm sm:max-w-xs">
          <Search size={15} className="shrink-0 text-mutedtext" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes…"
            className="w-full bg-transparent outline-none placeholder:text-mutedtext/60"
          />
        </label>
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primarylight text-primary">
              <StickyNote size={22} />
            </div>
            <div className="mt-3">
              <SubTitle
                text={notes.length === 0 ? "No notes yet" : "No matching notes"}
              />
            </div>
            <SmallDescription
              text={
                notes.length === 0
                  ? "Create your first note to track deadlines, essays and comparisons."
                  : "Try a different keyword."
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((note) => (
              <article
                key={note.id}
                style={{ backgroundColor: displayNoteColor(note.color, isDark) }}
                className="flex h-full flex-col rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-semibold text-primary">
                    {formatDate(note.updatedAt)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleEdit(note)}
                      aria-label="Edit note"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/80 text-primary transition hover:bg-white hover:shadow-sm"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(note.id)}
                      aria-label="Delete note"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/80 text-error transition hover:bg-white hover:shadow-sm"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                <h3 className="mt-3 text-[15px] font-semibold leading-6 text-text">
                  {note.heading}
                </h3>
                <p className="mt-1.5 flex-1 text-[13px] leading-6 text-text/75">
                  {note.description}
                </p>
                <div className="mt-4 flex items-center gap-1.5 border-t border-black/5 pt-3 text-[11px] text-mutedtext">
                  <NotebookPen size={12} />
                  {editingId === note.id ? "Editing…" : "Personal note"}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- Saved universities section ---------------- */
const SavedUniversitiesSection = ({
  savedIds,
  onToggleSave,
  price,
  priceText,
}) => {
  const navigate = useNavigate();
  const [catalog, setCatalog] = useState([]);
  const [catalogReady, setCatalogReady] = useState(false);

  useEffect(() => {
    let active = true;
    fetchUniversities().then((rows) => {
      if (active) {
        setCatalog(rows);
        setCatalogReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Server catalog first (csv-N ids), static array only for legacy numeric saves.
  const byId = useMemo(() => {
    const map = new Map();
    catalog.forEach((u) => map.set(String(u.id), u));
    UniversityDataStatic.forEach((u) => {
      if (!map.has(String(u.id))) map.set(String(u.id), u);
    });
    return map;
  }, [catalog]);
  const saved = savedIds.map((id) => byId.get(String(id))).filter(Boolean);

  if (!catalogReady && savedIds.length > 0) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-72 animate-pulse rounded-2xl border border-border bg-surface"
          />
        ))}
      </div>
    );
  }

  if (saved.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primarylight text-primary">
          <GraduationCap size={22} />
        </div>
        <div className="mt-3">
          <SubTitle text="No saved universities yet" />
        </div>
        <SmallDescription text="Tap the heart on any university card to save it here for comparison." />
        <div className="mt-4 flex justify-center">
          <BorderedButton
            btnText="Browse Universities"
            navPath="/dashboard/universities"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {saved.map((university) => (
        <article
          key={university.id}
          onClick={() => navigate(`/dashboard/universities/${university.id}`)}
          className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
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
            <button
              type="button"
              aria-label="Remove from saved"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(university.id);
              }}
              className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-error text-white shadow-sm transition hover:opacity-90"
            >
              <Heart size={13} fill="currentColor" />
            </button>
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
            <div className="mt-3 border-t border-border pt-3">
              <p className="text-[10px] font-medium text-mutedtext">
                Tuition / year
              </p>
              <p className="mt-0.5 text-[12px] font-semibold text-text">
                {university.tuitionUSD
                  ? price(university.tuitionUSD)
                  : priceText(university.tuitionFees)}
              </p>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(university.domains || university.programs.slice(0, 2))
                .slice(0, 2)
                .map((p) => (
                  <span
                    key={p}
                    className="rounded-full bg-primarylight px-2.5 py-1 text-[10px] font-medium text-primary"
                  >
                    {p}
                  </span>
                ))}
            </div>
            {/* Pinned to the card bottom so uneven content stays aligned */}
            <div className="mt-auto pt-4">
              <PrimaryButton btnText="View Details" />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

/* ---------------- Saved home with tabs ---------------- */
const SavedHome = () => {
  const [activeTab, setActiveTab] = useState("notes");
  const [notes, setNotes] = useState(loadNotes);
  const [savedIds, setSavedIds] = useState(getSavedUniversityIds());
  const [subscription, setSubscription] = useState(getSubscription);
  const { price, priceText } = usePrices();

  useEffect(() => {
    const sync = () => setSavedIds(getSavedUniversityIds());
    const syncSub = () => setSubscription(getSubscription());
    window.addEventListener("saved-universities-changed", sync);
    window.addEventListener("storage", sync);
    window.addEventListener(SUBSCRIPTION_CHANGED_EVENT, syncSub);
    window.addEventListener("storage", syncSub);
    refreshSubscription();
    // Merge server favourites once — union with local hearts (string ids,
    // so both csv-N and legacy numeric ids sync across devices).
    const merge = async () => {
      const { status, data } = await listSavedUniversities();
      if (status !== 200) return;
      const rows = data?.data || [];
      primeRowIdCache(rows);
      const serverIds = rows
        .map((r) => String(r.university_id || ""))
        .filter((s) => s.length > 0);
      if (serverIds.length === 0) return;
      const local = getSavedUniversityIds();
      const merged = [...new Set([...local, ...serverIds])];
      if (merged.length !== local.length) {
        try {
          localStorage.setItem("savedUniversities", JSON.stringify(merged));
        } catch { /* ignore */ }
        setSavedIds(merged);
      }
    };
    merge();
    return () => {
      window.removeEventListener("saved-universities-changed", sync);
      window.removeEventListener("storage", sync);
      window.removeEventListener(SUBSCRIPTION_CHANGED_EVENT, syncSub);
      window.removeEventListener("storage", syncSub);
    };
  }, []);

  const handleToggleSave = async (id) => {
    const next = toggleSaveUniversity(id);
    setSavedIds(next);
    if (next.includes(String(id))) {
      const rows = await fetchUniversities();
      const u =
        rows.find((item) => String(item.id) === String(id)) ||
        UniversityDataStatic.find((item) => String(item.id) === String(id));
      if (u) {
        saveUniversity({
          university_id: String(u.id),
          name: u.name,
          country: u.country,
          city: u.city || "",
          image: u.image,
          tuition: u.tuitionFees,
          payload: JSON.stringify({
            programs: u.programs,
            livingExpenses: u.livingExpenses,
            rating: u.rating,
            matchScore: u.matchScore,
            website: u.website,
          }),
        }).then(({ data }) => {
          if (data?.data) primeRowIdCache([{ university_id: String(u.id), id: data.data.id }]);
        });
      }
    } else {
      resolveRowId(id).then((rowId) => {
        if (rowId) removeSavedUniversity(rowId);
      });
    }
  };

  return (
    <section className="w-full">
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Everything You" />
          <span className="text-2xl font-bold text-primary">Saved :)</span>
        </div>
        <div className="max-w-2xl w-full -mt-6">
          <SmallDescription text="Switch between personal research notes and universities you favourited from the Explore section." />
        </div>
      </div>

      {/* Tab switcher */}
      <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex w-full gap-2 rounded-2xl border border-border bg-surface p-1.5 sm:w-fit">
          <button
            type="button"
            onClick={() => setActiveTab("notes")}
            className={`flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 text-[13px] font-semibold transition-all duration-200 sm:flex-none ${
              activeTab === "notes"
                ? "bg-primary text-white shadow-sm"
                : "text-mutedtext hover:bg-primarylight hover:text-primary"
            }`}
          >
            <BookOpenText size={15} />
            Notes ({notes.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("universities")}
            className={`flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 text-[13px] font-semibold transition-all duration-200 sm:flex-none ${
              activeTab === "universities"
                ? "bg-primary text-white shadow-sm"
                : "text-mutedtext hover:bg-primarylight hover:text-primary"
            }`}
          >
            <GraduationCap size={15} />
            Universities ({savedIds.length})
          </button>
        </div>
        <div className="flex items-center gap-2">
          {activeTab === "notes" ? (
            <NormalTags tagText="Create · Retrieve · Update · Delete" />
          ) : (
            <NormalTags tagText="Favourited from Explore" />
          )}
        </div>
      </div>

      <div className="mt-5">
        {activeTab === "notes" ? (
          <NotesSection notes={notes} setNotes={setNotes} isPro={isProUser(subscription)} />
        ) : (
          <SavedUniversitiesSection
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            price={price}
            priceText={priceText}
          />
        )}
      </div>

      <div className="mt-6 flex items-center justify-center gap-1.5 text-[12px] text-mutedtext">
        <Plus size={13} />
        Tip: notes are stored on this device — great for drafting SOP points and
        checklists.
      </div>
    </section>
  );
};

export default SavedHome;
