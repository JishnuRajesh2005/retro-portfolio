import { useState, useEffect } from "react";

/** Whether the browser supports the `dvh` viewport unit */
const supportsDvh = typeof CSS !== "undefined" && CSS.supports?.("height", "1dvh");

/** Returns a calc() string using dvh if supported, vh otherwise */
export function calcDvh(expr) {
  // expr like "100dvh - 48px" → becomes "calc(100dvh - 48px)" or "calc(100vh - 48px)"
  return `calc(${supportsDvh ? expr : expr.replace(/dvh/g, "vh")})`;
}

/**
 * Reactive viewport dimensions hook.
 * Returns { vw, vh, isMobile, isTablet } and updates on resize / orientation change.
 */
export default function useViewport() {
  const [state, setState] = useState(() => ({
    vw: window.innerWidth,
    vh: window.innerHeight,
    isMobile: window.innerWidth < 600,
    isTablet: window.innerWidth >= 600 && window.innerWidth < 1024,
  }));

  useEffect(() => {
    let rafId = null;
    const update = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        setState({
          vw,
          vh,
          isMobile: vw < 600,
          isTablet: vw >= 600 && vw < 1024,
        });
      });
    };
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    // also listen for visual viewport resize (on-screen keyboard, etc.)
    window.visualViewport?.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
      window.visualViewport?.removeEventListener("resize", update);
    };
  }, []);

  return state;
}
