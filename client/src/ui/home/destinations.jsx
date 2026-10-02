import React from "react";
import { Tags, BlackHeading, BlueHeading, Description, Title } from "../../components/componentsLayout";
import { DestinationsData } from "../../constants/DestinationData";

const ArrowRight = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const DestinationCard = ({ name, description, image, link }) => (
  <div className="flex flex-col overflow-hidden rounded-3xl bg-white rounded-tr-6xl">
    <div className="h-55 w-full overflow-hidden rounded-tr-[90px]">
      <img
        src={image}
        alt={name}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    </div>
    <div className="flex flex-1 flex-col p-6">
        <Title text={name} />
      {/* <h3 className="text-xl font-bold text-slate-900">{name}</h3> */}
      <Description text={description} />
      <a
        href={link}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1a73e8] py-3.5 font-semibold text-white shadow-[0_8px_20px_rgba(26,115,232,0.3)] transition hover:bg-[#1560c4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a73e8]"
      >
        Explore
        <ArrowRight size={18} />
      </a>
    </div>
  </div>
);

const Destinations = () => {
  return (
    <section className="relative w-full overflow-hidden bg-background p-screen">
      <div className="relative z-10">
        <Tags tagText="Popular Destinations" />
        <div className="flex flex-row gap-mid">
            <BlackHeading text="Choose Your" />
            <BlueHeading text="Future Arena" />
        </div>
        <Description text="Explore the world's top destinations for your next academic adventure." />

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {DestinationsData.map((item) => (
            <DestinationCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;