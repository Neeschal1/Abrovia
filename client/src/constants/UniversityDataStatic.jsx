// Demo university data shaped from detail.csv columns.
// Each entry mirrors one CSV row: Country, University Name, Location,
// Programs, Duration, Tuition, Living Expenses, Requirements, Deadlines,
// Scholarships, Housing, Insurance, F-1 info, I-20 support, Website.

import { UniversityDataExtra } from "./UniversityDataExtra";

const BaseUniversities = [
  {
    id: 1,
    name: "St. Cloud State University",
    country: "USA",
    countryFlag: "🇺🇸",
    location: "720 4th Avenue South, St. Cloud, Minnesota",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=80",
    tagline: "Affordable public university with strong graduate pathways.",
    description:
      "St. Cloud State University is a public university in Minnesota known for affordable international tuition, hands-on learning and strong graduate programs in Computer Science, Business Analytics, Software Engineering and MBA. Students benefit from academic internships for credit, on-campus housing communities and dedicated International Student & Scholar Services for F-1 support.",
    programs: [
      "MA",
      "MS",
      "MBA",
      "MEM",
      "EdD",
      "Computer Science",
      "Information Assurance",
      "Applied Economics",
      "Business Analytics",
      "Finance",
      "Accounting",
      "Software Engineering",
    ],
    duration: {
      undergraduate: "Minimum 120 credits",
      graduate: "Program-specific (typically 30-60 credits)",
    },
    tuitionFees: "$5,727.21 per 12-18 credits (International undergraduate)",
    totalCost: [
      { program: "MA", cost: "$4,000" },
      { program: "MS", cost: "$51,500" },
      { program: "MBA", cost: "$25,010" },
    ],
    livingExpenses: "$10,970 / 1 year",
    admissionRequirements: [
      "Online application",
      "Academic records / transcripts",
      "English proficiency",
      "Financial documentation",
    ],
    gpaRequirements:
      "2.5 cumulative equivalent. English-medium high school / university study may qualify for English-proficiency exemption.",
    englishRequirements: [
      { test: "IELTS", score: "5.5" },
      { test: "PTE", score: "47" },
      { test: "Duolingo", score: "95" },
      { test: "TOEFL", score: "Requirements apply" },
      { test: "LanguageCERT", score: "60" },
    ],
    requiredTests:
      "SAT/ACT test-optional for undergraduate admission. GRE/GMAT program-specific for graduate admission.",
    applicationDocs: [
      "Online application",
      "Academic records / transcripts",
      "Official English-proficiency score",
    ],
    deadlines: [
      { intake: "Undergraduate Fall (outside U.S.)", date: "July 1" },
      { intake: "Spring (outside U.S.)", date: "November 1" },
      { intake: "Graduate Fall (outside U.S.)", date: "June 15" },
      { intake: "Graduate Spring", date: "October 15" },
      { intake: "Summer", date: "February 15" },
    ],
    applicationFee: "Undergraduate $0 · Graduate $50",
    scholarships: [
      {
        name: "Academic and Cultural Sharing Scholarship",
        detail:
          "Reduced international tuition rate, renewable each semester subject to eligibility.",
      },
    ],
    internships: [
      "Internships",
      "Hands-on learning",
      "Academic internships for academic credit",
    ],
    housing: [
      "Case-Hill Hall",
      "Lawrence Hall",
      "Mitchell Hall",
      "Shoemaker Hall",
      "Stateview Apartments",
    ],
    healthInsurance: "Health insurance required for F-1 and J-1 students.",
    internationalInfo: [
      "F-1 Nonimmigrant Academic Student",
      "International Admissions",
      "International Student & Scholar Services",
    ],
    i20Info: [
      "Minimum $29,178 available for first-year undergraduate education",
      "Bank statement dated within 6 months",
      "Financial documentation required for I-20 processing",
    ],
    website: "https://www.stcloudstate.edu/",
    matchScore: 92,
    rating: 4.5,
  },
  {
    id: 2,
    name: "Minnesota State University, Mankato",
    country: "USA",
    countryFlag: "🇺🇸",
    location: "122 Taylor Center, Mankato, Minnesota",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=900&q=80",
    tagline: "Value-for-money masters with strong STEM and business links.",
    description:
      "Minnesota State University, Mankato offers internationally friendly tuition, co-op style applied projects and supportive graduate advising. Popular with Nepali and South Asian students for Computer Science, Data Science, MBA and Engineering Management with clear F-1 and I-20 guidance.",
    programs: [
      "MS Computer Science",
      "MS Data Science",
      "MBA",
      "MEM",
      "MS Engineering Management",
      "BS Nursing",
    ],
    duration: {
      undergraduate: "Minimum 120 credits",
      graduate: "30-36 credits (12-24 months)",
    },
    tuitionFees: "$6,140 per 12-18 credits (International undergraduate)",
    totalCost: [
      { program: "MS", cost: "$38,400" },
      { program: "MBA", cost: "$27,800" },
      { program: "MEM", cost: "$31,200" },
    ],
    livingExpenses: "$11,400 / 1 year",
    admissionRequirements: [
      "Online application",
      "Bachelor transcripts (WES preferred)",
      "English proficiency",
      "Statement of purpose",
    ],
    gpaRequirements:
      "2.75+ undergraduate GPA preferred for graduate programs. Conditional review available.",
    englishRequirements: [
      { test: "IELTS", score: "6.0" },
      { test: "PTE", score: "50" },
      { test: "Duolingo", score: "105" },
      { test: "TOEFL", score: "71 iBT" },
    ],
    requiredTests:
      "GRE waived for most programs with 3.0+ GPA. GMAT waived for MBA with work experience.",
    applicationDocs: [
      "Online application",
      "Transcripts + degree certificate",
      "SOP + 2 recommendation letters",
      "Passport copy",
    ],
    deadlines: [
      { intake: "Fall (outside U.S.)", date: "May 15" },
      { intake: "Spring (outside U.S.)", date: "October 1" },
      { intake: "Summer", date: "February 1" },
    ],
    applicationFee: "Undergraduate $0 · Graduate $40",
    scholarships: [
      {
        name: "International Maverick Scholarship",
        detail: "$2,000-$4,000 per year based on GPA, renewable.",
      },
      {
        name: "Graduate Assistantship",
        detail: "Partial tuition + stipend for qualified graduate students.",
      },
    ],
    internships: [
      "Co-op placements",
      "CPT internships",
      "Career fairs each semester",
    ],
    housing: ["Crawford Hall", "McElroy Hall", "Stadium Heights Apartments"],
    healthInsurance: "University health insurance mandatory (~$1,900/year).",
    internationalInfo: [
      "F-1 advising",
      "SEVIS support",
      "Airport pickup program",
    ],
    i20Info: [
      "Minimum $30,500 available for first year",
      "6-month recent bank statement",
      "Affidavit of support if sponsored",
    ],
    website: "https://mankato.mnsu.edu/",
    matchScore: 89,
    rating: 4.4,
  },
  {
    id: 3,
    name: "Arizona State University",
    country: "USA",
    countryFlag: "🇺🇸",
    location: "Tempe, Arizona",
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=900&q=80",
    tagline: "Most innovative U.S. university with huge course choice.",
    description:
      "Arizona State University is ranked among the most innovative universities in the U.S. It offers 400+ graduate programs, strong Software Engineering, AI and Business Analytics tracks, on-campus jobs and OPT/CPT support through dedicated international centres.",
    programs: [
      "MS Software Engineering",
      "MS Computer Science",
      "MS Artificial Intelligence",
      "MS Business Analytics",
      "MBA",
      "MS Finance",
    ],
    duration: {
      undergraduate: "Minimum 120 credits",
      graduate: "30-36 credits (18-24 months)",
    },
    tuitionFees: "$18,200 per semester (International graduate, approx.)",
    totalCost: [
      { program: "MS", cost: "$58,000" },
      { program: "MBA", cost: "$62,500" },
      { program: "MS Business Analytics", cost: "$54,000" },
    ],
    livingExpenses: "$16,800 / 1 year",
    admissionRequirements: [
      "Online application",
      "4-year bachelor degree",
      "English proficiency",
      "Financial guarantee",
    ],
    gpaRequirements:
      "3.0+ GPA in last 60 credits preferred for graduate admission.",
    englishRequirements: [
      { test: "IELTS", score: "6.5" },
      { test: "PTE", score: "59" },
      { test: "Duolingo", score: "115" },
      { test: "TOEFL", score: "80 iBT" },
    ],
    requiredTests:
      "GRE optional for most engineering programs. GMAT waived for MBA with 2+ years experience.",
    applicationDocs: [
      "Online application",
      "Transcripts + English test score",
      "SOP + resume",
      "3 recommendation letters (program-specific)",
    ],
    deadlines: [
      { intake: "Fall", date: "January 15 (priority)" },
      { intake: "Spring", date: "August 1" },
    ],
    applicationFee: "Undergraduate $85 · Graduate $115",
    scholarships: [
      {
        name: "New American University Scholarship",
        detail: "Merit-based $3,000-$10,000 for qualified internationals.",
      },
    ],
    internships: [
      "CPT from 2nd semester",
      "Industry capstone",
      "Research assistantships",
    ],
    housing: ["Tooker House", "Manzanita Hall", "University housing villages"],
    healthInsurance: "ASU health coverage required unless waiver approved.",
    internationalInfo: [
      "ISS office",
      "F-1 workshops",
      "OPT application support",
    ],
    i20Info: [
      "Minimum $55,000 available for first year",
      "Liquid funds only (savings/fixed deposit)",
      "Sponsor letter if applicable",
    ],
    website: "https://www.asu.edu/",
    matchScore: 94,
    rating: 4.7,
  },
  {
    id: 4,
    name: "University of Texas at Dallas",
    country: "USA",
    countryFlag: "🇺🇸",
    location: "Richardson, Texas",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80",
    tagline: "Top Texas pick for Computer Science and Analytics.",
    description:
      "UT Dallas is a STEM-heavy public research university near Dallas tech employers. Its M.S. Computer Science, ITM and Business Analytics programs are popular for strong ROI, scholarship options and active CPT/OPT pathways.",
    programs: [
      "MS Computer Science",
      "MS ITM",
      "MS Business Analytics",
      "MS Data Science",
      "MBA",
      "MS Finance",
    ],
    duration: {
      undergraduate: "Minimum 120 credits",
      graduate: "33-36 credits (18-24 months)",
    },
    tuitionFees: "$17,500 per semester (International graduate, approx.)",
    totalCost: [
      { program: "MS", cost: "$56,000" },
      { program: "MBA", cost: "$59,000" },
    ],
    livingExpenses: "$14,200 / 1 year",
    admissionRequirements: [
      "Online application",
      "Bachelor transcripts",
      "English proficiency",
      "Resume + SOP",
    ],
    gpaRequirements:
      "3.0+ GPA preferred. Holistic review for 2.75+ with experience.",
    englishRequirements: [
      { test: "IELTS", score: "6.5" },
      { test: "PTE", score: "67" },
      { test: "Duolingo", score: "125" },
      { test: "TOEFL", score: "80 iBT" },
    ],
    requiredTests: "GRE/GMAT optional for most Jindal + Erik Jonsson programs.",
    applicationDocs: [
      "Online application",
      "Transcripts + degree proof",
      "SOP + resume",
      "English score + passport",
    ],
    deadlines: [
      { intake: "Fall", date: "January 15 (priority)" },
      { intake: "Spring", date: "May 15" },
    ],
    applicationFee: "$50 (all levels)",
    scholarships: [
      {
        name: "Comet Scholars",
        detail: "$1,000-$3,000 Dean's Excellence awards for top admits.",
      },
    ],
    internships: [
      "CPT internships in Dallas",
      "Capstone with employers",
      "On-campus jobs",
    ],
    housing: ["University Village", "Canyon Creek Heights", "Residence halls"],
    healthInsurance: "UT System health insurance required (~$2,400/year).",
    internationalInfo: [
      "Intercultural programs",
      "F-1 advising",
      "OPT STEM extension help",
    ],
    i20Info: [
      "Minimum $52,000 available for first year",
      "Bank statement within 6 months",
      "Sponsor affidavit if sponsored",
    ],
    website: "https://www.utdallas.edu/",
    matchScore: 96,
    rating: 4.6,
  },
  {
    id: 5,
    name: "Northeastern University",
    country: "USA",
    countryFlag: "🇺🇸",
    location: "Boston, Massachusetts",
    image:
      "https://images.unsplash.com/photo-1564981797816-1043664bf78d?auto=format&fit=crop&w=900&q=80",
    tagline: "Co-op king with Boston employer network.",
    description:
      "Northeastern is famous for its co-op model — up to 12 months of paid work integrated into your degree. Ideal for Artificial Intelligence, Data Science, Software Engineering and MBA students who want U.S. work experience before graduation.",
    programs: [
      "MS Artificial Intelligence",
      "MS Data Science",
      "MS Software Engineering",
      "MS Computer Science",
      "MBA",
    ],
    duration: {
      undergraduate: "Minimum 128 credits",
      graduate: "32-36 credits + optional co-op semester",
    },
    tuitionFees: "$28,400 per semester (International graduate, approx.)",
    totalCost: [
      { program: "MS", cost: "$64,000" },
      { program: "MBA", cost: "$78,000" },
    ],
    livingExpenses: "$21,500 / 1 year (Boston)",
    admissionRequirements: [
      "Online application",
      "Bachelor degree + transcripts",
      "English proficiency",
      "SOP + LORs",
    ],
    gpaRequirements:
      "3.0+ preferred. Co-op readiness interview for some programs.",
    englishRequirements: [
      { test: "IELTS", score: "7.0" },
      { test: "PTE", score: "68" },
      { test: "Duolingo", score: "130" },
      { test: "TOEFL", score: "100 iBT" },
    ],
    requiredTests: "GRE/GMAT optional except by program request.",
    applicationDocs: [
      "Online application",
      "Transcripts + credential evaluation",
      "SOP + resume + 2 LORs",
    ],
    deadlines: [
      { intake: "Fall", date: "December 15 (priority)" },
      { intake: "Spring", date: "August 15" },
    ],
    applicationFee: "$100 (graduate)",
    scholarships: [
      {
        name: "Double Husky Scholarship",
        detail:
          "25% tuition for Northeastern alumni progressing to graduate study.",
      },
      {
        name: "Merit Scholarships",
        detail: "Selective $5,000-$15,000 awards for top international admits.",
      },
    ],
    internships: [
      "6-12 month co-ops",
      "CPT-integrated placements",
      "Employer showcase weeks",
    ],
    housing: [
      "International Village",
      "East Village",
      "Off-campus Boston rentals",
    ],
    healthInsurance:
      "Northeastern health plan required unless waiver approved.",
    internationalInfo: [
      "OGS advising",
      "F-1 employment workshops",
      "Co-op + immigration coordination",
    ],
    i20Info: [
      "Minimum $72,000 available for first year",
      "Liquid funds + sponsor letter",
      "Updated statement within 9 months",
    ],
    website: "https://www.northeastern.edu/",
    matchScore: 90,
    rating: 4.8,
  },
  {
    id: 6,
    name: "California State University, Long Beach",
    country: "USA",
    countryFlag: "🇺🇸",
    location: "Long Beach, California",
    image:
      "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=900&q=80",
    tagline: "Sunny California campus with affordable CSU tuition.",
    description:
      "CSU Long Beach combines California location with affordable CSU tuition. Strong for MBA, Computer Science, Engineering Management and Accountancy, with beach-city living, campus housing and active international student support.",
    programs: [
      "MS Computer Science",
      "MBA",
      "MS Engineering Management",
      "MS Accountancy",
      "MA Economics",
    ],
    duration: {
      undergraduate: "Minimum 120 credits",
      graduate: "30-36 credits (18-24 months)",
    },
    tuitionFees: "$8,900 per semester (International graduate, approx.)",
    totalCost: [
      { program: "MS", cost: "$36,000" },
      { program: "MBA", cost: "$42,000" },
    ],
    livingExpenses: "$18,600 / 1 year (California)",
    admissionRequirements: [
      "Cal State Apply application",
      "Transcripts + degree",
      "English proficiency",
      "Financial affidavit",
    ],
    gpaRequirements: "2.5+ undergraduate (2.75+ preferred for graduate).",
    englishRequirements: [
      { test: "IELTS", score: "6.0" },
      { test: "PTE", score: "58" },
      { test: "Duolingo", score: "110" },
      { test: "TOEFL", score: "80 iBT" },
    ],
    requiredTests: "GRE/GMAT waived for most CSU Long Beach graduate programs.",
    applicationDocs: [
      "Cal State Apply form",
      "Transcripts + English score",
      "Passport + financial docs",
    ],
    deadlines: [
      { intake: "Fall", date: "March 1 (international)" },
      { intake: "Spring", date: "September 15" },
    ],
    applicationFee: "$70 (all levels)",
    scholarships: [
      {
        name: "International Education Scholarship",
        detail: "$1,000-$2,500 one-time awards for strong admits.",
      },
    ],
    internships: [
      "CPT internships in LA metro",
      "Beach-building career fairs",
      "Applied thesis options",
    ],
    housing: ["Hillside Commons", "Parkside Halls", "Beachside apartments"],
    healthInsurance: "CSU health insurance required for F-1/J-1.",
    internationalInfo: ["CIE advising", "F-1 orientation", "OPT filing help"],
    i20Info: [
      "Minimum $42,000 available for first year",
      "Bank letter within 6 months",
      "Sponsor form if sponsored",
    ],
    website: "https://www.csulb.edu/",
    matchScore: 87,
    rating: 4.3,
  },
];

