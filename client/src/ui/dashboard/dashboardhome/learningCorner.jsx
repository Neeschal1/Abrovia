import React from "react";
import {
  FileText,
  PiggyBank,
  Award,
  ChevronRight,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import { SmallDescription, SmallTextualButton, SubTitle, TextualButton } from "../../../components/componentsLayout";
import { BlogsData } from "../../../constants/BlogData";
import { useNavigate } from "react-router-dom";

const LearningCorner = () => {
  const navigate = useNavigate();
  const visibleBlogs = BlogsData.slice(0, 4);

  return (
    <div
      id="learning"
      className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <SubTitle text="Learning Corner" />
          <div className="flex items-start -mt-4">
            <SmallDescription text="Essential guides and visa information for international applicants" />
          </div>
        </div>
        <SmallTextualButton reference="dashboard/blogs" btnText="Browse all guides" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {visibleBlogs.map((blog) => (
        <article
          key={blog.id}
          onClick={() => navigate(`/dashboard/blogs/${blog.id}`)}
          className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
        >
          <div className="relative h-44 w-full overflow-hidden">
            <img
              src={blog.coverPicture}
              alt={blog.blogName}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-primary backdrop-blur-sm">
              Study Abroad
            </span>
          </div>
          <div className="p-4">
            <div className="flex items-center gap-1.5 text-[10px] text-mutedtext">
              <CalendarDays size={12} />
              <span>{blog.publishedDate}</span>
            </div>

            <SubTitle text={blog.blogName} />

            <div className="-mt-4 flex items-start">
              <SmallDescription
                text={blog.sections[0].description}
              />
            </div>
          </div>
        </article>
      ))}
    </div>

      {/* Mobile Browse Button */}
      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-center gap-1 rounded-xl bg-primarylight py-2.5 text-xs font-semibold text-primary transition hover:bg-primary hover:text-white sm:hidden"
      >
        <span>Browse all guides</span>
        <ArrowRight size={13} />
      </button>
    </div>
  );
};

export default LearningCorner;