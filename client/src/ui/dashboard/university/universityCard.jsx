import { useEffect, useState } from "react";
import { ArrowUpRight, MapPin, GraduationCap, DollarSign } from "lucide-react";
import { NormalTags, SmallDescription, SubTitle } from "../../../components/componentsLayout";
import { useNavigate } from "react-router-dom";

const UniversityCard = () => {
  const navigate = useNavigate();

  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const serverapi = import.meta.env.VITE_SERVER_API_URL

  useEffect(() => {
    const fetchUniversities = async () => {
      try {
        const response = await fetch(`${serverapi}`);

        if (!response.ok) {
          throw new Error("Failed to fetch university data");
        }

        const result = await response.json();

        setUniversities(result?.data || []);
      } catch (error) {
        console.error("University fetch error:", error);
        setError("Unable to load university information.");
      } finally {
        setLoading(false);
      }
    };

    fetchUniversities();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-96 animate-pulse rounded-2xl border border-border bg-surface"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-error/20 bg-error/5 p-6 text-center">
        <p className="text-sm text-error">{error}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {universities.map((university, index) => {
        const usaData = university?.USA?.[0] || [];

        const universityDetails = usaData.find(
          (item) => item.university_courses_details
        )?.university_courses_details;

        const expensesDetails = usaData.find(
          (item) => item.expenses_details
        )?.expenses_details;

        const enrollmentDetails = usaData.find(
          (item) => item.enrollment_requirements
        )?.enrollment_requirements;

        const additionalDetails = usaData.find(
          (item) => item.additional_info
        )?.additional_info;

        if (!universityDetails) {
          return null;
        }

        const images = universityDetails.university_images || [];

        const image =
          images?.[0] ||
          "https://images.unsplash.com/photo-1562774053-701939374585";

        const courses = universityDetails.available_courses || [];

        const graduateCourses = courses.filter((course) =>
          course.startsWith("MS")
        );

        const tuition =
          universityDetails.tuition_fees?.International_graduate ||
          universityDetails.tuition_fees?.International_undergraduate ||
          "Not available";

        return (
          <article
            key={universityDetails.university_name || index}
            onClick={() =>
              navigate(
                `/dashboard/universities/${encodeURIComponent(
                  universityDetails.university_name
                )}`
              )
            }
            className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
          >
            {/* University Image */}
            <div className="relative h-48 w-full overflow-hidden">
              <img
                src="https://imgs.search.brave.com/huU_xu7BKqzYIETvzD9cbfiPBmnY2xhu0y5-d2SGuwQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YXBwaWx5LmNvbS9z/aXRlcy9kZWZhdWx0/L2ZpbGVzL3N0eWxl/cy8xNng5X3RlYXNl/cl9tYXhfNjc1cHhf/L3B1YmxpYy9pbWFn/ZXMvaGVyby9jb2xs/ZWdlLzIyOTExNV9o/ZXJvLmpwZz9pdG9r/PVdXb05FUzhY"
                alt={universityDetails.university_name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Country Badge */}
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-primary backdrop-blur-sm">
                🇺🇸 USA
              </span>

              {/* Arrow */}
              <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100">
                <ArrowUpRight size={15} />
              </div>
            </div>

            {/* Card Content */}
            <div className="p-4">
              {/* University Name */}
              <SubTitle text={universityDetails.university_name} />

              {/* Location */}
              <div className="mt-1 flex items-center gap-1.5 text-[11px] text-mutedtext">
                <MapPin size={12} />
                <span>{universityDetails.location}</span>
              </div>

              {/* Description */}
              <div className="mt-3">
                <SmallDescription
                  text={`Explore ${universityDetails.university_name}'s programs, tuition, admission requirements, scholarships and student opportunities.`}
                />
              </div>

              {/* Quick Information */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-primarylight p-2.5">
                  <div className="flex items-center gap-1.5 text-primary">
                    <GraduationCap size={14} />
                    <span className="text-[10px] font-medium">
                      Graduate Programs
                    </span>
                  </div>

                  <p className="mt-1 text-xs font-semibold text-text">
                    {graduateCourses.length || courses.length}+
                  </p>
                </div>

                <div className="rounded-xl bg-tertiary p-2.5">
                  <div className="flex items-center gap-1.5 text-secondarydark">
                    <DollarSign size={14} />
                    <span className="text-[10px] font-medium">
                      Tuition
                    </span>
                  </div>

                  <p className="mt-1 truncate text-xs font-semibold text-text">
                    {tuition}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {courses.slice(0, 3).map((course) => (
                  <NormalTags key={course} text={course} />
                ))}

                {courses.length > 3 && (
                  <span className="rounded-full bg-background px-2.5 py-1 text-[10px] font-medium text-mutedtext">
                    +{courses.length - 3} more
                  </span>
                )}
              </div>

              {/* Bottom Information */}
              <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                <div>
                  <p className="text-[10px] text-mutedtext">
                    Living Expenses
                  </p>

                  <p className="text-xs font-medium text-text">
                    {expensesDetails?.estimated_living_expenses ||
                      "Not available"}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[10px] text-mutedtext">
                    English Requirement
                  </p>

                  <p className="text-xs font-medium text-text">
                    {enrollmentDetails?.language_requirements?.Graduate?.[0]
                      ?.IELTS || "Varies"}
                  </p>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default UniversityCard;