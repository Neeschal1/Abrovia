import React, { useEffect } from "react";
import {
  Home,
  Continue,
  ProfileSetup,
  DashboardHome,
  Research,
  Universities,
  Applications,
  Documents,
  Notifications,
  Profile,
  Saved,
  Settings,
  Blogs,
  BlogDetails,
  Matches,
  Community,
  UniversityDetailPage,
  Subjects,
  MatchedUniversities,
  About,
  TermsAndConditions,
  HowAbroviaWorks,
  Policies,
} from "./pages/pagesLayout";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import smoothScroll from "./utils/smoothScroll";
import { Template } from "./ui/dashboard/dashboardLayout";
import PublicRoute from "./utils/publicRoutes";
import ProtectedRoute from "./utils/protectedRoutes";
import { ErrorBoundary } from "./components/componentsLayout";

const App = () => {
  useEffect(() => {
    const lenis = smoothScroll();
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <ErrorBoundary>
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
            <Route path="universities" element={<Universities />} />
            <Route path="universities/:id" element={<UniversityDetailPage />} />
            <Route path="subjects" element={<Subjects />} />
            <Route path="matches" element={<Matches />} />
            <Route path="applications" element={<Applications />} />
            <Route path="documents" element={<Documents />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="saved" element={<Saved />} />
            <Route path="communities" element={<Community />} />
            <Route path="matches" element={<MatchedUniversities />} />
            <Route path="blogs" element={<Blogs />} />
            <Route path="settings" element={<Settings />} />
            <Route path="/dashboard/blogs/:id" element={<BlogDetails />} />
          </Route>
          <Route path="user-profile" element={<Profile />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default App;
