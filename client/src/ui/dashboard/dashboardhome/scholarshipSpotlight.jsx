import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Award, BadgeDollarSign, MapPin } from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";
import { extractUSD, formatDualCurrency, useExchangeRate } from "../../../utils/currency";
import {
  BorderedButton,
  SmallDescription,
  SubTitle,
} from "../../../components/componentsLayout";

/* Top-value scholarships across the catalogue with dual USD · NPR figures. */
const ScholarshipSpotlight = () => {
  const navigate = useNavigate();
  const { rate } = useExchangeRate();

  const top = useMemo(() => {
    const all = [];
    UniversityDataStatic.forEach((u) => {
      (u.scholarships || []).forEach((s) => {
        const usd = extractUSD(s.detail);
        if (usd) all.push({ ...s, usd, university: u, id: u.id });
      });
    });
    return all.sort((a, b) => b.usd - a.usd).slice(0, 4);
  }, []);

  const biggest = top[0]?.usd ?? 0;

  return (
    <section className="relative space-y-4 overflow-hidden rounded-2xl border border-secondary/30 bg-gradient-to-br from-secondary/10 via-surface to-surface p-5 shadow-sm sm:p-6">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-secondary/20 blur-3xl" />
      <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary text-white">
              <Award size={16} />
            </span>
            <SubTitle text="Scholarships Worth Chasing" />
          </div>
          <div className="flex items-start -mt-4">
            <SmallDescription
              text={
                biggest
                  ? `Merit awards up to ${formatDualCurrency(biggest, rate)} a year — all shown in dollars and rupees.`
                  : "Merit awards across the globe — all shown in dollars and rupees."
              }
            />
          </div>
        </div>
        <div className="shrink-0">
          <BorderedButton btnText="Find Universities" navPath="/dashboard/universities" />
        </div>
      </div>

      <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {top.map((s) => (
          <button
            key={`${s.id}-${s.name}`}
            type="button"
            onClick={() => navigate(`/dashboard/universities/${s.id}`)}
            className="group cursor-pointer rounded-2xl border border-border bg-surface p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-secondary/50 hover:shadow-md"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/15 text-secondarydark">
              <BadgeDollarSign size={17} />
            </span>
            <p className="mt-2.5 line-clamp-2 min-h-10 text-[13px] font-semibold leading-5 text-text">
              {s.name}
            </p>
            <p className="mt-1 text-xl font-bold text-secondarydark">
              {formatDualCurrency(s.usd, rate)}
            </p>
            <p className="text-[11px] text-mutedtext">per year · renewable</p>
            <p className="mt-2 flex items-center gap-1 truncate border-t border-border pt-2 text-[11px] text-mutedtext">
              <MapPin size={11} className="shrink-0" />
              {s.university.name}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};

export default ScholarshipSpotlight;
