import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";

import { BlogsData } from "../../../constants/BlogData"
import { BlackHeading, BlueHeading, Description, SmallDescription, Title } from "../../../components/componentsLayout";

const BlogDetailsHome = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const blog = BlogsData.find(
    (item) => item.id === Number(id)
  );

  if (!blog) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-text">
            Blog not found
          </h2>

          <p className="mt-1 text-xs text-mutedtext">
            The blog you are looking for does not exist.
          </p>

          <button
            type="button"
            onClick={() => navigate("/dashboard/blogs")}
            className="mt-4 rounded-button bg-primary px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-primarydark"
          >
            Back to Blogs
          </button>
        </div>
      </section>
    );
  }

  return (
    <article className="mx-auto w-full max-w-5xl">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-5 flex cursor-pointer items-center gap-1.5 text-xs font-medium text-mutedtext transition hover:text-primary"
      >
        <ArrowLeft size={15} />
        <Description text="Back to Blogs" />
      </button>
      <header>
        <span className="inline-flex rounded-full bg-primarylight px-3 py-1 text-[10px] font-semibold text-primary">
          Study Abroad
        </span>
        <Title text={blog.blogName} />
        <div className="flex -mt-4">
            <SmallDescription text={blog.sections[0].description} />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-border pb-5">
          <div className="flex items-center gap-2.5">
            <img
              src={blog.writerPicture}
              alt={blog.writerName}
              className="h-9 w-9 rounded-full object-cover"
            />

            <div>
              <p className="text-xs font-semibold text-text">
                {blog.writerName}
              </p>

              <p className="text-[10px] text-mutedtext">
                Author
              </p>
            </div>
          </div>

          <div className="h-5 w-px bg-border" />

          <div className="flex items-center gap-1.5 text-[10px] text-mutedtext">
            <CalendarDays size={13} />
            <span>{blog.publishedDate}</span>
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-mutedtext">
            <Clock3 size={13} />
            <span>5 min read</span>
          </div>
        </div>
      </header>
      <div className="mt-6 overflow-hidden rounded-2xl">
        <img
          src={blog.coverPicture}
          alt={blog.blogName}
          className="h-auto max-h-125 w-full object-cover"
        />
      </div>
      <div className="mx-auto mt-8 max-w-full">
        {blog.sections.map((section, index) => (
          <section
            key={index}
            className="mb-8"
          >
            <div className="mb-4 overflow-hidden rounded-2xl">
              <img
                src={section.image}
                alt={`${blog.blogName} - section ${index + 1}`}
                className="h-auto max-h-112.5 w-full object-cover transition-transform duration-300 hover:scale-[1.01]"
              />
            </div>
            <p className="text-sm leading-7 text-text/80 sm:text-[15px]">
              {section.description}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
};

export default BlogDetailsHome;
