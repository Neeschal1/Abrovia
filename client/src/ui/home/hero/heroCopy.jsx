import {
  BlackHeading,
  BlueHeading,
  Description,
  PrimaryButton,
  Tags,
} from "../../../components/componentsLayout";

const TRUST_POINTS = ["Verified Universities", "Expert Guidance"];

const HeroCopy = () => {
  return (
    <div className="relative z-20 mx-auto max-w-162.5 text-center lg:mx-0 lg:text-left">
      <h1 className="sr-only">Abrovia — Your Study Abroad Partner</h1>
      <Tags bgcolor="primarylight" tagText="Study Abroad • Build Your Future" />
      <div>
        <BlackHeading text="Your Global" />
        <BlackHeading text="Education Goals" />
        <BlueHeading text="Start Here" />
      </div>
      <div className="mx-auto mt-4 max-w-145 lg:mx-0">
        <Description text="Discover the right universities, explore programs, understand admission requirements, find scholarships, and connect with trusted professionals — all in one place." />
      </div>
      <div className="mt-8 lg:w-1/4 flex flex-col justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
        <PrimaryButton navPath="/authentication" btnText="Continue" />
      </div>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[11px] font-medium text-mutedtext lg:justify-start">
        {TRUST_POINTS.map((point, index) => (
          <div key={point} className="flex items-center gap-2">
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full ${
                index === 0
                  ? "bg-green-50 text-success"
                  : "bg-primarylight text-primary"
              }`}
            >
              ✓
            </span>
            {point}
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroCopy;
