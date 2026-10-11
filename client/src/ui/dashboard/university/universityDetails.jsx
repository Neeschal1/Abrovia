import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Banknote,
  CalendarDays,
  CircleDollarSign,
  FileText,
  GraduationCap,
  Heart,
  Images,
  Languages,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";
import { getUniversityGallery } from "../../../constants/UniversityDataExtra";
import { fetchUniversityByIndex, isCsvId, csvIndexOf } from "../../../services/universities/universityCatalog";
import CsvUniversityDetails from "./csvUniversityDetails";
import Testimonials from "./testimonials";
import {
  BorderedButton,
  Description,
  NormalTags,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";
import {
  getSavedUniversityIds,
  toggleSaveUniversity,
} from "../../../utils/savedUniversities";
import { usePrices } from "../../../utils/currency";

const InfoCard = ({ icon: Icon, label, value, bg = "bg-primarylight", tint = "text-primary" }) => (
  <div className={`rounded-2xl ${bg} p-4`}>
    <div className={`flex items-center gap-1.5 ${tint}`}>
      <Icon size={15} />
      <span className="text-[11px] font-semibold">{label}</span>
    </div>
    <p className="mt-1.5 text-[13px] font-semibold leading-5 text-text">{value}</p>
  </div>
);

const Section = ({ title, subtitle, children }) => (
  <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
    <SubTitle text={title} />
    {subtitle && (
      <div className="-mt-4">
        <SmallDescription text={subtitle} />
      </div>
    )}
    <div className="mt-4">{children}</div>
  </section>
);

const BulletList = ({ items }) => (
  <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
    {items.map((item, idx) => (
      <li
        key={`${item}-${idx}`}
        className="flex items-start gap-2 rounded-xl bg-background px-3 py-2.5 text-[13px] text-text"
      >
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primarylight text-primary">
          <Sparkles size={11} />
        </span>
        <span className="leading-5">{item}</span>
      </li>
    ))}
  </ul>
);

/* Eye-catchy photo mosaic breaking up the info sections. Alternates the
   large photo left / right so consecutive strips feel different. */
const GalleryStrip = ({ photos, title, flip = false }) => {
  if (!photos || photos.length === 0) return null;
  const [lead, ...rest] = photos;
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="flex items-center gap-2 px-5 pt-4 sm:px-6">
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primarylight text-primary">
          <Images size={16} />
        </span>
        <SubTitle text={title} />
      </div>
      <div className="grid grid-cols-1 gap-2.5 p-4 sm:grid-cols-3 sm:p-5">
        <div
          className={`group relative h-56 overflow-hidden rounded-2xl sm:col-span-2 sm:h-64 ${
            flip ? "sm:order-2" : ""
          }`}
        >
          <img
            src={lead.image}
            alt={lead.caption}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
            {lead.caption}
          </span>
        </div>
        <div className={`grid grid-cols-2 gap-2.5 sm:grid-cols-1 ${flip ? "sm:order-1" : ""}`}>
          {rest.slice(0, 2).map((photo) => (
            <div
              key={photo.image}
              className="group relative h-28 overflow-hidden rounded-2xl sm:h-[7.75rem]"
            >
              <img
                src={photo.image}
                alt={photo.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 left-2 rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm">
                {photo.caption}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const UniversityDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const university = UniversityDataStatic.find((u) => String(u.id) === String(id));
  const [savedIds, setSavedIds] = useState(getSavedUniversityIds());
  const { price, priceText, unit } = usePrices();
  const gallery = getUniversityGallery(university, 9);
  // Server-catalog entries (csv-N) render the shared CSV detail view.
  const [csvRecord, setCsvRecord] = useState(null);
  const [csvMissing, setCsvMissing] = useState(false);

  useEffect(() => {
    if (university || !isCsvId(id)) return;
    let active = true;
    fetchUniversityByIndex(csvIndexOf(id)).then((record) => {
      if (!active) return;
      if (record) setCsvRecord(record);
      else setCsvMissing(true);
    });
    return () => {
      active = false;
    };
  }, [id, university]);

  useEffect(() => {
    const sync = () => setSavedIds(getSavedUniversityIds());
    window.addEventListener("saved-universities-changed", sync);
    return () => window.removeEventListener("saved-universities-changed", sync);
  }, []);

  if (!university) {
    // Server-catalog entry: same arena detail, fed by the CSV record.
    if (isCsvId(id)) {
      if (csvMissing) {
        return (
          <section className="flex min-h-[60vh] items-center justify-center">
            <div className="text-center">
              <Title text="University not found" />
              <SmallDescription text="The university you are looking for does not exist." />
              <div className="mt-4 flex justify-center">
                <BorderedButton btnText="Back to Universities" navPath="/dashboard/universities" />
              </div>
            </div>
          </section>
        );
      }
      if (!csvRecord) {
        return (
          <div className="flex flex-col gap-5">
            <div className="h-72 animate-pulse rounded-3xl border border-border bg-surface" />
            <div className="h-44 animate-pulse rounded-2xl border border-border bg-surface" />
          </div>
        );
      }
      const csvId = String(id);
      const csvSaved = savedIds.includes(csvId);
      return (
        <CsvUniversityDetails
          record={csvRecord}
          imageIndex={csvIndexOf(id)}
          backTo="/dashboard/universities"
          backLabel="Back to Universities"
          saved={csvSaved}
          onToggleSave={() => {
            const next = toggleSaveUniversity(csvId);
            setSavedIds(next);
          }}
        />
      );
    }
    return (
      <section className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Title text="University not found" />
          <SmallDescription text="The university you are looking for does not exist." />
          <div className="mt-4 flex justify-center">
            <BorderedButton btnText="Back to Universities" navPath="/dashboard/universities" />
          </div>
        </div>
      </section>
    );
  }

  const saved = savedIds.includes(String(university.id));

  return (
    <article className="mx-auto flex w-full flex-col gap-5 lg:w-full lg:max-w-8xl">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium text-mutedtext transition hover:text-primary"
      >
        <ArrowLeft size={15} />
        Back to Universities
      </button>

      {/* Hero in arena style */}
      <div className="overflow-hidden rounded-3xl rounded-tr-[90px] bg-surface shadow-sm">
        <div className="relative h-60 w-full overflow-hidden rounded-tr-[90px] sm:h-80">
          <img
            src={university.image}
            alt={university.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/55 via-black/10 to-transparent" />
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-primary backdrop-blur-sm">
            {university.countryFlag} {university.country}
          </span>
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                {university.name}
              </h1>
              <p className="mt-1 flex items-center gap-1.5 text-[12px] text-white/85">
                <MapPin size={13} />
                {university.location}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-success backdrop-blur-sm">
                <BadgeCheck size={13} />
                {university.matchScore}% Match
              </span>
              <span className="flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-secondarydark backdrop-blur-sm">
                <Star size={13} />
                {university.rating}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="w-full lg:w-[80%]">
            <Tags tagText="University Details" />
            <div className="-mt-2 w-full lg:w-[80%]">
              <Description text={university.tagline} />
            </div>
            <p className="mt-1 text-[12px] text-mutedtext">
              {university.city} · {university.country} · {(university.teachingLanguages || ["English"]).join(" / ")} taught
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSavedIds(toggleSaveUniversity(university.id))}
              className={`flex h-11 cursor-pointer items-center gap-2 rounded-[20px] border px-5 text-[13px] font-semibold transition-all duration-200 ${
                saved
                  ? "border-error bg-error text-white hover:opacity-90"
                  : "border-border bg-surface text-text hover:border-error hover:text-error"
              }`}
            >
              <Heart size={15} fill={saved ? "currentColor" : "none"} />
              {saved ? "Saved" : "Save"}
            </button>
            <a
              href={university.website}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 items-center gap-2 rounded-[20px] bg-primary px-5 text-[13px] font-semibold text-white transition hover:bg-primarydark"
            >
              Visit Website
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>

      <Section title="Overview" subtitle="Complete description about the university">
        <p className="w-full text-sm leading-7 text-text/80">{university.description}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
          <InfoCard
            icon={CircleDollarSign}
            label={`Tuition / year ${unit}`}
            value={university.tuitionUSD ? price(university.tuitionUSD) : priceText(university.tuitionFees)}
          />
          <InfoCard
            icon={Wallet}
            label={`Living / year ${unit}`}
            value={university.livingUSD ? price(university.livingUSD) : priceText(university.livingExpenses)}
            bg="bg-tertiary"
            tint="text-secondarydark"
          />
          <InfoCard icon={GraduationCap} label="UG Duration" value={university.duration.undergraduate} />
          <InfoCard
            icon={Banknote}
            label={`Application Fee ${unit}`}
            value={university.appFeeUSD ? price(university.appFeeUSD) : priceText(university.applicationFee)}
            bg="bg-tertiary"
            tint="text-secondarydark"
          />
        </div>
      </Section>

      <GalleryStrip photos={gallery.slice(0, 3)} title="Campus Glimpses" />

      <Section title="Available Programs" subtitle={`${university.programs.length} degree options · ${university.duration.graduate}`}>
        <div className="flex flex-wrap gap-2">
          {university.programs.map((p) => (
            <NormalTags key={p} tagText={p} />
          ))}
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-border">
          <div className="grid grid-cols-2 bg-background px-4 py-2.5 text-[11px] font-semibold text-mutedtext">
            <span>Program</span>
            <span>Total Cost {unit}</span>
          </div>
          {university.totalCost.map((row) => (
            <div
              key={row.program}
              className="grid grid-cols-2 border-t border-border px-4 py-2.5 text-[13px]"
            >
              <span className="font-semibold text-text">{row.program}</span>
              <span className="text-mutedtext">{priceText(row.cost)}</span>
            </div>
          ))}
        </div>
      </Section>

      <GalleryStrip photos={gallery.slice(3, 6)} title="Life on Campus" flip />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Section title="Admission" subtitle="Requirements, GPA and tests">
          <BulletList items={university.admissionRequirements} />
          <div className="mt-3 space-y-2.5 rounded-xl bg-background p-4 text-[13px] leading-6">
            <p className="flex gap-2">
              <FileText size={15} className="mt-1 shrink-0 text-primary" />
              <span>
                <strong>GPA: </strong>
                {university.gpaRequirements}
              </span>
            </p>
            <p className="flex gap-2">
              <ShieldCheck size={15} className="mt-1 shrink-0 text-success" />
              <span>
                <strong>Tests: </strong>
                {university.requiredTests}
              </span>
            </p>
            <a
              href={university.applyLink || university.website}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-2 rounded-xl bg-primarylight px-4 py-3 transition hover:bg-primary/15"
            >
              <span className="flex items-center gap-2 text-[13px] font-semibold text-primary">
                <ArrowUpRight size={15} />
                Application portal
              </span>
              <span className="truncate text-[12px] text-mutedtext">
                {(university.applyLink || university.website || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
              </span>
            </a>
          </div>
          <div className="mt-3">
            <p className="mb-2 text-xs font-semibold text-text">Documents required</p>
            <BulletList items={university.applicationDocs} />
          </div>
        </Section>

        <Section title="English Requirements" subtitle="Minimum scores by test">
          <div className="space-y-2">
            {university.englishRequirements.map((req) => (
              <div
                key={req.test}
                className="flex items-center justify-between rounded-xl bg-background px-4 py-2.5"
              >
                <span className="flex items-center gap-2 text-[13px] font-semibold text-text">
                  <Languages size={14} className="text-primary" />
                  {req.test}
                </span>
                <span className="rounded-full bg-primarylight px-3 py-1 text-[12px] font-semibold text-primary">
                  {req.score}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-xl bg-background p-4 text-[13px]">
            <p className="flex items-center gap-2 font-semibold text-text">
              <CalendarDays size={14} className="text-primary" />
              Intakes & Deadlines
            </p>
            <ul className="mt-2 space-y-1.5">
              {university.deadlines.map((d) => (
                <li key={d.intake} className="flex items-center justify-between gap-3 text-[13px]">
                  <span className="text-mutedtext">{d.intake}</span>
                  <span className="font-semibold text-text">{d.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      </div>

      <Section title="Scholarships & Funding" subtitle={`Financial aid for international students ${unit}`}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {university.scholarships.map((s) => (
            <div key={s.name} className="rounded-2xl bg-primarylight p-4">
              <p className="text-[13px] font-semibold text-primary">{s.name}</p>
              <p className="mt-1 text-[13px] leading-6 text-text/80">{priceText(s.detail)}</p>
            </div>
          ))}
        </div>
      </Section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Section title="Housing & Campus Life" subtitle="Where you will live">
          <BulletList items={university.housing} />
          <p className="mt-3 rounded-xl bg-background p-3 text-[13px] text-mutedtext">
            {priceText(university.healthInsurance)}
          </p>
          <div className="mt-3">
            <p className="mb-2 text-xs font-semibold text-text">Practical opportunities</p>
            <BulletList items={university.internships} />
          </div>
        </Section>
        <Section title="International & F-1 Support" subtitle="Visa, I-20 and student services">
          <BulletList items={university.internationalInfo} />
          <div className="mt-3 rounded-xl border border-border bg-background p-4">
            <p className="text-xs font-semibold text-text">I-20 / Proof of financial support</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-6 text-mutedtext">
              {university.i20Info.map((info) => (
                <li key={info}>{priceText(info)}</li>
              ))}
            </ul>
          </div>
        </Section>
      </div>

      <GalleryStrip photos={gallery.slice(6, 9)} title="Around the City" />

      <Testimonials universityId={university.id} universityName={university.name} />

      <section className="flex flex-col items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-primary to-purple-600 p-5 text-center sm:flex-row sm:text-left sm:p-6">
        <div>
          <p className="text-[15px] font-semibold text-white">
            Like {university.name}?
          </p>
          <p className="mt-1 text-[12px] text-white/85">
            Save it to compare later or start your application research in Notes.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => navigate("/dashboard/saved")}
            className="h-11 cursor-pointer rounded-[20px] bg-white px-5 text-[13px] font-semibold text-primary transition hover:bg-primarylight"
          >
            Go to Saved
          </button>
          <a
            href={university.applyLink || university.website}
            target="_blank"
            rel="noreferrer"
            className="flex h-11 items-center rounded-[20px] border border-white/40 px-5 text-[13px] font-semibold text-white transition hover:bg-white/10"
          >
            Apply
          </a>
        </div>
      </section>
    </article>
  );
};

export default UniversityDetails;
