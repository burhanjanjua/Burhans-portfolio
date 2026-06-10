"use client";

import { useEffect } from "react";

const ScrollReveal = () => {
  useEffect(() => {
    const cards = document.querySelectorAll(".scroll-card-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.18 },
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return null;
};

export default ScrollReveal;
