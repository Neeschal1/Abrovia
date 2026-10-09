import React, { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../../components/componentsLayout";
import { buildFieldGroups } from "./studyFieldsData";
import { useReveal } from "../animations/useReveal";
import { handleImgError } from "../animations/images";

const FieldGroupCard = ({ group, index, onExplore }) => (
  <div
    data-reveal
    data-delay={(index % 4) * 0.1}
    onClick={onExplore}
    className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
  >
    <div className="relative h-44 overflow-hidden">
      <img
        src={group.image}
        alt={group.name}
        loading="lazy"
        onError={handleImgError}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />
      <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/95 text-primary shadow-md">
        <group.icon size={19} />
      </span>
      <span className="absolute bottom-3 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100">
        <ArrowUpRight size={15} />
      </span>
      <div className="absolute bottom-3 left-4 right-16">
        <h3 className="text-[16px] font-bold leading-tight text-white">
          {group.name}
        </h3>
        <p className="mt-0.5 text-[11px] font-medium text-white/80">
          {group.fields.length} fields to explore
        </p>
      </div>
    </div>
    <div className="flex flex-wrap gap-1.5 p-4 sm:p-5">
      {group.fields.slice(0, 4).map((field) => (
        <span
          key={field}
          className="rounded-full bg-background px-2.5 py-1 text-[10px] font-medium text-mutedtext ring-1 ring-border transition-colors group-hover:text-text"
        >
          {field}
        </span>
      ))}
      {group.fields.length > 4 && (
        <span className="rounded-full bg-primarylight px-2.5 py-1 text-[10px] font-semibold text-primary">
          +{group.fields.length - 4} more
        </span>
      )}
    </div>
  </div>
);

const StudyFields = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  useReveal(ref);
  const groups = buildFieldGroups();

  return (
    <section
      ref={ref}
      className="relative w-full flex flex-col overflow-hidden bg-primarylight px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16"
    >
      <div className="pointer-events-none absolute flex flex-col -right-24 top-16 h-72 w-72 rounded-full bg-tertiary/60 blur-3xl" />
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="flex flex-col items-start w-full justify-start grid-cols-1 gap-10 lg:grid-cols-[0.8fr_2fr] lg:items-start lg:gap-12 xl:grid-cols-[0.75fr_2fr] xl:gap-16">
          <div
            data-reveal
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <Tags bgcolor="background" tagText="Fields Of Study" />

            <div className="mt-2 flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center lg:items-start lg:justify-start">
              <BlackHeading text="120+ Fields," />
              <BlueHeading text="One Passion" />
            </div>

            <div className="w-full max-w-xl">
              <Description text="From AI to aviation, pick the field that feels like you — then find who teaches it best." />
            </div>
          </div>

          {/* Right: Field Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-2 xl:grid-cols-4">
            {groups.map((group, index) => (
              <FieldGroupCard
                key={group.name}
                group={group}
                index={index}
                onExplore={() => navigate("/authentication")}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudyFields;
