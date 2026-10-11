import { useNavigate } from "react-router-dom";
import {
  CountriesDetail,
  FALLBACK_COUNTRY_IMAGE,
} from "../../../constants/countriesDetail";
import {
  Description,
  PrimaryButton,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";

export const CountryImage = ({ src, alt, className }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    onError={(e) => {
      if (e.currentTarget.dataset.fbk) return;
      e.currentTarget.dataset.fbk = "1";
      e.currentTarget.src = FALLBACK_COUNTRY_IMAGE;
    }}
    className={className}
  />
);

const CountryCard = ({ country }) => {
  const navigate = useNavigate();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
      <div className="relative h-40 shrink-0 overflow-hidden">
        <CountryImage
          src={country.images[0]}
          alt={country.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-gray-900 backdrop-blur-sm">
          {country.flag} {country.name}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <SubTitle text={country.name} />
        <div className="-mt-4 flex flex-1">
          <SmallDescription text={country.tagline} />
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-mutedtext">
          <span>
            Avg tuition{" "}
            <strong className="text-text">
              ${country.facts.avgTuitionUSD.toLocaleString()}
            </strong>
            /yr
          </span>
          <span>
            Living{" "}
            <strong className="text-text">
              ${country.facts.avgLivingUSD.toLocaleString()}
            </strong>
            /yr
          </span>
        </div>
        <div className="mt-4">
          <PrimaryButton
            btnText="Explore"
            action={() => navigate(`/dashboard/countries/${country.id}`)}
          />
        </div>
      </div>
    </article>
  );
};

const CountriesHome = () => {
  return (
    <section className="w-full">
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Research Your" />
          <span className="text-2xl font-bold text-primary">
            Destination :)
          </span>
        </div>
        <div className="w-full lg:w-full -mt-6">
          <SmallDescription text="Compare the world's top study-abroad destinations — costs, work rights, pros and cons — then dive into the full guide for each country." />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {CountriesDetail.map((country) => (
          <CountryCard key={country.id} country={country} />
        ))}
      </div>
    </section>
  );
};

export default CountriesHome;
