import React from "react";
import {
  BadgeCheck,
  MapPin,
  Sparkles,
  Subtitles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Description,
  SmallDescription,
  SmallTextualButton,
  SubTitle,
  TextualButton,
} from "../../../components/componentsLayout";

const RecommendedUniversities = () => {
  const navigate = useNavigate();

  const recommendedUniversities = [
    {
      id: 1,
      name: "University of Texas at Dallas",
      country: "USA",
      location: "Richardson, Texas, USA",
      image:
        "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=500&q=80",
      match: 96,
      program: "M.S. Computer Science",
      tuition: 35000,
    },
    {
      id: 2,
      name: "Arizona State University",
      country: "USA",
      location: "Tempe, Arizona, USA",
      image:
        "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=500&q=80",
      match: 92,
      program: "M.S. Software Engineering",
      tuition: 38000,
    },
    {
      id: 3,
      name: "Northeastern University",
      country: "USA",
      location: "Boston, Massachusetts, USA",
      image:
        "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=500&q=80",
      match: 89,
      program: "M.S. Artificial Intelligence",
      tuition: 42000,
    },
  ];
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6">
      <div className="flex items-start w-full justify-between gap-4">
        <div>
          <div className="flex items-center">
            <SubTitle text="Recommended Universities" />
          </div>
          <div className="flex -mt-4">
            <SmallDescription text="Universities matched to your profile" />
          </div>
        </div>
        <div className="mt-2">
          <SmallTextualButton reference="/dashboard/matches" btnText="View All" />
        </div>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-3">
        {recommendedUniversities.map((university) => (
          <button
            key={university.id}
            type="button"
            onClick={() => navigate(`/dashboard/universities/${university.id}`)}
            className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-background text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
          >
            <div className="relative h-32 overflow-hidden">
              <img
                src={university.image}
                alt={university.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold text-success backdrop-blur-sm">
                <BadgeCheck size={12} />
                {university.match}% Match
              </div>
            </div>
            <div className="p-3.5">
              <SubTitle text={university.name} />
              <div className="flex items-center gap-small">
                <MapPin size={14} />
                <div className="flex -mt-4">
                  <SmallDescription
                    color="text"
                    size={14}
                    text={university.location}
                  />
                </div>
              </div>
              <div className="flex -mt-2 flex-col">
                <SmallDescription
                  size={12}
                  text={`For: ${university.program}`}
                />
                <div className="flex -mt-4">
                  <SmallDescription
                    size={12}
                    text={`Estimated Tuition (per year): $${university.tuition} ≈ NRs. ${university.tuition*154.12}`}
                  />
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default RecommendedUniversities;
