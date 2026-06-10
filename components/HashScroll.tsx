"use client";

import { useEffect } from "react";

const NAV_OFFSET = 112;

const getSection = (id: string) =>
  document.querySelector<HTMLElement>(`[data-section="${id}"]`);

export const scrollToSection = (id: string, behavior: ScrollBehavior = "smooth") => {
  const target = getSection(id);

  if (!target) return false;

  const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top: Math.max(top, 0), behavior });
  return true;
};

const scrollToHashTarget = () => {
  const { hash, pathname, search } = window.location;

  if (!hash) return;

  const id = decodeURIComponent(hash.slice(1));

  if (!scrollToSection(id)) {
    window.history.replaceState(null, "", `${pathname}${search}`);
    window.scrollTo({ top: 0, behavior: "auto" });
  }
};

const HashScroll = () => {
  useEffect(() => {
    window.history.scrollRestoration = "manual";

    const timers = [0, 100, 350].map((delay) =>
      window.setTimeout(scrollToHashTarget, delay),
    );

    window.addEventListener("hashchange", scrollToHashTarget);

    return () => {
      timers.forEach(window.clearTimeout);
      window.removeEventListener("hashchange", scrollToHashTarget);
    };
  }, []);

  return null;
};

export default HashScroll;
