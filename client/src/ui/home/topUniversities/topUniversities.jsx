import React from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Star } from "lucide-react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  PrimaryButton,
  Tags,
  TextualButton,
  Title,
} from "../../../components/componentsLayout";
import { getTopUniversities } from "./topUniversitiesData";

const TopUniversityCard = ({ university, onExplore }) => (
  <div
    onClick={onExplore}
    className="flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl bg-surface rounded-tr-[90px] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
  >
    <div className="relative h-48 w-full overflow-hidden rounded-tr-[90px] sm:h-52">
      <img
        src={university.image}
        alt={university.name}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 hover:scale-105"
      />
      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-primary backdrop-blur-sm">
        {university.countryFlag} {university.country}
      </span>
      <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-secondarydark backdrop-blur-sm">
        <Star size={11} />
        {university.rating}
      </span>
    </div>
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <Title text={university.name} />
      <div className="mt-1.5 flex items-center gap-1.5 text-[11px] text-mutedtext">
        <MapPin size={12} className="shrink-0" />
        <span className="truncate">
          {university.city || university.location} · {university.country}
        </span>
      </div>
      <div className="mt-2">
        <Description text={university.tagline} />
      </div>
      <div className="mt-auto pt-5">
        <PrimaryButton btnText="Explore" />
      </div>
    </div>
  </div>
);

const TopUniversities = () => {
  const navigate = useNavigate();
  const top = getTopUniversities(8);

  return (
    <section className="relative w-full overflow-hidden bg-primarylight px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Tags bgcolor="white" tagText="Highest Rated" />
          <div className="flex flex-col gap-mid sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
            <BlackHeading text="Top Universities," />
            <BlueHeading text="Handpicked" />
          </div>
          <div className="max-w-2xl">
            <Description centeralign="start" text="The world's most loved campuses, ranked by student ratings. Sign up free to explore all 300+ with live NPR pricing." />
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-7 xl:mt-16 xl:grid-cols-4 xl:gap-8">
          {top.map((university) => (
            <TopUniversityCard
              key={university.id}
              university={university}
              onExplore={() => navigate("/register")}
            />
          ))}
        </div>
        <div className="mt-10 flex flex-col lg:flex-row w-full items-center justify-end gap-mid">
          <Description text="Want the full list with filters?" />
          <TextualButton btnText="Create free account" />
        </div>
      </div>
    </section>
  );
};

export default TopUniversities;
