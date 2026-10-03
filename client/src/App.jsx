import React, { useEffect } from "react";
import {Home, Login, Signup, ProfileSetup} from "./pages/pagesLayout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import smoothScroll from "./utils/smoothScroll";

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
      </Routes>
    </BrowserRouter>
  );
};

export default App;
