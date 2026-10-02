import React from "react";
import {
  Tags,
  BlackHeading,
  BlueHeading,
  Description,
  Title,
  BorderedButton,
  PrimaryButton,
  TextualButton,
} from "../../components/componentsLayout";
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
  <div className="flex h-full flex-col overflow-hidden rounded-3xl bg-white rounded-tr-[90px] shadow-sm">
    {/* Image */}
    <div className="h-48 w-full overflow-hidden rounded-tr-[90px] sm:h-52 lg:h-55">
      <img
        src={image}
        alt={name}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 hover:scale-105"
      />
    </div>

    {/* Content */}
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <Title text={name} />

      <div className="mt-2">
        <Description text={description} />
      </div>
      <div className="mt-6 flex w-full items-center justify-center gap-1">
        <PrimaryButton btnText="Explore" />
      </div>
    </div>
  </div>
);

const Destinations = () => {
  return (
    <section className="relative w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        {/* Section heading */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Tags tagText="Popular Destinations" />

          <div className="flex flex-col gap-mid sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
            <BlackHeading text="Choose Your" />
            <BlueHeading text="Future Arena :)" />
          </div>

          <div className="max-w-2xl">
            <Description text="Explore the world's top destinations for your next academic adventure." />
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-7 xl:mt-16 xl:grid-cols-4 xl:gap-8">
          {DestinationsData.map((item) => (
            <DestinationCard key={item.id} {...item} />
          ))}
        </div>
        <div className="mt-10 flex flex-col lg:flex-row w-full items-center justify-end gap-mid">
          <Description text="Wanna see more options?" />
          <TextualButton btnText="View all destinations" />
        </div>
      </div>
    </section>
  );
};

export default Destinations;
