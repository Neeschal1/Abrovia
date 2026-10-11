import React from "react";
import { CalendarDays, ArrowUpRight } from "lucide-react";
import { BlogsData } from "../../../constants/BlogData";
import { useNavigate } from "react-router-dom";
import {
  Description,
  NormalTags,
  SmallDescription,
  SubTitle,
  Title,
} from "../../../components/componentsLayout";

const BlogCard = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full flex gap-2 flex-col">
      <div className="flex flex-col items-start gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Title text="Choose Your" />
          <span className="text-2xl font-bold text-primary">
            Future Arena :)
          </span>
        </div>
        <div className="w-full lg:w-full -mt-6">
          <SmallDescription
            text={`Browse handpicked universities across the globe. Every fee is shown in USD with Nepali Rupees. Tap a card for full admission, cost and visa details.`}
          />
        </div>
      </div>
      <div className="mt-6 blogs-grid grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {BlogsData.map((blog) => (
          <article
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
              <div className="flex items-start -mt-4">
                <SmallDescription text={blog.sections[0].description} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default BlogCard;
