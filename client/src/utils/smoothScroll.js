import Lenis from "lenis";

const smoothScroll = () => {
  const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1,
  });

  let rafId = 0;
  let stopped = false;

  const raf = (time) => {
    if (stopped) return;
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  };

  rafId = requestAnimationFrame(raf);

  const originalDestroy = lenis.destroy.bind(lenis);
  lenis.destroy = () => {
    // Previously the rAF loop kept running after destroy (leaked a forever
    // callback per App mount). Cancel it first.
    stopped = true;
    if (rafId) cancelAnimationFrame(rafId);
    originalDestroy();
  };

  return lenis;
};

export default smoothScroll;
