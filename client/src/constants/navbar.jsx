import React, { useState } from "react";
import PNGlogo from "../assets/images/logo/pngLogo.png";
import { BorderedButton, PrimaryButton, ThemeToggle } from "../components/componentsLayout";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "Universities", href: "#universities" },
    { label: "Research", href: "#research" },
    { label: "Services", href: "#services" },
    { label: "Guides", href: "#guides" },
    { label: "Latest Updates", href: "#latest-updates" },
  ];

  return (
    <header className="w-full bg-background">
      <nav className="mx-auto flex h-20 max-w-360 items-center justify-between px-6 lg:px-12 xl:px-16">
        <a
          href="/"
          className="flex items-center gap-3 shrink-0"
          aria-label="Abrovia Home"
        >
          <div className="relative flex h-11 w-11 items-center justify-center">
            <img
              src={PNGlogo}
              alt="Abrovia Logo"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Brand */}
          <div className="leading-none">
            <div className="font-sans text-[22px] font-medium text-text tracking-[-0.5px]">
              Abrovia
            </div>

            <div className="mt-1 hidden text-[10px] font-medium tracking-wide text-mutedtext sm:block">
              Your Study Abroad Partner
            </div>
          </div>
        </a>
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              className={`relative py-2 text-[14px] font-medium transition-colors duration-200 ${
                index === 0 ? "text-primary" : "text-text hover:text-primary"
              }`}
            >
              {link.label}

              {index === 0 && (
                <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded-full bg-primary" />
              )}
            </a>
          ))}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <BorderedButton navPath="/login" btnText="Log In" />
        </div>

        {/* ================= MOBILE MENU BUTTON ================= */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface"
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
        </div>
      </nav>
      <div
        className={`overflow-hidden border-b border-border bg-surface transition-all duration-300 lg:hidden ${
          isMenuOpen ? "max-h-105 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto max-w-360 px-screen pb-6 pt-2">
          <div className="flex flex-col w-full">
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

            <div className="mt-5 w-full flex gap-3">
              <BorderedButton navPath="/login" btnText="Log In" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
