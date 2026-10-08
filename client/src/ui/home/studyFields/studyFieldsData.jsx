import {
  BookOpen,
  Briefcase,
  Cog,
  Cpu,
  FlaskConical,
  Palette,
  Stethoscope,
  Users,
} from "lucide-react";
import { FieldofStudy } from "../../../constants/studyFields";
import { unsplash } from "../animations/images";

const GROUPS = [
  {
    name: "Computer Science & IT",
    icon: Cpu,
    tint: "bg-primarylight text-primary",
    image: unsplash("photo-1518770660439-4636190af475"),
    match: ["computer", "software", "information technology", "information systems", "artificial intelligence", "data science", "cybersecurity", "intelligence and machine learning", "robotics", "blockchain", "cloud computing", "fintech"],
  },
  {
    name: "Engineering",
    icon: Cog,
    tint: "bg-tertiary text-secondarydark",
    image: unsplash("photo-1581091226825-a6a2a5aee158"),
    match: ["engineering", "aviation", "aeronautical", "automotive", "petroleum", "mining"],
  },
  {
    name: "Business & Management",
    icon: Briefcase,
    tint: "bg-[#FFF4DF] text-secondarydark",
    image: unsplash("photo-1454165804606-c3d57bc86b40"),
    match: ["business", "finance", "accounting", "marketing", "economics", "entrepreneurship", "management", "human resource", "supply chain", "project management", "hospitality", "hotel", "tourism"],
  },
  {
    name: "Design & Creative",
    icon: Palette,
    tint: "bg-[#F3E8FF] text-purple-700",
    image: unsplash("photo-1561070791-2526d30994b5"),
    match: ["architecture", "urban planning", "interior design", "graphic design", "fashion design", "industrial design", "fine arts", "animation", "film and media", "culinary arts", "digital media"],
  },
  {
    name: "Science & Research",
    icon: FlaskConical,
    tint: "bg-[#E9FAF3] text-success",
    image: unsplash("photo-1532094349884-543bc11b234d"),
    match: ["mathematics", "statistics", "physics", "chemistry", "biology", "biotechnology", "microbiology", "environmental science", "geology", "astronomy", "environmental studies", "sustainability", "renewable energy", "agriculture", "forestry", "animal science", "food science", "veterinary"],
  },
  {
    name: "Medicine & Health",
    icon: Stethoscope,
    tint: "bg-[#E9FAF3] text-success",
    image: unsplash("photo-1576091160399-112ba8d25d1d"),
    match: ["medicine", "nursing", "pharmacy", "public health", "dentistry", "physiotherapy", "nutrition", "medical laboratory", "radiology", "health administration", "sports science", "exercise science"],
  },
  {
    name: "Social Sciences",
    icon: Users,
    tint: "bg-primarylight text-primary",
    image: unsplash("photo-1523240795612-9a054b0db644"),
    match: ["psychology", "sociology", "political science", "international relations", "anthropology", "development studies", "social work", "education", "sports management"],
  },
  {
    name: "Law, Humanities & Media",
    icon: BookOpen,
    tint: "bg-tertiary text-secondarydark",
    image: unsplash("photo-1521587760476-6c12a4b040da"),
    match: ["law", "criminology", "legal studies", "english", "linguistics", "literature", "history", "philosophy", "religious studies", "journalism", "mass communication", "public relations", "media studies", "library and information science"],
  },
];

export const buildFieldGroups = () =>
  GROUPS.map((group) => ({
    ...group,
    fields: FieldofStudy.filter((field) =>
      group.match.some((keyword) => field.toLowerCase().includes(keyword))
    ),
  })).filter((group) => group.fields.length > 0);
