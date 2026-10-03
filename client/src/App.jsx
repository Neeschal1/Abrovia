import React, { useEffect } from "react";
import {
  Home,
  Login,
  Signup,
  ProfileSetup,
  DashboardHome,
  Research,
  Universities,
} from "./pages/pagesLayout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import smoothScroll from "./utils/smoothScroll";
import { Template } from "./ui/dashboard/dashboardLayout";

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
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/profile-setup" element={<ProfileSetup />} />
        <Route path="/dashboard" element={<Template />}>
          <Route index element={<DashboardHome />} />
          <Route path="research" element={<Research />} />
          <Route path="universities" element={<Universities />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
