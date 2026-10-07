import { useState } from "react";
import {
  ArrowUpRight,
  GraduationCap,
  Clock3,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { SmallTextualButton } from "../../../components/componentsLayout";

const ProgramsData = [
  {
    id: 1,
    programName: "Computer Science",
    degree: "MS / MSc",
    duration: "1–2 Years",
    description:
      "Build advanced skills in software development, AI, systems, and emerging technologies.",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    programName: "Business Administration",
    degree: "MBA",
    duration: "1–2 Years",
    description:
      "Develop leadership, strategy, finance, and management skills for global business careers.",
    category: "Business",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    programName: "Data Science",
    degree: "MS / MSc",
    duration: "1–2 Years",
    description:
      "Learn data analytics, machine learning, statistics, and data-driven decision making.",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    programName: "Artificial Intelligence",
    degree: "MS / MSc",
    duration: "1–2 Years",
    description:
      "Explore machine learning, generative AI, intelligent systems, and modern AI applications.",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 5,
    programName: "Information Technology",
    degree: "MS / MSc",
    duration: "1–2 Years",
    description:
      "Develop practical expertise in cloud computing, cybersecurity, networks, and IT systems.",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 6,
    programName: "Cybersecurity",
    degree: "MS / MSc",
    duration: "1–2 Years",
    description:
      "Learn how to protect systems, networks, applications, and data from evolving threats.",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 7,
    programName: "Mechanical Engineering",
    degree: "MS / MSc",
    duration: "1–2 Years",
    description:
      "Advance your knowledge of engineering design, manufacturing, robotics, and automation.",
    category: "Engineering",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 8,
    programName: "Public Health",
    degree: "MPH",
    duration: "1–2 Years",
    description:
      "Study population health, healthcare systems, epidemiology, and health policy.",
    category: "Health",
    image:
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop",
  },
];

const PopularPrograms = () => {
  const [showAll, setShowAll] = useState(false);

  const visiblePrograms = showAll ? ProgramsData : ProgramsData.slice(0, 4);

  return (
    <section
      id="learning"
      className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-text">
            Popular Programs to Study Abroad
          </h2>

          <p className="mt-1 text-sm text-mutedtext">
            Explore programs international students commonly choose for their
            higher studies.
          </p>
        </div>
          <SmallTextualButton btnText={`View all ${ProgramsData.length} Programs`} />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {visiblePrograms.map((program) => (
          <article
            key={program.id}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
          >
            <div className="relative h-40 w-full overflow-hidden">
              <img
                src={program.image}
                alt={program.programName}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-primary backdrop-blur-sm">
                {program.category}
              </span>
              <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary backdrop-blur-sm transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight size={16} />
              </div>
            </div>
            <div className="p-4">
              <h3 className="line-clamp-1 text-base font-semibold text-text">
                {program.programName}
              </h3>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-mutedtext">
                <div className="flex items-center gap-1">
                  <GraduationCap size={12} />
                  <span>{program.degree}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock3 size={12} />
                  <span>{program.duration}</span>
                </div>
              </div>
              <p className="mt-3 line-clamp-2 text-xs leading-5 text-mutedtext">
                {program.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default PopularPrograms;
