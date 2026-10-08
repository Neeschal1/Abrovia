import { useNavigate } from "react-router-dom";
import { ArrowRight, BadgeCheck, Globe2, GraduationCap, Wallet } from "lucide-react";
import { UniversityDataStatic } from "../../../constants/UniversityDataStatic";

const Spotlight = () => {
  const navigate = useNavigate();
  const countryCount = new Set(UniversityDataStatic.map((u) => u.country)).size;

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-[#4a3df0] to-purple-600 shadow-sm">
      {/* glow blobs */}
      <div className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-white/15 blur-3xl" />
      <div className="absolute -bottom-16 left-1/4 h-40 w-40 rounded-full bg-secondary/30 blur-3xl" />

      <div className="relative grid items-center gap-6 p-5 sm:p-6 lg:grid-cols-2 lg:p-8">
        {/* Copy */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
            <Globe2 size={12} />
            Global Spotlight
          </span>
          <h2 className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl">
            See the world,
            <br />
            study anywhere.
          </h2>
          <p className="mt-2 w-full text-[13px] leading-6 text-white/85 lg:w-[80%]">
            {UniversityDataStatic.length}+ universities across {countryCount}+ countries —
            every tuition shown in USD with Nepali Rupees, so you can plan with confidence.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              <GraduationCap size={13} />
              {UniversityDataStatic.length}+ universities
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              <Globe2 size={13} />
              {countryCount}+ countries
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm">
              <Wallet size={13} />
              USD · NPR pricing
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => navigate("/dashboard/universities")}
              className="group flex h-11 cursor-pointer items-center gap-2 rounded-[20px] bg-white px-5 text-[13px] font-semibold text-primary shadow-sm transition hover:bg-primarylight"
            >
              Explore Universities
              <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => navigate("/dashboard/saved")}
              className="flex h-11 cursor-pointer items-center rounded-[20px] border border-white/40 px-5 text-[13px] font-semibold text-white transition hover:bg-white/10"
            >
              View Saved
            </button>
          </div>
        </div>

        {/* Pictorial collage */}
        <div className="relative">
          <div className="grid grid-cols-5 gap-2.5">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
              alt="University campus"
              loading="lazy"
              className="col-span-3 h-52 w-full rounded-2xl object-cover shadow-lg sm:h-60"
            />
            <div className="col-span-2 flex flex-col gap-2.5">
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=500&q=80"
                alt="Historic university building"
                loading="lazy"
                className="h-24 w-full rounded-2xl object-cover shadow-lg sm:h-28"
              />
              <img
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=500&q=80"
                alt="Students studying in library"
                loading="lazy"
                className="h-24 w-full flex-1 rounded-2xl object-cover shadow-lg sm:h-28"
              />
            </div>
          </div>
          <div className="absolute -bottom-3 left-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-success shadow-md">
            <BadgeCheck size={13} />
            96% top match this week
          </div>
          <div className="absolute -top-3 right-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-secondarydark shadow-md">
            <Wallet size={13} />
            Fees in Rs too
          </div>
        </div>
      </div>
    </section>
  );
};

export default Spotlight;
