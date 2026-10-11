import React, { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import smoothScroll from "./utils/smoothScroll";
import { Template } from "./ui/dashboard/dashboardLayout";
import PublicRoute from "./utils/publicRoutes";
import ProtectedRoute from "./utils/protectedRoutes";
// The sign-in page is bundled statically (not lazy): some content blockers
// refuse the on-demand fetch of auth-related modules, which left visitors
// stuck on a broken route. All other pages stay code-split.
import Continue from "./pages/auth";
import Countries from "./pages/countries";
import CountryDetailsPage from "./pages/countryDetails";

// Route-level code splitting: each page becomes its own chunk loaded on
// demand instead of one giant bundle. Falls back to the same loading look
// as the auth guards. No route or design changes, except fixing the
// duplicated "matches" route (second entry shadowed the first, so the
// Matches page could never render) and the absolute blogs/:id path.
const Home = lazy(() => import("./pages/home"));
const ProfileSetup = lazy(() => import("./pages/buildProfile"));
const DashboardHome = lazy(() => import("./pages/dashboardHome"));
const Research = lazy(() => import("./pages/research"));
const Universities = lazy(() => import("./pages/universities"));
const Applications = lazy(() => import("./pages/applications"));
const Documents = lazy(() => import("./pages/documents"));
const Notifications = lazy(() => import("./pages/notifications"));
const Profile = lazy(() => import("./pages/profile"));
const Saved = lazy(() => import("./pages/saved"));
const Settings = lazy(() => import("./pages/settings"));
const Blogs = lazy(() => import("./pages/blogs"));
const BlogDetails = lazy(() => import("./pages/blogDetails"));
const Matches = lazy(() => import("./pages/matches"));
const MatchDetailsPage = lazy(() => import("./pages/matchDetails"));
const Services = lazy(() => import("./pages/services"));
const Community = lazy(() => import("./pages/community"));
const UniversityDetailPage = lazy(() => import("./pages/universityDetails"));
const Subjects = lazy(() => import("./pages/subjects"));
const MatchedUniversities = lazy(() => import("./pages/matchedUni"));
const About = lazy(() => import("./pages/about"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const HowAbroviaWorks = lazy(() => import("./pages/howAbroviaWorks"));
const Policies = lazy(() => import("./pages/privacy"));

const PageLoading = () => (
  <div className="flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-background">
    <span className="h-10 w-10 animate-spin rounded-full border-[3px] border-border border-t-primary" />
    <p className="text-[13px] font-medium text-mutedtext">Loading…</p>
  </div>
);

const App = () => {
  useEffect(() => {
    const lenis = smoothScroll();
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoading />}>
        <Routes>
          {/* Always public: marketing and legal pages */}
          <Route path="/about" element={<About />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/how-abrovia-works" element={<HowAbroviaWorks />} />
          <Route path="/privacy-policies" element={<Policies />} />

          {/* Public only while signed out — signed-in users go to dashboard */}
          <Route element={<PublicRoute />}>
            <Route path="/" element={<Home />} />
            <Route path="/authentication" element={<Continue />} />
          </Route>

          {/* Signed-in users only — cookie session verified against the server */}
          <Route element={<ProtectedRoute />}>
            <Route path="/profile-setup" element={<ProfileSetup />} />
            <Route path="/dashboard" element={<Template />}>
              <Route index element={<DashboardHome />} />
              <Route path="research" element={<Research />} />
              <Route path="countries" element={<Countries />} />
              <Route path="countries/:id" element={<CountryDetailsPage />} />
              <Route path="universities" element={<Universities />} />
              <Route path="universities/:id" element={<UniversityDetailPage />} />
              <Route path="subjects" element={<Subjects />} />
              <Route path="matches" element={<Matches />} />
              <Route path="matches/:id" element={<MatchDetailsPage />} />
              <Route path="services" element={<Services />} />
              <Route path="matched-universities" element={<MatchedUniversities />} />
              <Route path="applications" element={<Applications />} />
              <Route path="documents" element={<Documents />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="saved" element={<Saved />} />
              <Route path="communities" element={<Community />} />
              <Route path="blogs" element={<Blogs />} />
              <Route path="settings" element={<Settings />} />
              <Route path="profile" element={<Profile />} />
              <Route path="blogs/:id" element={<BlogDetails />} />
            <Route path="user-profile" element={<Navigate to="/dashboard/profile" replace />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
