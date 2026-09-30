import React, { useState } from "react";
import PNGlogo from "../assets/images/logo/pngLogo.png";

// Poppins font family constant for use throughout the application
export const poppinsFont = '"Poppins", sans-serif';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Universities", href: "#universities" },
    { label: "Research", href: "#research" },
    { label: "Services", href: "#services" },
    { label: "Guides", href: "#guides" },
  ];

  return (
    <header className="w-full bg-background">
      <nav className="mx-auto flex h-20 max-w-360 items-center justify-between px-6 lg:px-12 xl:px-16">

        
        {/* ================= LOGO ================= */}
        <a
          href="/"
          className="flex items-center gap-3 shrink-0"
          aria-label="Abrovia Home"
        >
          {/* Logo Mark */}
          <div className="relative flex h-11 w-11 items-center justify-center">
            <img src={PNGlogo} alt="Abrovia Logo" className="h-full w-full object-contain" />
          </div>

          {/* Brand */}
          <div className="leading-none">
            <div className="font-sans text-[22px] font-black tracking-[-0.5px]">
              Abrovia
            </div>

            <div className="mt-1 hidden text-[10px] font-medium tracking-wide text-mutedtext sm:block">
              Your Study Abroad Partner
            </div>
          </div>
        </a>

        {/* ================= DESKTOP NAV ================= */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative py-2 text-[14px] font-medium transition-colors duration-200 ${
                index === 0
                  ? "text-primary"
                  : "text-text hover:text-primary"
              }`}
            >
              {link.label}

              {index === 0 && (
                <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-primary" />
              )}
            </a>
          ))}
        </div>

        {/* ================= DESKTOP ACTIONS ================= */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="/login"
            className="flex h-11 items-center justify-center rounded-[20px] border border-border bg-white px-6 text-[14px] font-medium text-text transition-all duration-200 hover:border-primary hover:text-primary"
          >
            Sign In
          </a>

          <a
            href="/register"
            className="group flex h-11 items-center gap-2 rounded-[20px] bg-primary px-6 text-[14px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primarydark"
          >
            Get Started

            <svg
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </a>
        </div>

        {/* ================= MOBILE MENU BUTTON ================= */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <svg
              className="h-5 w-5 text-text"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 6l12 12" />
              <path d="M18 6 6 18" />
            </svg>
          ) : (
            <svg
              className="h-5 w-5 text-text"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 7h16" />
              <path d="M4 12h16" />
              <path d="M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`overflow-hidden border-b border-border bg-white transition-all duration-300 lg:hidden ${
          isMenuOpen
            ? "max-h-105 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-360 px-screen pb-6 pt-2">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="border-b border-border py-4 text-[15px] font-medium text-text transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}

            <div className="mt-5 flex gap-3">
              <a
                href="/login"
                className="flex h-11 flex-1 items-center justify-center rounded-[20px] border border-border text-[14px] font-medium text-text"
              >
                Sign In
              </a>

              <a
                href="/register"
                className="flex h-11 flex-1 items-center justify-center rounded-[20px] bg-primary text-[14px] font-semibold text-white"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;