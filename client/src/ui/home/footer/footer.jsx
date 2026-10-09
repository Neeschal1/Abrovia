import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PNGlogo from "../../../assets/images/logo/pngLogo.png";
import { FOOTER_COLUMNS, FOOTER_SOCIALS } from "./footerData";

const FOOTER_YEAR = new Date().getFullYear();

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
    <form onSubmit={subscribe} className="mt-4">
      <p className="text-[13px] font-semibold text-text">Get intake alerts</p>
      <p className="mt-1 text-[12px] text-mutedtext">
        Deadlines and scholarships, once a month. No spam.
      </p>
      <div className="mt-3 flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Email for newsletter"
          className="h-11 w-full min-w-0 rounded-xl border border-border bg-background px-4 text-sm text-text outline-none transition placeholder:text-mutedtext/60 focus:border-primary focus:ring-4 focus:ring-primary/10"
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
        <p className="mt-2 text-[12px] font-medium text-success">
          You&apos;re on the list. Welcome aboard!
        </p>
      )}
    </form>
  );
};

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="w-full border-t border-border bg-black">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16 xl:px-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex cursor-pointer items-center gap-3"
              aria-label="Abrovia Home"
            >
              <img src={PNGlogo} alt="Abrovia Logo" className="h-11 w-11 object-contain" />
              <span className="leading-none">
                <span className="block font-sans text-[22px] font-medium tracking-[-0.5px] text-text">
                  Abrovia
                </span>
                <span className="mt-1 block text-[10px] font-medium tracking-wide text-mutedtext">
                  Your Study Abroad Partner
                </span>
              </span>
            </button>
            <p className="mt-4 max-w-xs text-[13px] leading-6 text-mutedtext">
              Research universities, compare live NPR pricing and apply with
              confidence — built for Nepali students going global.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {FOOTER_SOCIALS.map((social) => (
                <span
                  key={social}
                  className="cursor-pointer rounded-full border border-border px-3 py-1.5 text-[11px] font-medium text-mutedtext transition hover:border-primary hover:text-primary"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-[13px] font-bold text-text">{column.title}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => navigate(link.to)}
                      className="cursor-pointer text-[13px] text-mutedtext transition hover:text-primary"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 max-w-md">
          <NewsletterForm />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-[12px] text-mutedtext">
            © {FOOTER_YEAR} Abrovia. All rights reserved.
          </p>
          <p className="text-[12px] text-mutedtext">
            Made with care in Kathmandu for the world.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
