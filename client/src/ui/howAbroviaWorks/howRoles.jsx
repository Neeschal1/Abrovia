import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Building2, GraduationCap, Headset } from "lucide-react";
import { useReveal } from "../home/animations/useReveal";
import { handleImgError, unsplash } from "../home/animations/images";

const ROLES = [
  {
    icon: GraduationCap,
    tint: "bg-primarylight text-primary",
    title: "For Students",
    description: "Free research, matching, tracking and alerts from profile to visa.",
    image: "photo-1523240795612-9a054b0db644",
    imageAlt: "Student on a university campus",
    cta: "Join Free",
  },
  {
    icon: Headset,
    tint: "bg-[#E9FAF3] text-success",
    title: "For Counsellors",
    description: "Guide students with verified data, shared shortlists and WhatsApp tools.",
    image: "photo-1600880292203-757bb62b4baf",
    imageAlt: "Counsellor supporting a student",
    cta: "Talk To Us",
  },
  {
    icon: Building2,
    tint: "bg-tertiary text-secondarydark",
    title: "For Universities",
    description: "Showcase programs to motivated Nepali applicants with real intent.",
    image: "photo-1562774053-701939374585",
    imageAlt: "University campus building",
    cta: "Partner Up",
  },
];

const HowRoles = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section ref={ref} className="w-full bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="mt-0 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {ROLES.map((role, index) => (
            <div
              key={role.title}
              data-reveal
              data-delay={(index % 3) * 0.12}
              className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              onClick={() => navigate("/authentication")}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={unsplash(role.image, 800)}
                  alt={role.imageAlt}
                  loading="lazy"
                  onError={handleImgError}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
                <span className={`absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/95 shadow-md ${role.tint.split(" ")[1]}`}>
                  <role.icon size={19} />
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-[16px] font-bold text-text">{role.title}</h3>
                <p className="mt-2 flex-1 text-[13px] leading-6 text-mutedtext">
                  {role.description}
                </p>
                <span className="mt-4 flex items-center gap-1.5 text-[13px] font-semibold text-primary">
                  {role.cta}
                  <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowRoles;
