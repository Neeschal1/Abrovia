import React from "react";

import { Clock3, Hourglass, ArrowRight, ExternalLink } from "lucide-react";

import {
  SecondaryButton,
  SmallTextualButton,
} from "../../../components/buttons";
import { SmallDescription, SubTitle } from "../../../components/texts";

const UpcomingDeadlines = () => {
  const deadlines = [
    {
      id: 1,
      university: "Technical University of Munich",
      shortName: "TUM",
      program: "M.Sc. Informatics",
      deadline: "12 Nov 2026",
      daysLeft: 36,
      image:
        "https://imgs.search.brave.com/tjbWEO-soquHAZ8oLznt2JojV-1tNJdSHGGLA6yzdew/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90ZXRo/eXMucG5ubC5nb3Yv/c2l0ZXMvZGVmYXVs/dC9maWxlcy9zdHls/ZXMvY2FwdGlvbmVk/XzQwMHhhdXRvL3B1/YmxpYy90YXhvbm9t/eS1pbWFnZXMvVHVt/X2xvZ28uZ2lmP2l0/b2s9cUlKRWdhNXE.gif",
      applyLink: "https://www.tum.de/en/studies/application",
    },
    {
      id: 2,
      university: "University of Melbourne",
      shortName: "University of Melbourne",
      program: "Master of Information Technology",
      deadline: "30 Nov 2026",
      daysLeft: 54,
      image:
        "https://imgs.search.brave.com/UmkXlEAdJ6al8lOOZJ8ky2-SqKSjUmrzngs84sYgXCk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YW56YW0ub3JnL3dw/LWNvbnRlbnQvdXBs/b2Fkcy8yMDIzLzA3/L1VuaXZlcnNpdHkt/b2YtTWVsYm91cm5l/LWxvZ28tMS5wbmc",
      applyLink: "https://study.unimelb.edu.au/how-to-apply",
    },
  ];

  return (
    <section
      id="upcoming-deadlines"
      className="w-full rounded-2xl border border-border bg-surface p-mid shadow-sm sm:p-5"
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <SubTitle text="Upcoming Deadlines" />
          </div>
          <div className="flex -mt-4">
            <SmallDescription text="Stay on top of your upcoming university application deadlines." />
          </div>
        </div>
        <SmallTextualButton btnText="View All" />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {deadlines.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-secondary/30 bg-linear-to-br from-secondary/10 via-secondary/5 to-transparent transition-all duration-300hover:border-secondary/50 hover:shadow-sm"
          >
            <div className="flex items-center gap-3 border-b border-secondary/20 bg-surface/60 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-white p-2">
                <img
                  src={item.image}
                  alt={`${item.university} logo`}
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
              <div className="min-w-0">
                <SubTitle text={item.university} />
                <div className="flex -mt-4">
                  <SmallDescription text={item.shortName} />
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex -mt-6 flex-col">
                <SmallDescription size={14} text="Program" />

                <div className="flex -mt-4">
                  <SmallDescription size={16} color="text" text={item.program} />
                  </div>
              </div>
              <div className="mt-2 rounded-xl border border-secondary/20 bg-secondary/5 p-3">
                <div className="flex -mt-4">
                  <SmallDescription size={14} text="Application Deadline" />
                </div>

                <div className="flex -mt-4">
                  <SmallDescription
                    color="text"
                    size={16}
                    text={`${item.deadline} (${item.daysLeft} days left)`}
                  />
                </div>
              </div>
              <div className="mt-auto pt-4">
                <SecondaryButton
                  action={() => {
                    window.open(
                      item.applyLink,
                      "_blank",
                      "noopener,noreferrer",
                    );
                  }}
                  btnText="Apply Now"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UpcomingDeadlines;
