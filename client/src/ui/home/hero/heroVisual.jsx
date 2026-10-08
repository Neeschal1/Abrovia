import HeroImage from "../../../assets/images/heroGirl.png";

const FLOATING_CARDS = [
  {
    id: "students",
    position: "absolute right-0 top-[18%] z-20 hidden w-47.5 rounded-2xl bg-surface p-4 shadow-[0_15px_45px_rgba(17,24,39,0.08)] sm:block lg:right-2.5 xl:right-0",
    tile: "mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primarylight text-primary",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: "50K+",
    titleSize: "text-[21px] font-bold text-text",
    description: "Students building their global future",
  },
  {
    id: "guidance",
    position: "absolute bottom-[25%] right-0 z-20 hidden w-52.5 rounded-2xl bg-surface p-4 shadow-[0_15px_45px_rgba(17,24,39,0.08)] md:block lg:right-5 xl:right-0",
    tile: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF4DF] text-secondary",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M2 10 12 5l10 5-10 5L2 10Z" />
        <path d="M6 12v5c3 2 9 2 12 0v-5" />
        <path d="M22 10v6" />
      </svg>
    ),
    title: "Expert Guidance",
    titleSize: "text-[13px] font-semibold text-text",
    description: "From university selection to visa support",
  },
  {
    id: "trusted",
    position: "absolute bottom-[7%] left-[0%] z-20 hidden w-50 rounded-2xl border border-border bg-surface p-4 shadow-[0_15px_45px_rgba(17,24,39,0.08)] sm:block lg:left-2.5",
    tile: "flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9FAF3] text-success",
    icon: (
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <path d="M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: "Trusted & Verified",
    titleSize: "text-[13px] font-semibold text-text",
    description: "Genuine universities",
  },
];

const HeroVisual = () => {
  return (
    <div className="relative min-h-0 lg:min-h-[calc(100vh-80px)]">
      <div className="absolute left-1/2 top-[8%] hidden h-105 w-105 -translate-x-1/2 rounded-full bg-secondary lg:block sm:lg:h-125 sm:lg:w-125 lg:h-160 lg:w-160" />
      <div className="absolute bottom-[10%] left-[5%] hidden h-40 w-40 rounded-full bg-secondary lg:block sm:h-60 sm:w-60" />
      <div className="absolute bottom-0 left-1/2 z-10 hidden h-full w-full max-w-180 -translate-x-1/2 lg:block">
        <img
          src={HeroImage}
          alt="Student planning to study abroad"
          className="absolute bottom-0 left-1/2 h-full w-full -translate-x-1/2 object-contain object-bottom drop-shadow-[0_20px_30px_rgba(17,24,39,0.12)]"
        />
      </div>
      <div className="absolute right-[15%] top-[8%] z-10 hidden rotate-25 sm:block">
        <span className="mb-2 block h-7 w-2 rounded-full bg-secondary" />
        <span className="ml-3 block h-5 w-2 rounded-full bg-secondary" />
        <span className="ml-5 block h-3 w-2 rounded-full bg-secondary" />
      </div>
      {FLOATING_CARDS.map((card) => (
        <div key={card.id} className={card.position}>
          <div className="flex items-center gap-3">
            <div className={card.tile}>{card.icon}</div>
            <div>
              <p className={card.titleSize}>{card.title}</p>
              <p className="mt-1 text-[10px] leading-normal text-mutedtext">
                {card.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HeroVisual;
