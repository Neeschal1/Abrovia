import React from "react";
import { useNavigate } from "react-router-dom";
import {
  BlackHeading,
  BlueHeading,
  Description,
  Tags,
} from "../../../components/componentsLayout";
import { buildFieldGroups } from "./studyFieldsData";

const FieldGroupCard = ({ group, onExplore }) => (
  <div
    onClick={onExplore}
    className="flex h-full cursor-pointer flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:p-7"
  >
    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${group.tint}`}>
      <group.icon size={22} />
    </span>
    <h3 className="mt-4 text-[16px] font-bold text-text">{group.name}</h3>
    <p className="mt-1 text-[12px] font-medium text-mutedtext">
      {group.fields.length} fields to explore
    </p>
    <div className="mt-3 flex flex-wrap gap-1.5">
      {group.fields.slice(0, 5).map((field) => (
        <span
          key={field}
          className="rounded-full bg-background px-2.5 py-1 text-[10px] font-medium text-mutedtext ring-1 ring-border"
        >
          {field}
        </span>
      ))}
      {group.fields.length > 5 && (
        <span className="rounded-full bg-primarylight px-2.5 py-1 text-[10px] font-semibold text-primary">
          +{group.fields.length - 5} more
        </span>
      )}
    </div>
  </div>
);

const StudyFields = () => {
  const navigate = useNavigate();
  const groups = buildFieldGroups();

  return (
    <section className="relative w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="flex flex-col items-center text-center">
          <Tags tagText="Fields Of Study" />
          <div className="flex flex-col items-center gap-mid sm:flex-row sm:flex-wrap sm:justify-center">
            <BlackHeading text="120+ Fields," />
            <BlueHeading text="One Passion" />
          </div>
          <div className="max-w-2xl">
            <Description text="From AI to aviation, pick the field that feels like you — then find who teaches it best." />
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-4 lg:gap-7">
          {groups.map((group) => (
            <FieldGroupCard
              key={group.name}
              group={group}
              onExplore={() => navigate("/register")}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudyFields;
