import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BadgeCheck, MapPin } from "lucide-react";
import { getMatches } from "../../../services/matches/matchesApi";
import { matchImageFor, MatchImage, readMatchRecord } from "./matchShared";
import {
  BorderedButton,
  Description,
  NormalTags,
  SmallDescription,
  SubTitle,
  Title,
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
            {typeof it === "string" ? it : JSON.stringify(it)}
          </li>
        ))}
      </ul>
    </section>
  );
};

const kvText = (v) => {
  if (v === null || v === undefined || v === "") return "";
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return v.map((x) => (typeof x === "object" ? JSON.stringify(x) : String(x))).join(" · ");
  return Object.entries(v)
    .map(([k, val]) => `${k}: ${typeof val === "object" ? JSON.stringify(val) : val}`)
    .join(" · ");
};

const MatchDetails = () => {
  const { idx } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    getMatches().then(({ status, data }) => {
      if (!active) return;
      const found = status === 200 ? (data?.data || []) : [];
      const pick = found.find((m) => String(m.index) === String(idx));
      if (pick) setItem(pick);
      else setFailed(true);
    });
    return () => {
      active = false;
    };
  }, [idx]);

  if (failed) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <Title text="Match not found" />
          <SmallDescription text="This match is no longer in your list." />
          <div className="mt-4 flex justify-center">
            <BorderedButton btnText="Back to Matches" navPath="/dashboard/matches" />
          </div>
        </div>
      </section>
    );
  }

  if (!item) {
    return (
      <div className="flex flex-col gap-5">
        <div className="h-72 animate-pulse rounded-3xl border border-border bg-surface" />
        <div className="h-44 animate-pulse rounded-2xl border border-border bg-surface" />
      </div>
    );
  }

  const uni = readMatchRecord(item.university);

  return (
    <article className="flex w-full flex-col gap-5">
      <button
        type="button"
        onClick={() => navigate("/dashboard/matches")}
        className="flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium text-mutedtext transition hover:text-primary"
      >
        <ArrowLeft size={15} />
        Back to Matches
      </button>

      {/* Hero in arena style */}
      <div className="overflow-hidden rounded-3xl rounded-tr-[90px] bg-surface shadow-sm">
        <div className="relative h-60 w-full overflow-hidden rounded-tr-[90px] sm:h-80">
          <MatchImage
            src={matchImageFor(item.index)}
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
            <span className="flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-success backdrop-blur-sm">
              <BadgeCheck size={13} />
              {item.similarity_percent}% Match
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex flex-wrap gap-1.5">
            {uni.duration.slice(0, 3).map((d, i) => (
              <NormalTags key={i} tagText={d} />
            ))}
            {uni.tuition.slice(0, 2).map((t, i) => (
              <NormalTags key={`t-${i}`} tagText={t} />
            ))}
          </div>
          {uni.link ? (
            <a
              href={uni.link}
              target="_blank"
              rel="noreferrer"
              className="flex h-11 shrink-0 items-center gap-2 rounded-[20px] bg-primary px-5 text-[13px] font-semibold text-white transition hover:bg-primarydark"
            >
              Official page ↗
            </a>
          ) : null}
        </div>
      </div>

      {/* Costs */}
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

      <ListSection title="Available courses" subtitle="Programs this match was scored against" items={uni.courses} />
      <ListSection title="Admission requirements" items={uni.admission} />
      {uni.gpa && (
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SubTitle text="Academic & GPA requirements" />
          <p className="mt-2 text-sm leading-7 text-text/80">{kvText(uni.gpa)}</p>
        </section>
      )}
      {uni.language && (
        <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SubTitle text="Language & test requirements" />
          <p className="mt-2 text-sm leading-7 text-text/80">{kvText(uni.language)}</p>
          {uni.tests.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {uni.tests.map((t, i) => (
                <NormalTags key={i} tagText={t} />
              ))}
            </div>
          )}
        </section>
      )}
      <ListSection title="Documents needed" items={uni.documents} />
      <ListSection title="Deadlines & intakes" items={uni.deadlines} />
      <ListSection title="Scholarships & aid" items={uni.scholarships} />
      <ListSection title="Opportunities" items={uni.opportunities} />
      <ListSection title="Housing" items={uni.housing} />

      <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        <Description text="Scores blend destination, field, budget, GPA and test fit with your profile data." />
      </div>
    </article>
  );
};

export default MatchDetails;
