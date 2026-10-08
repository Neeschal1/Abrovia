import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Flame, GraduationCap } from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";
import { formatDualCurrency, useExchangeRate } from "../../../utils/currency";
import {
  SmallDescription,
  SmallTextualButton,
  SubTitle,
} from "../../../components/componentsLayout";

/* Eye-catchy infinite marquee of trending study countries, derived live
   from the catalogue. Pauses on hover. */
const CountryMarquee = () => {
  const navigate = useNavigate();
  const { rate } = useExchangeRate();

  const countries = useMemo(() => {
    const map = new Map();
    UniversityDataStatic.forEach((u) => {
      const entry = map.get(u.country) || {
        country: u.country,
        flag: u.countryFlag,
        count: 0,
        minTuition: Infinity,
      };
      entry.count += 1;
      if (Number.isFinite(u.tuitionUSD)) {
        entry.minTuition = Math.min(entry.minTuition, u.tuitionUSD);
      }
      map.set(u.country, entry);
    });
    return [...map.values()].sort((a, b) => b.count - a.count);
  }, []);

  const loop = [...countries, ...countries];

  return (
    <section className="space-y-4 overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary/15 text-secondarydark">
              <Flame size={16} />
            </span>
            <SubTitle text="Trending Destinations" />
          </div>
          <div className="flex items-start -mt-4">
            <SmallDescription text="Where Abrovia students are headed — hover to pause and tap to explore" />
          </div>
        </div>
        <SmallTextualButton reference="/dashboard/universities" btnText="Explore all" />
      </div>

      <div className="marquee-hover relative -mx-5 overflow-hidden sm:-mx-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-surface to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-surface to-transparent" />
        <div className="animate-marquee flex w-max gap-3 px-5">
          {loop.map((c, i) => (
            <button
              key={`${c.country}-${i}`}
              type="button"
              onClick={() => navigate("/dashboard/universities")}
              className="flex w-60 shrink-0 cursor-pointer items-center gap-3 rounded-2xl border border-border bg-background p-3 text-left transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="text-3xl">{c.flag}</span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold text-text">
                  {c.country}
                </span>
                <span className="mt-0.5 flex items-center gap-1 text-[11px] text-mutedtext">
                  <GraduationCap size={12} className="shrink-0 text-primary" />
                  {c.count} universities
                </span>
                <span className="mt-0.5 block truncate text-[11px] font-medium text-success">
                  from{" "}
                  {Number.isFinite(c.minTuition)
                    ? formatDualCurrency(c.minTuition, rate)
                    : "—"}
                  /yr
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountryMarquee;
