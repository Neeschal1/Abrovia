import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";

import PNGlogo from "../assets/images/logo/pngLogo.png";

const FOOTER_YEAR = new Date().getFullYear();

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      "Universities",
      "Fields of Study",
      "Destinations",
      "Scholarships",
      "Study Guides",
    ],
  },
  {
    title: "Abrovia",
    links: [
      "About Us",
      "How It Works",
      "Services",
      "Partner With Us",
      "Contact Us",
    ],
  },
  {
    title: "Resources",
    links: [
      "Visa Guides",
      "Application Tips",
      "SOP & LOR",
      "FAQs",
      "Help Center",
    ],
  },
];

const FOOTER_SOCIALS = [
  "Facebook",
  "Instagram",
  "TikTok",
  "YouTube",
  "LinkedIn",
];

const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();

    if (!email.includes("@")) return;

    setDone(true);
    setEmail("");

    setTimeout(() => setDone(false), 3000);
  };

  return (
    <form onSubmit={subscribe}>
      <p className="text-[13px] font-semibold text-white">
        Stay ahead of your intake
      </p>

      <p className="mt-1 max-w-sm text-[12px] leading-5 text-white/50">
        Get important deadlines, scholarships, and study-abroad updates once a
        month. No spam.
      </p>

      <div className="mt-3 flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Email for newsletter"
          className="h-11 w-full min-w-0 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-primary focus:ring-4 focus:ring-primary/20"
        />

        <button
          type="submit"
          aria-label="Subscribe"
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-primary text-white transition hover:bg-primarydark"
        >
          {done ? <Check size={17} /> : <ArrowRight size={17} />}
        </button>
      </div>

      {done && (
        <p className="mt-2 text-[12px] font-medium text-green-400">
          You're on the list. Welcome aboard!
        </p>
      )}
    </form>
  );
};

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="w-[98%] rounded-3xl bg-black text-white mb-2">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16 xl:px-16">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-12">

          {/* Brand */}
          <div>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex cursor-pointer items-center gap-3"
              aria-label="Abrovia Home"
            >
              <img
                src={PNGlogo}
                alt="Abrovia Logo"
                className="h-11 w-11 object-contain"
              />

              <span className="leading-none">
                <span className="block text-[22px] font-medium tracking-[-0.5px] text-white">
                  Abrovia
                </span>

                <span className="mt-1 block text-[10px] font-medium tracking-wide text-white/40">
                  Your Study Abroad Partner
                </span>
              </span>
            </button>

            <p className="mt-5 max-w-sm text-[13px] leading-6 text-white/50">
              Your all-in-one platform to discover universities, compare
              opportunities, prepare applications, and plan your journey
              abroad with confidence.
            </p>

            {/* Socials */}
            <div className="mt-5 flex flex-wrap gap-2">
              {FOOTER_SOCIALS.map((social) => (
                <button
                  key={social}
                  type="button"
                  className="cursor-pointer rounded-full border border-white/10 px-3 py-1.5 text-[11px] font-medium text-white/50 transition hover:border-background hover:text-white"
                >
                  {social}
                </button>
              ))}
            </div>
          </div>

          {/* Footer Columns */}
          {FOOTER_COLUMNS.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
            >
              <p className="text-[13px] font-bold text-white">
                {column.title}
              </p>

              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => navigate("/register")}
                      className="cursor-pointer text-left text-[13px] text-white/45 transition hover:text-background"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-10 border-t border-white/10 pt-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-background">
                Stay Connected
              </p>

              <p className="mt-1 text-[18px] font-semibold text-white">
                Don't miss your next opportunity.
              </p>
            </div>

            <div className="w-full max-w-md">
              <NewsletterForm />
            </div>

          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-[12px] text-white/35">
            © {FOOTER_YEAR} Abrovia. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="cursor-pointer text-[12px] text-white/35 transition hover:text-white"
            >
              Privacy Policy
            </button>

            <button
              type="button"
              onClick={() => navigate("/register")}
              className="cursor-pointer text-[12px] text-white/35 transition hover:text-white"
            >
              Terms of Use
            </button>

            <span className="hidden h-3 w-px bg-white/10 sm:block" />

            <p className="text-[12px] text-white/35">
              Made with care in Nepal 🇳🇵
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;