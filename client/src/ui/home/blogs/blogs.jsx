import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import {
  BlackHeading,
  BlueHeading,
  Description,
  PrimaryButton,
  SmallDescription,
  SubTitle,
  Tags,
  TextualButton,
  Title,
} from "../../../components/componentsLayout";
import { BlogsData } from "../../../constants/BlogData";

const BlogPreviewCard = ({ blog, onRead }) => (
  <div
    onClick={onRead}
    className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-3xl bg-surface rounded-tr-[90px] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
  >
    <div className="relative h-48 w-full overflow-hidden rounded-tr-[90px] sm:h-52">
      <img
        src={blog.coverPicture}
        alt={blog.blogName}
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 hover:scale-105"
      />
      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-primary backdrop-blur-sm">
        Study Guide
      </span>
      <span className="absolute bottom-3 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100">
        <ArrowUpRight size={15} />
      </span>
    </div>
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <div className="flex items-center gap-1.5 text-[10px] text-mutedtext">
        <CalendarDays size={12} />
        <span>{blog.publishedDate}</span>
      </div>
      <div className="mt-1">
        <Title text={blog.blogName} />
      </div>
      <div className="mt-1 flex items-center gap-2">
        <img
          src={blog.writerPicture}
          alt={blog.writerName}
          loading="lazy"
          className="h-6 w-6 rounded-full object-cover"
        />
        <span className="text-[11px] font-medium text-mutedtext">{blog.writerName}</span>
      </div>
      <div className="mt-2 line-clamp-2">
        <SmallDescription text={blog.sections[0].description} />
      </div>
    </div>
  </div>
);

const Blogs = () => {
  const navigate = useNavigate();
  const preview = BlogsData.slice(0, 4);

  return (
    <section className="relative w-full overflow-hidden bg-background px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
      <div className="relative z-10 mx-auto w-full max-w-[1600px]">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Tags tagText="Latest Guides" />
          <div className="flex flex-col gap-mid sm:flex-row sm:flex-wrap sm:items-center sm:justify-center lg:justify-start">
            <BlackHeading text="Learn Before" />
            <BlueHeading text="You Leap" />
          </div>
          <div className="max-w-2xl">
            <Description text="SOPs, visas, scholarships and shortlisting — written for Nepali applicants, by people who've done it." />
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-7 xl:mt-16 xl:grid-cols-4 xl:gap-8">
          {preview.map((blog) => (
            <BlogPreviewCard
              key={blog.id}
              blog={blog}
              onRead={() => navigate("/register")}
            />
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 lg:flex-row">
          <div className="flex items-center gap-3">
            <SubTitle text="Free guides, forever." />
          </div>
          <div className="flex w-full max-w-xs flex-col items-center gap-3 sm:flex-row sm:justify-end">
            <PrimaryButton btnText="Unlock All Guides" navPath="/register" />
            <TextualButton btnText="Talk to us first" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
