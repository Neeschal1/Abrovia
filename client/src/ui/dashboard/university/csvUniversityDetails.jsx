import { ArrowLeft, BadgeCheck, Heart, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { MatchImage, matchImageFor, readMatchRecord } from "../matches/matchShared";
import {
  Description,
  NormalTags,
  SmallDescription,
  SubTitle,
} from "../../../components/componentsLayout";

const KV = ({ label, value }) => (
  <div className="rounded-xl bg-background p-3.5">
    <p className="text-[11px] font-semibold uppercase tracking-wide text-mutedtext">{label}</p>
    <p className="mt-0.5 text-[13px] font-semibold leading-6 text-text">{value}</p>
  </div>
);

const ListSection = ({ title, subtitle, items }) => {
  if (!items || items.length === 0) return null;
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      <SubTitle text={title} />
      {subtitle && (
        <div className="-mt-4">
          <SmallDescription text={subtitle} />
        </div>
      )}
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-start gap-2 text-[13px] leading-6 text-text/85">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {it}
          </li>
        ))}
      </ul>
    </section>
  );
};

// Full detail view for a server CSV university record, in the same arena
// style as the static university details.
const CsvUniversityDetails = ({
  record,
  imageIndex = 0,
  badge = null,
  backTo = "/dashboard/universities",
  backLabel = "Back to Universities",
  saved = false,
  onToggleSave = null,
}) => {
  const navigate = useNavigate();
  const uni = readMatchRecord(record);

  return (
    <article className="flex w-full flex-col gap-5">
      <button
        type="button"
        onClick={() => navigate(backTo)}
        className="flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium text-mutedtext transition hover:text-primary"
      >
        <ArrowLeft size={15} />
        {backLabel}
      </button>

      {/* Hero in arena style */}
      <div className="overflow-hidden rounded-3xl rounded-tr-[90px] bg-surface shadow-sm">
        <div className="relative h-60 w-full overflow-hidden rounded-tr-[90px] sm:h-80">
          <MatchImage
            src={uni.image || matchImageFor(imageIndex)}
            alt={uni.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                {uni.name}
              </h1>
              {uni.location && (
                <p className="mt-1 flex items-center gap-1.5 text-[12px] text-white/85">
                  <MapPin size={13} />
                  {uni.location}
                </p>
              )}
            </div>
            {badge && (
              <span className="flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-success backdrop-blur-sm">
                <BadgeCheck size={13} />
                {badge}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="w-full lg:w-[80%]">
            <div className="flex flex-wrap items-center gap-2">
              {uni.country && <NormalTags tagText={uni.country} />}
              {uni.rating !== null && uni.rating !== undefined && (
                <NormalTags tagText={`★ ${uni.rating}`} />
              )}
              {uni.duration.slice(0, 2).map((d, i) => (
                <NormalTags key={i} tagText={d} />
              ))}
            </div>
            {uni.tagline && (
              <p className="mt-2 text-[13px] leading-6 text-mutedtext">{uni.tagline}</p>
            )}
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {onToggleSave && (
              <button
                type="button"
                onClick={onToggleSave}
                className={`flex h-11 cursor-pointer items-center gap-2 rounded-[20px] border px-5 text-[13px] font-semibold transition-all duration-200 ${
                  saved
                    ? "border-error bg-error text-white hover:opacity-90"
                    : "border-border bg-surface text-text hover:border-error hover:text-error"
                }`}
              >
                <Heart size={15} fill={saved ? "currentColor" : "none"} />
                {saved ? "Saved" : "Save"}
              </button>
            )}
            {uni.link ? (
              <a
                href={uni.link}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 items-center gap-2 rounded-[20px] bg-primary px-5 text-[13px] font-semibold text-white transition hover:bg-primarydark"
              >
                Official page ↗
              </a>
            ) : null}
          </div>
        </div>
      </div>

      {(uni.tuition.length > 0 || uni.living) && (
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SubTitle text="Costs" />
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {uni.tuition.map((t, i) => (
              <KV key={i} label={i === 0 ? "Tuition" : "Tuition (cont.)"} value={t} />
            ))}
            {uni.living && <KV label="Living expenses" value={uni.living} />}
          </div>
        </section>
      )}

      {uni.description && (
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SubTitle text="Overview" />
          <p className="mt-2 text-sm leading-7 text-text/80">{uni.description}</p>
        </section>
      )}

      <ListSection title="Available courses" subtitle="Programs offered at this university" items={uni.courses} />
      <ListSection title="Admission requirements" items={uni.admission} />
      <ListSection title="Academic & GPA requirements" items={uni.gpa} />
      <ListSection title="Language & test requirements" items={[...uni.language, ...uni.tests]} />
      <ListSection title="Documents needed" items={uni.documents} />
      <ListSection title="Deadlines & intakes" items={uni.deadlines} />
      <ListSection title="Scholarships & aid" items={uni.scholarships} />
      <ListSection title="Opportunities" items={uni.opportunities} />
      <ListSection title="Housing" items={uni.housing} />

      <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        <Description text="Data served live from the university catalog." />
      </div>
    </article>
  );
};

export default CsvUniversityDetails;
