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
import { BrowserRouter, Routes, Route } from "react-router-dom";
import smoothScroll from "./utils/smoothScroll";
import { Template } from "./ui/dashboard/dashboardLayout";
import PublicRoute from "./utils/publicRoutes";
import ProtectedRoute from "./utils/protectedRoutes";

const App = () => {
  useEffect(() => {
    const lenis = smoothScroll();
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Open Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/authentication" element={<Continue />} />
        <Route path="/about" element={<About />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        <Route path="/how-abrovia-works" element={<HowAbroviaWorks />} />
        <Route path="/privacy-policies" element={<Policies />} />

        {/* Protected Routes */}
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
      </Routes>
      {/* <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Signup />} />
        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/dashboard" element={<Template />}>
            <Route index element={<DashboardHome />} />
            <Route path="research" element={<Research />} />
            <Route path="universities" element={<Universities />} />
            <Route path="applications" element={<Applications />} />
            <Route path="documents" element={<Documents />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="user-profile" element={<Profile />} />
            <Route path="saved" element={<Saved />} />
            <Route path="services" element={<Services />} />
            <Route path="blogs" element={<Blogs />} />
            <Route path="settings" element={<Settings />} />
            <Route path="/dashboard/blogs/:id" element={<BlogDetails />} />
          </Route>
        </Route>
      </Routes> */}
    </BrowserRouter>
  );
};

export default App;