// Filter + currency enrichment for the six hand-written base entries so the
// whole catalogue (base + 100 global extras) supports city / country /
// domain / language filters and dual USD+NPR pricing.
const BASE_ENRICHMENT = {
  1: {
    city: "St. Cloud",
    domains: ["Computer Science", "Business", "Engineering"],
    teachingLanguages: ["English"],
    tuitionUSD: 5727,
    livingUSD: 10970,
    appFeeUSD: 50,
    applyLink: "https://www.stcloudstate.edu/",
  },
  2: {
    city: "Mankato",
    domains: ["Computer Science", "Business", "Engineering"],
    teachingLanguages: ["English"],
    tuitionUSD: 6140,
    livingUSD: 11400,
    appFeeUSD: 40,
    applyLink: "https://mankato.mnsu.edu/",
  },
  3: {
    city: "Tempe",
    domains: ["Computer Science", "Business", "Engineering"],
    teachingLanguages: ["English"],
    tuitionUSD: 36400,
    livingUSD: 16800,
    appFeeUSD: 115,
    applyLink: "https://www.asu.edu/",
  },
  4: {
    city: "Richardson",
    domains: ["Computer Science", "Business"],
    teachingLanguages: ["English"],
    tuitionUSD: 35000,
    livingUSD: 14200,
    appFeeUSD: 50,
    applyLink: "https://www.utdallas.edu/",
  },
  5: {
    city: "Boston",
    domains: ["Computer Science", "Business"],
    teachingLanguages: ["English"],
    tuitionUSD: 56800,
    livingUSD: 21500,
    appFeeUSD: 100,
    applyLink: "https://www.northeastern.edu/",
  },
  6: {
    city: "Long Beach",
    domains: ["Computer Science", "Business", "Engineering"],
    teachingLanguages: ["English"],
    tuitionUSD: 17800,
    livingUSD: 18600,
    appFeeUSD: 70,
    applyLink: "https://www.csulb.edu/",
  },
};

const EnrichedBase = BaseUniversities.map((u) => ({
  ...u,
  ...(BASE_ENRICHMENT[u.id] || {}),
}));

export const UniversityDataStatic = [...EnrichedBase, ...UniversityDataExtra];
