import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Animates every [data-reveal] descendant from a soft rise+fade when it
// enters the viewport. Optional per-element stagger via data-delay (seconds).
// Safe under StrictMode: the context reverts on cleanup.
export const useReveal = (ref) => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            delay: parseFloat(el.dataset.delay || "0"),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, [ref]);
};

// Gentle infinite float for decorative badges (paused for reduced motion).
export const useFloat = (ref, distance = 10, duration = 3) => {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-float]").forEach((el, i) => {
        gsap.to(el, {
          y: i % 2 === 0 ? -distance : distance,
          duration: duration + (i % 3) * 0.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });
    }, ref);
    return () => ctx.revert();
  }, [ref, distance, duration]);
};
