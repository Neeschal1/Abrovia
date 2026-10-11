import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Check, X, ArrowLeft, MapPin, Wallet, Briefcase, Globe } from "lucide-react";
import { getCountryById } from "../../../constants/countriesDetail";
import { CountryImage } from "./countriesHome";
import {
  BorderedButton,
  Description,
  NormalTags,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";

const CountryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeImg, setActiveImg] = useState(0);
  const country = getCountryById(id);

  if (!country) {
    return (
      <section className="w-full">
        <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <SubTitle text="Country not found" />
          <div className="mt-4 flex justify-center">
            <BorderedButton btnText="Back to Countries" navPath="/dashboard/countries" />
          </div>
        </div>
      </section>
    );
  }

  const facts = [
    { icon: MapPin, label: "Capital", value: country.facts.capital },
    { icon: Wallet, label: "Currency", value: country.facts.currency },
    { icon: Globe, label: "Language", value: country.facts.language },
    { icon: Briefcase, label: "Work rights", value: country.facts.workRights },
  ];

  return (
    <section className="w-full">
      <button
        type="button"
        onClick={() => navigate("/dashboard/countries")}
        className="flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium text-mutedtext transition hover:text-primary"
      >
        <ArrowLeft size={15} />
        Back to Countries
      </button>

      {/* Gallery */}
      <div className="mt-3 overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
        <div className="relative h-56 w-full sm:h-72 lg:h-96">
          <CountryImage
            key={activeImg}
            src={country.images[activeImg]}
            alt={`${country.name} photo ${activeImg + 1}`}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 sm:left-6">
            {/* <div className="flex items-center gap-2">
              <Tags tagText={`${country.flag} ${country.name}`} />
            </div> */}
            <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              Study in {country.name}
            </h1>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto p-3">
          {country.images.map((src, i) => (
            <button
              key={`${country.id}-${i}`}
              type="button"
              onClick={() => setActiveImg(i)}
              className={`h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                i === activeImg ? "border-primary" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <CountryImage
                src={src}
                alt={`${country.name} thumbnail ${i + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Overview */}
      <div className="mt-5 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        <Title text="Overview" />
        <div className="-mt-4">
          <SmallDescription text={country.overview} />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-[13px] text-mutedtext">
            Avg tuition <strong className="text-text">${country.facts.avgTuitionUSD.toLocaleString()}</strong>/yr
          </span>
          <span className="text-[13px] text-mutedtext">
            Living <strong className="text-text">${country.facts.avgLivingUSD.toLocaleString()}</strong>/yr
          </span>
        </div>
      </div>

      {/* Pros / cons */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SubTitle text="Why choose it" />
          <ul className="mt-3 flex flex-col gap-2.5">
            {country.pros.map((pro) => (
              <li key={pro} className="flex items-start gap-2 text-[13px] leading-6 text-text/85">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/10 text-success">
                  <Check size={12} strokeWidth={3} />
                </span>
                {pro}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SubTitle text="Watch out for" />
          <ul className="mt-3 flex flex-col gap-2.5">
            {country.cons.map((con) => (
              <li key={con} className="flex items-start gap-2 text-[13px] leading-6 text-text/85">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-error/10 text-error">
                  <X size={12} strokeWidth={3} />
                </span>
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Facts */}
      <div className="mt-5 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        <SubTitle text="Key facts" />
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3 rounded-xl bg-background p-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primarylight text-primary">
                <Icon size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-mutedtext">{label}</p>
                <p className="truncate text-[13px] font-semibold text-text">{value}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl bg-background p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-mutedtext">PR pathway</p>
          <p className="mt-0.5 text-[13px] font-semibold text-text">{country.facts.prPath}</p>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {country.intakes.map((intake) => (
            <NormalTags key={intake} tagText={intake} />
          ))}
        </div>
      </div>

      {/* Top universities */}
      <div className="mt-5 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        <SubTitle text="Top universities" />
        <div className="-mt-4">
          <SmallDescription text={`Leading institutions in ${country.name} — explore them in Universities.`} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {country.topUniversities.map((u) => (
            <span
              key={u}
              className="rounded-xl border border-border bg-background px-4 py-2 text-[13px] font-semibold text-text"
            >
              {u}
            </span>
          ))}
        </div>
        <div className="mt-5 max-w-xs">
          <BorderedButton btnText="Browse Universities" navPath="/dashboard/universities" />
        </div>
      </div>

      {/* Popular courses */}
      <div className="mt-5 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        <SubTitle text="Popular courses" />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {country.popularCourses.map((course) => (
            <NormalTags key={course} tagText={course} />
          ))}
        </div>
      </div>

      {/* Scholarships */}
      <div className="mt-5 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
        <SubTitle text="Scholarships" />
        <div className="mt-3 flex flex-col gap-2.5">
          {country.scholarships.map((s) => (
            <div
              key={s.name}
              className="flex flex-col gap-0.5 rounded-xl bg-background p-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-[13px] font-semibold text-text">{s.name}</p>
              <p className="text-[12px] font-bold text-success">{s.amount}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly budget + visa */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SubTitle text="Monthly budget (USD)" />
          <div className="mt-3 flex flex-col gap-2">
            {country.monthlyBudget.map((row) => (
              <div key={row.label} className="flex items-center justify-between text-[13px]">
                <span className="text-mutedtext">{row.label}</span>
                <strong className="text-text">${row.usd.toLocaleString()}</strong>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <SubTitle text="Student visa" />
          <div className="mt-3 flex flex-col gap-2 text-[13px]">
            <p className="text-mutedtext">
              Funds proof: <strong className="text-text">{country.visa.fundsProof}</strong>
            </p>
            <p className="text-mutedtext">
              Processing: <strong className="text-text">{country.visa.processingTime}</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountryDetails;
