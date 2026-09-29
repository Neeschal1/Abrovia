import React, { useState } from "react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Quiz", href: "#" },
    { name: "Retreats", href: "#" },
    { name: "Packages", href: "#" },
    { name: "Coaches", href: "#" },
    { name: "Resources", href: "#" },
    { name: "About Us", href: "#" },
    { name: "Contacts", href: "#" },
  ];

  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-screen py-mid md:py-large font-sans">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left Side: Brand Logo & Search */}
        <div className="flex items-center gap-large">
          <a href="#" className="flex items-center gap-small text-surface font-bold text-subheading tracking-wide">
            {/* Globe Icon SVG */}
            <svg
              className="w-6 h-6 text-primarylight"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>Abrovia</span>
          </a>

          {/* Search Bar - Hidden on small mobile screens */}
          <div className="hidden sm:flex items-center gap-small text-surface/80 bg-surface/10 hover:bg-surface/20 transition-all duration-200 px-mid py-extrasmall rounded-full border border-surface/20 cursor-pointer backdrop-blur-md">
            {/* Search Icon SVG */}
            <svg
              className="w-4 h-4 text-surface/80"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span className="text-description font-normal">Search</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-large">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="text-description text-surface/90 hover:text-surface transition-colors duration-200 font-medium"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-mid">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-surface focus:outline-none p-extrasmall"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              /* Close (X) Icon SVG */
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              /* Menu (Hamburger) Icon SVG */
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-text/95 backdrop-blur-lg border-b border-border/10 py-large px-screen flex flex-col gap-mid shadow-lg">
          {/* Search bar inside mobile menu */}
          <div className="flex items-center gap-small text-surface/80 bg-surface/10 px-mid py-small rounded-lg mb-small border border-surface/20">
            <svg
              className="w-4 h-4 text-surface/80"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-surface text-description placeholder-surface/60 focus:outline-none w-full"
            />
          </div>

          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-subheading text-surface/90 hover:text-primarylight py-extrasmall transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;