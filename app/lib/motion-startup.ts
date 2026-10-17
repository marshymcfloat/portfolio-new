type MotionStartup = {
  status: "pending" | "ready" | "skipped";
  release: () => void;
};

declare global {
  interface Window {
    __portfolioMotion?: MotionStartup;
  }
}

// Runs in the document head, before React or the first content paint.
export const motionStartupScript = `(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  if (!motion.matches) return;
  const root = document.documentElement;
  let timer;
  const startup = {
    status: "pending",
    release() {
      window.clearTimeout(timer);
      motion.removeEventListener("change", skip);
      root.removeAttribute("data-motion-startup");
    }
  };
  function skip() {
    if (startup.status !== "pending") return;
    startup.status = "skipped";
    startup.release();
  }
  window.__portfolioMotion = startup;
  root.setAttribute("data-motion-startup", "pending");
  motion.addEventListener("change", skip, { once: true });
  timer = window.setTimeout(skip, 2000);
})();`;

export function isMotionStartupPending() {
  return window.__portfolioMotion?.status === "pending";
}

export function finishMotionStartup() {
  const startup = window.__portfolioMotion;
  if (!startup) return;
  if (startup.status === "pending") startup.status = "ready";
  startup.release();
}
