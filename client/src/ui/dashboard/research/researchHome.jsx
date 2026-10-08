import { useNavigate } from "react-router-dom";
import { ArrowRight, Calculator, GitCompareArrows, Stamp } from "lucide-react";
import {
  Description,
  SmallDescription,
  SubTitle,
  Tags,
  Title,
} from "../../../components/componentsLayout";

const UPCOMING = [
  {
    icon: GitCompareArrows,
    title: "University Compare",
    description: "Side-by-side tuition, deadlines and outcomes.",
  },
  {
    icon: Calculator,
    title: "Cost Calculator",
    description: "Four-year budgets in USD and NPR instantly.",
  },
  {
    icon: Stamp,
    title: "Visa Guides",
    description: "Step-by-step F-1 and permit walkthroughs.",
  },
];

const ResearchHome = () => {
  const navigate = useNavigate();

  return (
    <section className="w-full">
      <div className="flex flex-col items-start gap-2">
        <Tags tagText="Research" />
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Deep" />
          <span className="text-2xl font-bold text-primary">Research :)</span>
        </div>
        <div className="w-full lg:w-[80%]">
          <Description text="Compare universities, estimate total costs and master the visa process — powerful research tools are on the way." />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {UPCOMING.map((item) => (
          <div
            key={item.title}
            className="flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primarylight text-primary">
              <item.icon size={20} />
            </span>
            <h3 className="mt-3 text-[15px] font-bold text-text">{item.title}</h3>
            <p className="mt-1 flex-1 text-[13px] leading-6 text-mutedtext">
              {item.description}
            </p>
            <span className="mt-3 w-fit rounded-full bg-secondary/10 px-2.5 py-1 text-[10px] font-semibold text-secondarydark">
              Coming soon
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-primarylight p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex -mt-4 flex-col">
          <SmallDescription
            size={16}
            color="text"
            text="Meanwhile, keep exploring universities"
          />
          <div className="flex -mt-4">
            <SmallDescription text="Three hundred plus options with live NPR pricing." />
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate("/dashboard/universities")}
          className="group flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[20px] bg-primary px-6 text-[13px] font-semibold text-white transition hover:bg-primarydark"
        >
          Browse Universities
          <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      <div className="mt-6">
        <SubTitle text="How research will work" />
        <div className="-mt-4">
          <SmallDescription text="Shortlist in Explore, compare here, then track everything in Applications." />
        </div>
      </div>
    </section>
  );
};

export default ResearchHome;
